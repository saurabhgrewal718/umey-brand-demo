import { useEffect, useRef, useState } from "react";
import { FilesetResolver, PoseLandmarker } from "@mediapipe/tasks-vision";
import type { TryOnKind } from "../data";
import { PoseSmoother, lowestPart, readView, type Pt } from "../tryon/pose";
import { bodyFrom, bodyFromShoulders, hemText, shoulderSpanCm, type Body } from "../tryon/garments";
import { drawGuide } from "../tryon/guide";
import { MEASURE, TABLE_HEAD, recommendedSize, sizeFit, sizeRows, whyText } from "../tryon/sizing";
import { cmToInput, fmtHeight, fmtLen, inputToCm, CM_PER_IN, type Unit } from "../tryon/units";

// A fit guide: your measurements pick the size, and the camera shows outlines of the best size and the size you
// picked on your body. Everything runs in the browser (MediaPipe finds the body); nothing is uploaded.
// Keep the wasm version in sync with @mediapipe/tasks-vision in package.json.
const WASM_URL = "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.2.3/wasm";
const MODEL_URL = "https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task";
const MAX_CANVAS_PX = 1280;
const HINT_EVERY_MS = 300;

type Mode = "VIDEO" | "IMAGE";
const landmarkers: Partial<Record<Mode, Promise<PoseLandmarker>>> = {};
function getLandmarker(mode: Mode) {
  if (!landmarkers[mode]) {
    const created = (async () => {
      const fileset = await FilesetResolver.forVisionTasks(WASM_URL);
      const create = (delegate: "GPU" | "CPU") =>
        PoseLandmarker.createFromOptions(fileset, { baseOptions: { modelAssetPath: MODEL_URL, delegate }, runningMode: mode, numPoses: 1 });
      try {
        return await create("GPU");
      } catch {
        return await create("CPU");
      }
    })();
    landmarkers[mode] = created;
    created.catch(() => delete landmarkers[mode]);
  }
  return landmarkers[mode]!;
}

type Source = { kind: "camera" } | { kind: "photo"; image: ImageBitmap };
type Step =
  | { name: "intro" }
  | { name: "fit"; source: Source }
  | { name: "snapshot"; url: string; source: Source }
  | { name: "error"; message: string };

type Props = { productName: string; kind: TryOnKind; size: string; onClose: () => void; onChoose: (size: string) => void };

export default function TryOn({ productName, kind, size: startSize, onClose, onChoose }: Props) {
  const measure = MEASURE[kind];
  const [step, setStep] = useState<Step>({ name: "intro" });
  const [heightText, setHeightText] = useStored("umey-tryon-height", "170");
  const [bodyText, setBodyText] = useStored(`umey-tryon-${measure.key}`, "");
  const [unitText, setUnit] = useStored("umey-tryon-unit", "cm");
  const unit: Unit = unitText === "in" ? "in" : "cm"; // measurements are stored in cm whatever the unit
  const [pickedSize, setSize] = useState(startSize); // "" until the user picks one here or on the product page
  const urls = useRef<string[]>([]);
  const fileInput = useRef<HTMLInputElement>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  const heightCm = Number(heightText);
  const heightOk = heightCm >= 120 && heightCm <= 220;
  const bodyCm = Number(bodyText);
  const bodyOk = bodyCm >= measure.min && bodyCm <= measure.max;
  const ready = heightOk && bodyOk;
  const best = bodyOk ? recommendedSize(kind, bodyCm) : "M";
  const size = pickedSize || best;
  const bestFit = sizeFit(kind, best, bodyCm, unit);

  useEffect(() => {
    dialog.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeRef.current();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      urls.current.forEach(URL.revokeObjectURL);
    };
  }, []);

  const onUpload = async (file?: File) => {
    if (!file) return;
    try {
      const image = await createImageBitmap(file, { imageOrientation: "from-image" });
      setStep({ name: "fit", source: { kind: "photo", image } });
    } catch {
      setStep({ name: "error", message: "Couldn't read that photo. Try a JPG or PNG." });
    }
  };

  const onSnapshot = (blob: Blob, source: Source) => {
    const url = URL.createObjectURL(blob);
    urls.current.push(url);
    setStep({ name: "snapshot", url, source });
  };

  return (
    <div className="tryon-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="tryon" role="dialog" aria-modal="true" aria-labelledby="tryon-title" tabIndex={-1} ref={dialog}>
        <div className="tryon-head">
          <div>
            <h2 id="tryon-title">Find your size</h2>
            <div className="muted small">{productName}</div>
          </div>
          <button className="tryon-x" onClick={onClose} aria-label="Close">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <line x1="5" y1="5" x2="19" y2="19" />
              <line x1="19" y1="5" x2="5" y2="19" />
            </svg>
          </button>
        </div>

        <div className="tryon-body">
          {step.name === "intro" && (
            <>
              <p className="body">
                Enter your measurements to find your size. Then use the camera to see how much room each size gives you. It all runs in your
                browser, so nothing is uploaded.
              </p>
              <div className="tryon-measures">
                {unit === "cm" ? (
                  <LengthField key="h-cm" id="tryon-height" label="Height" unit="cm" cm={heightText} onChange={setHeightText} />
                ) : (
                  <FeetInchesField key="h-in" cm={heightText} onChange={setHeightText} />
                )}
                <LengthField key={`b-${unit}`} id="tryon-body" label={measure.label} unit={unit} cm={bodyText} onChange={setBodyText} />
                <div className="tryon-units" role="group" aria-label="Units">
                  {(["cm", "in"] as const).map((u) => (
                    <button key={u} className={`chip ${unit === u ? "on" : ""}`} aria-pressed={unit === u} onClick={() => setUnit(u)}>{u}</button>
                  ))}
                </div>
              </div>
              <p className="small muted" style={{ margin: 0 }}>
                {measure.how} Your height sets the scale on camera.
              </p>
              {ready ? (
                <p className="tryon-rec" role="status">
                  {bestFit.warn ? <>None of our sizes fits well. Closest: <b>{best}</b></> : <>Your size: <b>{best}</b></>}. {bestFit.label}, {bestFit.detail}.
                </p>
              ) : (
                <p className="small muted" style={{ margin: 0 }}>
                  Enter your height ({fmtHeight(120, unit)}–{fmtHeight(220, unit)}) and {measure.label.toLowerCase()} ({fmtLen(measure.min, unit)}–
                  {fmtLen(measure.max, unit)}) to see your size.
                </p>
              )}
              <div className="tryon-actions">
                <button className="btn-pill dark" onClick={() => setStep({ name: "fit", source: { kind: "camera" } })} disabled={!ready}>Check it on camera</button>
                <button className="btn-pill outline" onClick={() => fileInput.current?.click()} disabled={!ready}>Use a photo</button>
              </div>
              <input ref={fileInput} type="file" accept="image/*" hidden onChange={(e) => { onUpload(e.target.files?.[0]); e.target.value = ""; }} />
              {ready && <button className="link-btn underline small" onClick={() => onChoose(best)}>Skip the camera and choose {best}</button>}
            </>
          )}

          {step.name === "fit" && (
            <>
              <Fitting
                source={step.source}
                kind={kind}
                heightCm={heightCm}
                bodyCm={bodyCm}
                best={best}
                size={size}
                unit={unit}
                onSnapshot={(blob) => onSnapshot(blob, step.source)}
                onFail={(message) => setStep({ name: "error", message })}
              />
              <SizeTable kind={kind} bodyCm={bodyCm} best={best} size={size} unit={unit} onPick={setSize} />
              <div className="tryon-actions">
                <button className="btn-pill dark" onClick={() => onChoose(size)}>Choose size {size}</button>
                <button className="btn-pill outline" onClick={() => setStep({ name: "intro" })}>Back</button>
              </div>
            </>
          )}

          {step.name === "snapshot" && (
            <>
              <img className="tryon-photo" src={step.url} alt={`Fit guide on your photo: ${best} best fit${size !== best ? `, ${size} picked` : ""}`} />
              <div className="tryon-actions">
                <a className="btn-pill dark" href={step.url} download={`umey-fit-${size}.jpg`}>Save image</a>
                <button className="btn-pill outline" onClick={() => setStep({ name: "fit", source: step.source })}>Back</button>
              </div>
            </>
          )}

          {step.name === "error" && (
            <>
              <p role="alert" className="error" style={{ margin: 0 }}>{step.message}</p>
              <div className="tryon-actions">
                <button className="btn-pill dark" onClick={() => setStep({ name: "intro" })}>Try again</button>
                <button className="btn-pill outline" onClick={onClose}>Close</button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// Every size against the user's measurement. Doubles as the size picker.
function SizeTable({ kind, bodyCm, best, size, unit, onPick }: {
  kind: TryOnKind;
  bodyCm: number;
  best: string;
  size: string;
  unit: Unit;
  onPick: (size: string) => void;
}) {
  return (
    <div className="tryon-table-wrap">
      <table className="tryon-table">
        <caption className="sr">Each size compared with your {MEASURE[kind].key}</caption>
        <thead>
          <tr>
            <th scope="col">Size</th>
            {TABLE_HEAD[kind].map((h) => <th key={h} scope="col">{h}</th>)}
            <th scope="col">Fit</th>
          </tr>
        </thead>
        <tbody>
          {sizeRows(kind, bodyCm, unit).map((r) => (
            <tr key={r.size} className={r.size === size ? "on" : ""} onClick={() => onPick(r.size)}>
              <th scope="row">
                <button className="size" aria-pressed={r.size === size} onClick={(e) => { e.stopPropagation(); onPick(r.size); }}>{r.size}</button>
              </th>
              {r.cells.map((c, i) => <td key={i}>{c}</td>)}
              <td className={r.size === best ? "best" : r.fit.warn ? "warn" : ""}>{r.size === best ? `Best fit · ${r.fit.label}` : r.fit.label}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="small" style={{ margin: 0 }}>{whyText(kind, best, bodyCm, unit)}</p>
    </div>
  );
}

// The camera view (or uploaded photo) with the fit guide drawn on the body.
function Fitting({ source, kind, heightCm, bodyCm, best, size, unit, onSnapshot, onFail }: {
  source: Source;
  kind: TryOnKind;
  heightCm: number;
  bodyCm: number;
  best: string;
  size: string;
  unit: Unit;
  onSnapshot: (photo: Blob) => void;
  onFail: (message: string) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const settings = useRef({ kind, heightCm, bodyCm, best, size, unit });
  settings.current = { kind, heightCm, bodyCm, best, size, unit };
  const failRef = useRef(onFail);
  failRef.current = onFail;
  const redraw = useRef<(() => void) | null>(null);
  const shoulderCm = useRef<number | undefined>(undefined); // measured in a full view, reused when only the upper body shows
  const [ratio, setRatio] = useState<number | null>(null);
  const [hint, setHint] = useState(source.kind === "camera" ? "Starting camera…" : "Finding you in the photo…");
  const isCamera = source.kind === "camera";

  useEffect(() => {
    let cancelled = false;
    let raf = 0;
    let stream: MediaStream | null = null;
    let lastHint = 0;
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const layer = document.createElement("canvas"); // scratch canvas for outlines
    const fail = (message: string) => !cancelled && failRef.current(message);

    const setSize = (w: number, h: number) => {
      const scale = Math.min(1, MAX_CANVAS_PX / Math.max(w, h));
      canvas.width = layer.width = Math.round(w * scale);
      canvas.height = layer.height = Math.round(h * scale);
      setRatio(w / h);
    };

    // pts are in canvas pixels, already mirrored for the camera.
    const render = (frame: CanvasImageSource, pts: Pt[] | null, forceHint = false) => {
      const { kind, heightCm, bodyCm, best, size, unit } = settings.current;
      const W = canvas.width;
      const H = canvas.height;
      ctx.save();
      if (isCamera) {
        // Mirror the camera like a mirror, but draw the guide (and its text) unmirrored on top.
        ctx.translate(W, 0);
        ctx.scale(-1, 1);
      }
      ctx.drawImage(frame, 0, 0, W, H);
      ctx.restore();
      ctx.fillStyle = "rgba(10,26,42,0.22)"; // dim the picture a little so the outlines stand out
      ctx.fillRect(0, 0, W, H);

      const view = readView(pts, W, H, kind);
      let body: Body | null = null;
      if (pts && view.mode === "full") {
        body = bodyFrom(pts, heightCm);
        const span = shoulderSpanCm(body);
        shoulderCm.current = shoulderCm.current === undefined ? span : shoulderCm.current * 0.9 + span * 0.1;
      } else if (pts && view.mode === "upper") {
        body = bodyFromShoulders(pts, heightCm, shoulderCm.current);
      }
      if (body) drawGuide(ctx, layer, kind, body, bodyCm, best, size, unit);
      const hint =
        view.hint && !isCamera
          ? view.mode === "upper"
            ? "Use a photo down to your hips to see where the hem falls."
            : `For the best result, use a photo of you facing the camera, down to your ${lowestPart(kind)}.`
          : view.hint;
      const text = [body ? legend(kind, body, best, size, unit) : "", hint ?? ""].filter(Boolean).join(" ");
      const now = performance.now();
      if (forceHint || now - lastHint > HINT_EVERY_MS) {
        lastHint = now;
        setHint(text);
      }
    };

    if (source.kind === "camera") {
      (async () => {
        if (!navigator.mediaDevices?.getUserMedia) {
          fail(window.isSecureContext ? "This browser can't open the camera. Use a photo instead." : "The camera needs a secure (https) connection. Use a photo instead.");
          return;
        }
        try {
          stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false });
        } catch (e) {
          fail(cameraError(e));
          return;
        }
        if (cancelled) return stream.getTracks().forEach((t) => t.stop());
        const video = videoRef.current!;
        video.srcObject = stream;
        if (!video.videoWidth) await new Promise((r) => video.addEventListener("loadedmetadata", r, { once: true }));
        await video.play().catch(() => {});
        if (cancelled) return;
        setSize(video.videoWidth, video.videoHeight);
        setHint("Loading body tracking…");

        let landmarker: PoseLandmarker;
        try {
          landmarker = await getLandmarker("VIDEO");
        } catch {
          fail("Body tracking failed to load. Check your connection and try again.");
          return;
        }
        const smoother = new PoseSmoother();
        let lastTime = -1;
        const loop = () => {
          if (cancelled) return;
          raf = requestAnimationFrame(loop);
          if (video.readyState < 2 || video.currentTime === lastTime) return;
          lastTime = video.currentTime;
          const pts = smoother.update(landmarker.detectForVideo(video, performance.now()).landmarks[0], canvas.width, canvas.height);
          render(video, pts && pts.map((p) => ({ ...p, x: canvas.width - p.x })));
        };
        loop();
      })();
    } else {
      const image = source.image;
      setSize(image.width, image.height);
      (async () => {
        let landmarker: PoseLandmarker;
        try {
          landmarker = await getLandmarker("IMAGE");
        } catch {
          fail("Body tracking failed to load. Check your connection and try again.");
          return;
        }
        if (cancelled) return;
        const pts = new PoseSmoother().update(landmarker.detect(image).landmarks[0], canvas.width, canvas.height);
        redraw.current = () => render(image, pts, true);
        redraw.current();
      })();
    }

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      stream?.getTracks().forEach((t) => t.stop());
      redraw.current = null;
    };
  }, [source]);

  // The camera loop picks up a new size itself; a still photo needs redrawing.
  useEffect(() => redraw.current?.(), [size]);

  const snapshot = () => {
    const c = canvasRef.current;
    if (c?.width) c.toBlob((b) => b && onSnapshot(b), "image/jpeg", 0.92);
  };

  const r = ratio ?? 4 / 3;
  return (
    <>
      <div className="tryon-stage" style={{ aspectRatio: String(r), width: `min(100%, calc(52vh * ${r}))` }}>
        {isCamera && <video ref={videoRef} className="tryon-video" playsInline muted />}
        <canvas ref={canvasRef} />
        <button className="tryon-snap" onClick={snapshot} disabled={!ratio}>Snapshot</button>
      </div>
      <p className="tryon-fit" aria-live="polite">{hint}</p>
    </>
  );
}

// The line under the camera when the user is in view: what the two outlines are and where each ends.
function legend(kind: TryOnKind, body: Body, best: string, size: string, unit: Unit) {
  const solid = `Solid line: ${best}, your best fit (${hemText(kind, body, best, unit)}).`;
  return size === best ? solid : `${solid} Dashed: ${size}, your pick (${hemText(kind, body, size, unit)}).`;
}

// A text value remembered in this browser (measurements), so returning shoppers don't retype them.
function useStored(key: string, fallback: string): [string, (value: string) => void] {
  const [value, setValue] = useState(() => {
    try {
      return localStorage.getItem(key) ?? fallback;
    } catch {
      return fallback;
    }
  });
  const update = (next: string) => {
    setValue(next);
    try {
      localStorage.setItem(key, next);
    } catch {
      /* storage unavailable: just don't remember it */
    }
  };
  return [value, update];
}

// A measurement typed in the chosen unit and stored in cm. Remount it (key) when the unit changes.
function LengthField({ id, label, unit, cm, onChange }: { id: string; label: string; unit: Unit; cm: string; onChange: (cm: string) => void }) {
  const [text, setText] = useState(() => cmToInput(cm, unit));
  return (
    <div className="tryon-measure">
      <label htmlFor={id} className="strong">{label}</label>
      <input
        id={id}
        className="field"
        type="number"
        inputMode="decimal"
        step="any"
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          onChange(inputToCm(e.target.value, unit));
        }}
      />
      <span>{unit}</span>
    </div>
  );
}

// Height in feet and inches, stored in cm.
function FeetInchesField({ cm, onChange }: { cm: string; onChange: (cm: string) => void }) {
  const total = Number.isFinite(Number(cm)) && cm.trim() !== "" ? Math.round(Number(cm) / CM_PER_IN) : null;
  const [ft, setFt] = useState(total === null ? "" : String(Math.floor(total / 12)));
  const [inch, setInch] = useState(total === null ? "" : String(total % 12));
  const update = (f: string, i: string) => {
    setFt(f);
    setInch(i);
    const inches = Number(f || 0) * 12 + Number(i || 0);
    onChange(f.trim() === "" && i.trim() === "" ? "" : String(Math.round(inches * CM_PER_IN * 10) / 10));
  };
  return (
    <div className="tryon-measure" role="group" aria-labelledby="tryon-height-label">
      <span id="tryon-height-label" className="strong">Height</span>
      <input className="field short" type="number" inputMode="numeric" value={ft} onChange={(e) => update(e.target.value, inch)} aria-label="Height, feet" />
      <span>ft</span>
      <input className="field short" type="number" inputMode="numeric" value={inch} onChange={(e) => update(ft, e.target.value)} aria-label="Height, inches" />
      <span>in</span>
    </div>
  );
}

function cameraError(e: unknown) {
  const name = (e as DOMException)?.name;
  if (name === "NotAllowedError") return "Camera access was blocked. Allow it in your browser settings, or use a photo instead.";
  if (name === "NotFoundError" || name === "OverconstrainedError") return "No camera found. Use a photo instead.";
  if (name === "NotReadableError") return "The camera is being used by another app. Close it and try again.";
  return "Couldn't open the camera. Use a photo instead.";
}
