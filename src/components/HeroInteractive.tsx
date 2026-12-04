"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import wilsonPhoto from "../../public/wilson.jpg";

const FULL_NAME = "Wilson Ramires";

export function TypewriterName() {
  const [text, setText] = useState("");

  useEffect(() => {
    let index = 0;
    const timer = window.setInterval(() => {
      if (index <= FULL_NAME.length) {
        setText(FULL_NAME.slice(0, index));
        index += 1;
      } else {
        window.clearInterval(timer);
      }
    }, 150);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <span className="inline-block">
      {text}
      <span className="animate-blink text-emerald-400 font-light">|</span>
    </span>
  );
}

export function InteractiveProfilePhoto() {
  const glowRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia("(pointer: coarse)").matches
    ) {
      return;
    }

    let rafId = 0;
    const handleMouseMove = (e: MouseEvent) => {
      window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(() => {
        const x = (e.clientX / window.innerWidth - 0.5) * 20;
        const y = (e.clientY / window.innerHeight - 0.5) * 20;

        if (glowRef.current) {
          glowRef.current.style.transform = `translate3d(${x * 0.5}px, ${
            y * 0.5
          }px, 0)`;
        }
        if (frameRef.current) {
          frameRef.current.style.transform = `perspective(1000px) rotateY(${
            x * 0.5
          }deg) rotateX(${-y * 0.5}deg) scale(1.02)`;
        }
      });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className="relative flex justify-center items-center animate-fadeIn mt-8 md:mt-0">
      <div
        ref={glowRef}
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-green-600 via-emerald-500 to-green-800 rounded-full blur-3xl opacity-45 animate-pulse transition-transform duration-300 ease-out"
      />
      <div
        ref={frameRef}
        className="profile-morph relative w-56 h-56 md:w-96 md:h-96 overflow-hidden border-2 border-emerald-500/35 shadow-2xl shadow-emerald-500/30 transition-transform duration-300 ease-out"
      >
        <Image
          src={wilsonPhoto}
          alt="Wilson Ramires"
          fill
          sizes="(max-width: 768px) 224px, 384px"
          className="object-cover"
          placeholder="blur"
          priority
          quality={90}
        />
      </div>
    </div>
  );
}
