"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";

const MeshGradient = dynamic(
  () =>
    import("@paper-design/shaders-react")
      .then((m) => m.MeshGradient)
      .catch(() => () => null),
  { ssr: false }
);

const HERO_COLORS = ["#020504", "#042f1e", "#047857", "#10b981"];
const CONTACT_COLORS = ["#020504", "#042f1e", "#065f46", "#10b981"];

const STATIC_BACKGROUNDS = {
  hero:
    "radial-gradient(65% 55% at 82% 28%, rgba(16, 185, 129, 0.24) 0%, rgba(16, 185, 129, 0) 70%), " +
    "radial-gradient(75% 65% at 22% 75%, rgba(4, 120, 87, 0.22) 0%, rgba(4, 120, 87, 0) 72%), " +
    "radial-gradient(90% 80% at 50% 50%, rgba(4, 47, 30, 0.45) 0%, rgba(2, 5, 4, 0) 80%), " +
    "#050505",
  contact:
    "radial-gradient(60% 55% at 50% 55%, rgba(16, 185, 129, 0.20) 0%, rgba(16, 185, 129, 0) 70%), " +
    "radial-gradient(85% 75% at 20% 80%, rgba(6, 95, 70, 0.22) 0%, rgba(2, 5, 4, 0) 75%), " +
    "#050505",
} as const;

const SOFTWARE_RENDERER =
  /swiftshader|llvmpipe|softpipe|software|basic render/i;

let cachedHardwareSupport: boolean | null = null;

function checkWebGL2Hardware(): boolean {
  if (typeof document === "undefined") return false;
  if (cachedHardwareSupport !== null) return cachedHardwareSupport;

  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2");
    if (!gl || gl.isContextLost()) {
      cachedHardwareSupport = false;
      return false;
    }
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = String(
      gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER)
    );
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    cachedHardwareSupport = !SOFTWARE_RENDERER.test(renderer);
    return cachedHardwareSupport;
  } catch {
    cachedHardwareSupport = false;
    return false;
  }
}

function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (onStoreChange) => {
      if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
        return () => {};
      }
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onStoreChange);
      return () => mql.removeEventListener("change", onStoreChange);
    },
    () =>
      typeof window !== "undefined" && typeof window.matchMedia === "function"
        ? window.matchMedia(query).matches
        : false,
    () => false
  );
}

interface MeshBackgroundProps {
  variant?: "hero" | "contact";
  className?: string;
}

export default function MeshBackground({
  variant = "hero",
  className = "",
}: MeshBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [canRenderWebGL, setCanRenderWebGL] = useState(false);
  const [isInView, setIsInView] = useState(variant === "hero");

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      setCanRenderWebGL(checkWebGL2Hardware());
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { rootMargin: "150px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const colors = variant === "hero" ? HERO_COLORS : CONTACT_COLORS;
  const speed = reduceMotion || !isInView ? 0 : 0.42;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={{ background: STATIC_BACKGROUNDS[variant] }}
    >
      {canRenderWebGL ? (
        <div
          className={`absolute inset-0 transition-opacity duration-1000 ${
            variant === "hero" ? "opacity-65" : "opacity-50"
          }`}
        >
          <MeshGradient
            width="100%"
            height="100%"
            maxPixelCount={1280 * 720}
            colors={colors}
            distortion={0.9}
            swirl={0.55}
            grainMixer={0.18}
            grainOverlay={0.24}
            speed={speed}
            scale={1.25}
          />
        </div>
      ) : null}

      {variant === "hero" ? (
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/55 via-[#050505]/30 to-[#050505]" />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#050505]/40 to-[#050505]" />
      )}
    </div>
  );
}
