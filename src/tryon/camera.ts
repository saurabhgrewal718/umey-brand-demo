import { FaceLandmarker, FilesetResolver, PoseLandmarker } from "@mediapipe/tasks-vision";

// Camera and body tracking shared by the fit guide and the measuring scan. Everything runs in the browser.
// Keep the wasm version in sync with @mediapipe/tasks-vision in package.json.
const WASM_URL = "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.2.3/wasm";
const MODEL_URL = "https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task";

const FACE_MODEL_URL = "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task";

const landmarkers = new Map<string, Promise<PoseLandmarker>>();
let faceLandmarker: Promise<FaceLandmarker> | null = null;

// The face model (478 points, including the irises), for measuring up close. Video mode only.
export function getFaceLandmarker(): Promise<FaceLandmarker> {
  if (!faceLandmarker) {
    faceLandmarker = (async () => {
      const fileset = await FilesetResolver.forVisionTasks(WASM_URL);
      const create = (delegate: "GPU" | "CPU") =>
        FaceLandmarker.createFromOptions(fileset, { baseOptions: { modelAssetPath: FACE_MODEL_URL, delegate }, runningMode: "VIDEO", numFaces: 1 });
      try {
        return await create("GPU");
      } catch {
        return await create("CPU");
      }
    })();
    faceLandmarker.catch(() => (faceLandmarker = null));
  }
  return faceLandmarker;
}

// One landmarker per running mode, with or without the body-outline mask (the mask is extra work per frame).
export function getLandmarker(mode: "VIDEO" | "IMAGE", masks = false): Promise<PoseLandmarker> {
  const key = `${mode}-${masks}`;
  let created = landmarkers.get(key);
  if (!created) {
    created = (async () => {
      const fileset = await FilesetResolver.forVisionTasks(WASM_URL);
      const create = (delegate: "GPU" | "CPU") =>
        PoseLandmarker.createFromOptions(fileset, {
          baseOptions: { modelAssetPath: MODEL_URL, delegate },
          runningMode: mode,
          numPoses: 1,
          outputSegmentationMasks: masks,
        });
      try {
        return await create("GPU");
      } catch {
        return await create("CPU");
      }
    })();
    landmarkers.set(key, created);
    created.catch(() => landmarkers.delete(key));
  }
  return created;
}

// Starts the front camera in `video` and waits until it plays. Throws an Error whose message is for the shopper;
// `fallback` is the sentence that tells them what to do instead (e.g. "Use a photo instead.").
export async function startCamera(video: HTMLVideoElement, fallback: string): Promise<MediaStream> {
  if (!navigator.mediaDevices?.getUserMedia) {
    throw new Error(`${window.isSecureContext ? "This browser can't open the camera." : "The camera needs a secure (https) connection."} ${fallback}`);
  }
  let stream: MediaStream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false });
  } catch (e) {
    throw new Error(`${cameraProblem(e)} ${fallback}`);
  }
  video.srcObject = stream;
  if (!video.videoWidth) await new Promise((r) => video.addEventListener("loadedmetadata", r, { once: true }));
  await video.play().catch(() => {});
  return stream;
}

function cameraProblem(e: unknown) {
  const name = (e as DOMException)?.name;
  if (name === "NotAllowedError") return "Camera access was blocked: allow it in your browser settings.";
  if (name === "NotFoundError" || name === "OverconstrainedError") return "No camera found.";
  if (name === "NotReadableError") return "The camera is being used by another app: close it and try again.";
  return "Couldn't open the camera.";
}
