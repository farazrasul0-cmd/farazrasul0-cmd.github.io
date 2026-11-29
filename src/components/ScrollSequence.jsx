import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useMotionValue } from "motion/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function ScrollSequence({
  name,
  frameCount,
  scrollLength = 4000,
  children, // (progress) => JSX
}) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const imagesRef = useRef([]);
  const [folder, setFolder] = useState(null);
  const [firstFrameReady, setFirstFrameReady] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(name === "hero");
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  const progress = useMotionValue(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    setFolder(window.innerWidth < 768 ? `${name}-sm` : name);
  }, [name]);

  useEffect(() => {
    if (shouldLoad || !wrapRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "800px 0px" }
    );
    observer.observe(wrapRef.current);
    return () => observer.disconnect();
  }, [shouldLoad]);

  useEffect(() => {
    if (!folder || !shouldLoad) return;
    let cancelled = false;
    setFirstFrameReady(false);

    const countToLoad = reducedMotion ? 1 : frameCount;
    const imgs = new Array(frameCount);

    // Load frame 0 first so the section becomes interactive immediately
    const firstImg = new Image();
    firstImg.src = `/frames/${folder}/frame_0001.webp`;
    const markReady = () => {
      if (!cancelled) setFirstFrameReady(true);
    };
    firstImg.onload = markReady;
    firstImg.onerror = markReady;
    imgs[0] = firstImg;

    // Load remaining frames in the background
    for (let i = 1; i < countToLoad; i++) {
      const img = new Image();
      img.src = `/frames/${folder}/frame_${String(i + 1).padStart(4, "0")}.webp`;
      imgs[i] = img;
    }

    imagesRef.current = imgs;
    return () => {
      cancelled = true;
    };
  }, [folder, frameCount, shouldLoad, reducedMotion]);

  const draw = (index) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let img = imagesRef.current[index];
    if (!img?.complete || !img.naturalWidth) {
      for (let j = index - 1; j >= 0; j--) {
        const candidate = imagesRef.current[j];
        if (candidate?.complete && candidate.naturalWidth) {
          img = candidate;
          break;
        }
      }
    }
    if (!img?.complete || !img.naturalWidth) return;

    const ctx = canvas.getContext("2d");
    const cr = canvas.width / canvas.height;
    const ir = img.width / img.height;
    let w, h, x, y;
    if (ir > cr) {
      h = canvas.height; w = h * ir; x = (canvas.width - w) / 2; y = 0;
    } else {
      w = canvas.width; h = w / ir; x = 0; y = (canvas.height - h) / 2;
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, x, y, w, h);
  };

  useGSAP(
    () => {
      if (!firstFrameReady) return;
      const canvas = canvasRef.current;
      const state = { frame: 0 };

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;
        draw(Math.round(state.frame));
      };
      resize();
      window.addEventListener("resize", resize);

      if (reducedMotion) {
        return () => window.removeEventListener("resize", resize);
      }

      const effectiveScrollLength =
        window.innerWidth < 768 ? Math.round(scrollLength * 0.75) : scrollLength;

      gsap.to(state, {
        frame: frameCount - 1,
        ease: "none",
        snap: "frame",
        onUpdate: () => draw(state.frame),
        scrollTrigger: {
          trigger: wrapRef.current,
          start: "top top",
          end: `+=${effectiveScrollLength}`,
          scrub: 1,
          pin: true,
          onUpdate: (self) => progress.set(self.progress),
        },
      });

      ScrollTrigger.refresh();

      return () => window.removeEventListener("resize", resize);
    },
    { dependencies: [firstFrameReady, reducedMotion, scrollLength], scope: wrapRef }
  );

  return (
    <section
      ref={wrapRef}
      className="relative h-screen w-full overflow-hidden bg-black"
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/40" />

      {children?.(progress, reducedMotion)}
    </section>
  );
}