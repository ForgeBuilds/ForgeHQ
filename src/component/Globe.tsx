import createGlobe, { type COBEOptions } from "cobe";
import { useEffect, useRef } from "react";

// Adapted from the shadcnspace COBE globe (via 21st.dev), tuned for this
// site's dark theme: dark-mode globe, warm gray landmasses, orange markers
// matching --accent (#f97316). Drag to spin; otherwise it rotates slowly.
// COBE v2 has no onRender callback — frames are driven via globe.update()
// from the RAF loop in the effect below.
const GLOBE_CONFIG: COBEOptions = {
  width: 800,
  height: 800,
  devicePixelRatio: 2,
  phi: 0,
  theta: 0.25,
  dark: 1,
  diffuse: 1.4,
  mapSamples: 16000,
  mapBrightness: 9,
  baseColor: [0.36, 0.34, 0.35],
  markerColor: [249 / 255, 115 / 255, 22 / 255],
  glowColor: [0.9, 0.75, 0.6],
  markers: [
    { location: [14.5995, 120.9842], size: 0.03 },
    { location: [19.076, 72.8777], size: 0.1 },
    { location: [23.8103, 90.4125], size: 0.05 },
    { location: [30.0444, 31.2357], size: 0.07 },
    { location: [39.9042, 116.4074], size: 0.08 },
    { location: [-23.5505, -46.6333], size: 0.1 },
    { location: [19.4326, -99.1332], size: 0.1 },
    { location: [40.7128, -74.006], size: 0.1 },
    { location: [34.6937, 135.5022], size: 0.05 },
    { location: [41.0082, 28.9784], size: 0.06 },
  ],
};

export function Globe({
  className = "",
  config = GLOBE_CONFIG,
}: {
  className?: string;
  config?: COBEOptions;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerInteracting = useRef<number | null>(null);
  const pointerInteractionMovement = useRef(0);
  const phiRef = useRef(0);
  const dragRef = useRef(0);
  const widthRef = useRef(0);

  const updatePointerInteraction = (value: number | null) => {
    pointerInteracting.current = value;
    if (canvasRef.current) {
      canvasRef.current.style.cursor = value ? "grabbing" : "grab";
    }
  };

  const updateMovement = (clientX: number) => {
    if (pointerInteracting.current !== null) {
      const delta = clientX - pointerInteracting.current;
      pointerInteractionMovement.current = delta;
      dragRef.current = delta / 200;
    }
  };

  const reduceMotionRef = useRef(false);
  const visibleRef = useRef(true);

  useEffect(() => {
    reduceMotionRef.current =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    const onResize = () => {
      if (canvasRef.current) {
        widthRef.current = canvasRef.current.offsetWidth;
      }
    };
    window.addEventListener("resize", onResize);
    onResize();

    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const globe = createGlobe(canvas, {
      ...config,
      width: widthRef.current * 2,
      height: widthRef.current * 2,
    });

    const intersection = new IntersectionObserver(
      (entries) => {
        visibleRef.current = entries.some((entry) => entry.isIntersecting);
      },
      { threshold: 0 },
    );
    intersection.observe(canvas);

    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (document.hidden || !visibleRef.current) return;
      if (!pointerInteracting.current && !reduceMotionRef.current) {
        phiRef.current += 0.005;
      }
      globe.update({
        phi: phiRef.current + dragRef.current,
        width: widthRef.current * 2,
        height: widthRef.current * 2,
      });
    };
    raf = requestAnimationFrame(tick);

    const fadeIn = window.setTimeout(() => {
      canvas.style.opacity = "1";
    }, 100);

    return () => {
      cancelAnimationFrame(raf);
      intersection.disconnect();
      window.clearTimeout(fadeIn);
      window.removeEventListener("resize", onResize);
      globe.destroy();
    };
    // Globe is created once; config is treated as static (module default).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      className={[
        "absolute inset-0 mx-auto aspect-square w-full max-w-[600px]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <canvas
        className="size-full opacity-0 transition-opacity duration-500 [contain:layout_paint_size]"
        ref={canvasRef}
        onPointerDown={(e) =>
          updatePointerInteraction(
            e.clientX - pointerInteractionMovement.current,
          )
        }
        onPointerUp={() => updatePointerInteraction(null)}
        onPointerOut={() => updatePointerInteraction(null)}
        onPointerLeave={() => updatePointerInteraction(null)}
        onMouseMove={(e) => updateMovement(e.clientX)}
        onTouchMove={(e) =>
          e.touches[0] && updateMovement(e.touches[0].clientX)
        }
      />
    </div>
  );
}
