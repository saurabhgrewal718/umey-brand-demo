import { useEffect, useRef, useState } from "react";
import type { FaceLandmarker, PoseLandmarker } from "@mediapipe/tasks-vision";
import { getFaceLandmarker, getLandmarker, startCamera } from "../tryon/camera";
import { analyse, Collector, girths, GIRTHS, type FrontResult, type Girth, type Mask, type Measurements, type Mode, type Reading, type View } from "../tryon/measure";
import { fmtLen, type Unit } from "../tryon/units";

// "Measure me": a two-step camera scan (front, then side) that estimates body measurements. Works sitting at a
// laptop (head and chest in view: chest only) or standing back (head to feet: chest, waist and hips). Runs in the
// browser; the photos it shows at the end never leave the device.

const DETECT_PX = 800; // long side of the copy of each frame that body tracking runs on
const FRAMES_PER_VIEW = 24; // good frames collected per view; the median of each measurement is used
const MAX_CANVAS_PX = 1280;
const LABEL: Record<Girth, string> = { chest: "Chest", waist: "Waist", hips: "Hips" };
const TINT = [140, 180, 225]; // blue wash over the body
const EDGE = [236, 244, 252]; // bright line along the body's outline
const LINE = "#F4F2EE";
const HALO = "rgba(10,26,42,0.9)";
// Ranges the size advice accepts (cm); a scan outside them can't be used.
const USABLE: Record<Girth, [number, number]> = { chest: [60, 160], waist: [50, 160], hips: [60, 170] };

type Props = {
  heightCm: number;
  unit: Unit;
  needs: Girth; // the measurement this product is sized on; hips need a full-length scan
  onUse: (m: Measurements) => void;
  onRetry: () => void;
  onCancel: () => void;
};

export default function MeasureScan({ heightCm, unit, needs, onUse, onRetry, onCancel }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const settings = useRef({ heightCm, allowClose: needs !== "hips" });
  const urls = useRef<string[]>([]);
  const [phase, setPhase] = useState<View | "result">("front");
  const [mode, setMode] = useState<Mode | null>(null);
  const [hint, setHint] = useState("Starting camera…");
  const [progress, setProgress] = useState(0);
  const [shots, setShots] = useState<Partial<Record<View, string>>>({});
  const [result, setResult] = useState<Measurements | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [ratio, setRatio] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    let raf = 0;
    let stream: MediaStream | null = null;
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const small = document.createElement("canvas");
    const sctx = small.getContext("2d")!;
    const tint = document.createElement("canvas");
    let tintImg: ImageData | null = null;
    const collectors: Record<View, Collector> = { front: new Collector(FRAMES_PER_VIEW), side: new Collector(FRAMES_PER_VIEW) };
    let view: View = "front";
    let locked: Mode | undefined;
    let front: FrontResult | undefined;
    let holdHintUntil = 0;
    let lastUi = 0;
    const stop = () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      stream?.getTracks().forEach((t) => t.stop());
    };

    // The mirrored camera picture, dimmed, with the body outline lit up and (once measuring) the measuring lines.
    const draw = (video: HTMLVideoElement, mask: Mask | null, reading: Reading | null) => {
      const W = canvas.width;
      const H = canvas.height;
      ctx.save();
      ctx.translate(W, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(video, 0, 0, W, H);
      ctx.restore();
      ctx.fillStyle = "rgba(10,26,42,0.3)";
      ctx.fillRect(0, 0, W, H);
      if (mask) {
        if (!tintImg || tintImg.width !== mask.width || tintImg.height !== mask.height) {
          tint.width = mask.width;
          tint.height = mask.height;
          tintImg = new ImageData(mask.width, mask.height);
        }
        // Blue inside the body, a bright line where the outline's edge is (mask values near 0.5).
        const d = tintImg.data;
        for (let i = 0; i < mask.data.length; i++) {
          const v = mask.data[i];
          const inside = Math.max(0, Math.min(1, (v - 0.3) / 0.4)) * 0.38;
          const edge = Math.max(0, 1 - Math.abs(v - 0.5) * 5) * 0.95;
          const c = edge > inside ? EDGE : TINT;
          d[i * 4] = c[0];
          d[i * 4 + 1] = c[1];
          d[i * 4 + 2] = c[2];
          d[i * 4 + 3] = Math.max(inside, edge) * 255;
        }
        tint.getContext("2d")!.putImageData(tintImg, 0, 0);
        ctx.save();
        ctx.translate(W, 0);
        ctx.scale(-1, 1);
        ctx.drawImage(tint, 0, 0, W, H);
        ctx.restore();
      }
      if (!reading) return;
      const px = W / (canvas.clientWidth || W); // canvas pixels per screen pixel
      // A scan line sweeping down the measured area.
      const top = reading.top * H;
      const bottom = reading.bottom * H;
      const y = top + ((performance.now() % 1400) / 1400) * (bottom - top);
      const sweep = ctx.createLinearGradient(0, y - 18 * px, 0, y + 2 * px);
      sweep.addColorStop(0, "rgba(199,212,225,0)");
      sweep.addColorStop(1, "rgba(199,212,225,0.55)");
      ctx.fillStyle = sweep;
      ctx.fillRect(0, y - 18 * px, W, 20 * px);
      // Measuring lines, mirrored to match the picture.
      ctx.save();
      ctx.strokeStyle = LINE;
      ctx.fillStyle = LINE;
      ctx.lineWidth = 2.5 * px;
      ctx.lineCap = "round";
      ctx.shadowColor = HALO;
      ctx.shadowBlur = 5 * px;
      ctx.font = `600 ${Math.round(12 * px)}px Inter, system-ui, sans-serif`;
      ctx.textBaseline = "middle";
      for (const g of GIRTHS) {
        const s = reading.spans[g];
        if (!s) continue;
        const x0 = (1 - s.x1) * W;
        const x1 = (1 - s.x0) * W;
        const yy = s.y * H;
        const tick = 6 * px;
        ctx.beginPath();
        ctx.moveTo(x0, yy);
        ctx.lineTo(x1, yy);
        ctx.moveTo(x0, yy - tick);
        ctx.lineTo(x0, yy + tick);
        ctx.moveTo(x1, yy - tick);
        ctx.lineTo(x1, yy + tick);
        ctx.stroke();
        ctx.fillText(LABEL[g], x1 + 8 * px, yy);
      }
      ctx.restore();
    };

    const snapshot = () =>
      new Promise<string>((resolve) =>
        canvas.toBlob((b) => {
          const url = b ? URL.createObjectURL(b) : "";
          if (url) urls.current.push(url);
          resolve(url);
        }, "image/jpeg", 0.9),
      );

    (async () => {
      try {
        stream = await startCamera(videoRef.current!, "Type your measurements instead.");
      } catch (e) {
        if (!cancelled) setError((e as Error).message);
        return;
      }
      if (cancelled) return stream.getTracks().forEach((t) => t.stop());
      const video = videoRef.current!;
      const vw = video.videoWidth;
      const vh = video.videoHeight;
      const big = Math.min(1, MAX_CANVAS_PX / Math.max(vw, vh));
      [canvas.width, canvas.height] = [Math.round(vw * big), Math.round(vh * big)];
      const sm = DETECT_PX / Math.max(vw, vh);
      [small.width, small.height] = [Math.round(vw * sm), Math.round(vh * sm)];
      setRatio(vw / vh);
      setHint("Loading body tracking…");

      let pose: PoseLandmarker;
      let face: FaceLandmarker | null = null;
      try {
        // The face model is only needed for close-up scans; if it fails to load, standing back still works.
        const [p, f] = await Promise.all([getLandmarker("VIDEO", true), settings.current.allowClose ? getFaceLandmarker().catch(() => null) : null]);
        pose = p;
        face = f;
      } catch {
        if (!cancelled) setError("Body tracking failed to load. Check your connection and try again.");
        return;
      }
      if (cancelled) return;
      if (!face) settings.current.allowClose = false;

      let lastTime = -1;
      const loop = () => {
        if (cancelled) return;
        raf = requestAnimationFrame(loop);
        if (video.readyState < 2 || video.currentTime === lastTime) return;
        lastTime = video.currentTime;

        sctx.drawImage(video, 0, 0, small.width, small.height);
        const now = performance.now();
        const res = pose.detectForVideo(small, now);
        const seg = res.segmentationMasks?.[0];
        const mask = seg ? { data: seg.getAsFloat32Array(), width: seg.width, height: seg.height } : null;
        // The eyes set the scale up close; only needed in the front view and while it could be a close-up scan.
        const eyes = face && view === "front" && locked !== "full" ? face.detectForVideo(small, now).faceLandmarks[0] : undefined;
        const { heightCm, allowClose } = settings.current;
        const { reading, hint } = mask
          ? analyse(res.landmarks[0], eyes, mask, view, { heightCm, mode: locked, front, allowClose })
          : { reading: null, hint: "Step into the frame so we can see you" };
        draw(video, mask, reading);
        res.close(); // frees the mask

        const collector = collectors[view];
        if (reading) {
          if (!locked) {
            locked = reading.mode;
            setMode(reading.mode);
          }
          collector.add(reading);
        }
        if (now > holdHintUntil && now - lastUi > 150) {
          lastUi = now;
          setHint(hint);
          setProgress(collector.progress);
        }
        if (!collector.done) return;

        if (view === "front") {
          front = collector.median();
          view = "side";
          snapshot().then((url) => setShots((s) => ({ ...s, front: url })));
          setPhase("side");
          setProgress(0);
          setHint(locked === "close" ? "Done. Now turn sideways in your chair, arms still up." : "Done. Now turn to your side, arms relaxed.");
          holdHintUntil = now + 1500;
        } else {
          const measured = girths(front!, collector.median(), settings.current.heightCm);
          stop();
          snapshot().then((url) => {
            setShots((s) => ({ ...s, side: url }));
            setResult(measured);
            setPhase("result");
          });
        }
      };
      loop();
    })();

    return () => {
      stop();
      urls.current.forEach(URL.revokeObjectURL);
    };
  }, []);

  if (error) {
    return (
      <>
        <p role="alert" className="error" style={{ margin: 0 }}>{error}</p>
        <div className="tryon-actions">
          <button className="btn-pill dark" onClick={onRetry}>Try again</button>
          <button className="btn-pill outline" onClick={onCancel}>Back</button>
        </div>
      </>
    );
  }

  if (phase === "result" && result) {
    const measured = GIRTHS.filter((g) => result[g] !== undefined);
    const inRange = measured.length > 0 && measured.every((g) => result[g]! >= USABLE[g][0] && result[g]! <= USABLE[g][1]);
    const trusted = inRange && result.confident && result[needs] !== undefined;
    return (
      <>
        <div className="scan-shots">
          {(["front", "side"] as const).map((v) =>
            shots[v] ? (
              <figure key={v}>
                <img src={shots[v]} alt={`Your ${v} scan with the measuring lines`} />
                <figcaption>{v === "front" ? "Front: width" : "Side: depth"}</figcaption>
              </figure>
            ) : null,
          )}
        </div>
        <ul className="scan-numbers" aria-label="Your measurements">
          {measured.map((g) => (
            <li key={g}>
              <span>{LABEL[g]}</span>
              <b>≈ {fmtLen(result[g]!, unit)}</b>
            </li>
          ))}
        </ul>
        {trusted ? (
          <p className="small muted" style={{ margin: 0 }}>
            {result.mode === "close"
              ? "A rough estimate: up close the camera can't judge size precisely, so this can be several cm off. For an accurate result, stand back so you're in view from head to feet, or use a tape measure."
              : "Estimated from your height and outline, usually within a few cm."}{" "}
            You can still edit the numbers.
          </p>
        ) : (
          <p role="alert" className="error" style={{ margin: 0 }}>
            These look unusual, so the scan probably went wrong. Scan again in good light wearing fitted clothes, or type your measurements.
          </p>
        )}
        <div className="tryon-actions">
          {trusted ? (
            <>
              <button className="btn-pill dark" onClick={() => onUse(result)}>Use these measurements</button>
              <button className="btn-pill outline" onClick={onRetry}>Scan again</button>
            </>
          ) : (
            <>
              <button className="btn-pill dark" onClick={onRetry}>Scan again</button>
              {inRange && result[needs] !== undefined ? (
                <button className="btn-pill outline" onClick={() => onUse(result)}>Use anyway</button>
              ) : (
                <button className="btn-pill outline" onClick={onCancel}>Type them instead</button>
              )}
            </>
          )}
        </div>
      </>
    );
  }

  const r = ratio ?? 4 / 3;
  return (
    <>
      <div className="tryon-stage" style={{ aspectRatio: String(r), width: `min(100%, calc(52vh * ${r}))` }}>
        <video ref={videoRef} className="tryon-video" playsInline muted />
        <canvas ref={canvasRef} />
        <div className="scan-step">
          {phase === "front" ? "1 of 2 · Front" : "2 of 2 · Side"}
          {mode && ` · ${mode === "close" ? "close-up" : "full body"}`}
        </div>
      </div>
      <div
        className="scan-progress"
        role="progressbar"
        aria-label={`Measuring your ${phase}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress * 100)}
      >
        <div style={{ width: `${progress * 100}%` }} />
      </div>
      <p className="tryon-fit" aria-live="polite">{hint}</p>
      <p className="small muted" style={{ margin: 0 }}>
        {needs === "hips"
          ? "Stand 2–3 m from the camera so you're in view from head to feet, feet together, arms out a little. Then turn to your side."
          : "Sit facing the camera with your head and chest in view and raise your arms out to the sides, then turn sideways in your chair with your arms still up. Or stand back so you're in view from head to feet: that also measures waist and hips."}{" "}
        Good light and fitted clothes help.
      </p>
      <div className="tryon-actions">
        <button className="btn-pill outline" onClick={onCancel}>Cancel</button>
      </div>
    </>
  );
}
