import { useEffect, useRef, useState } from "react";
import { FABRICS } from "../data";

const REDUCE = "(prefers-reduced-motion: reduce)";

// A fabric's picture: a silent 6-second loop of the fabric moving, square, cropped with cover.
// The loop downloads only when it comes near the screen and pauses when it leaves. Visitors who ask for reduced motion get the
// still (the loop's first frame), so nothing jumps when the loop starts.
export default function FabricImage({ f }: { f: (typeof FABRICS)[number] }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [still, setStill] = useState(() => window.matchMedia(REDUCE).matches);

  useEffect(() => {
    const mq = window.matchMedia(REDUCE);
    const onChange = () => setStill(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!v.getAttribute("src")) v.src = f.loop;
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { rootMargin: "200px" },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [f.loop, still]);

  if (still) return <img src={f.still} alt={f.alt} loading="lazy" />;
  return <video ref={ref} poster={f.still} muted loop playsInline preload="none" role="img" aria-label={f.alt} />;
}
