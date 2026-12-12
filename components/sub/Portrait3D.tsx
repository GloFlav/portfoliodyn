"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { basePath } from "@/utils/basePath";

export default function Portrait3D() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [rotateY, setRotateY] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const onScroll = () => {
      if (!wrapRef.current) return;
      const rect = wrapRef.current.getBoundingClientRect();
      const vh = window.innerHeight;
      const center = rect.top + rect.height / 2;
      const distanceFromCenter = center - vh / 2;
      const normalized = Math.max(-1, Math.min(1, distanceFromCenter / vh));
      setRotateY(-normalized * 28);
    };

    const onMove = (e: PointerEvent) => {
      if (!wrapRef.current) return;
      const rect = wrapRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
      const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
      setTilt({ x: Math.max(-1, Math.min(1, x)), y: Math.max(-1, Math.min(1, y)) });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  const finalRotateY = rotateY + tilt.x * 12;
  const finalRotateX = -tilt.y * 8;
  const finalTranslateZ = Math.abs(rotateY) > 10 ? -30 : 0;

  return (
    <div
      ref={wrapRef}
      className="relative flex w-full justify-center"
      style={{ perspective: "1400px" }}
    >
      <div
        className="will-change-transform transition-transform duration-200 ease-out"
        style={{
          transform: `rotateY(${finalRotateY}deg) rotateX(${finalRotateX}deg) translateZ(${finalTranslateZ}px)`,
          transformStyle: "preserve-3d",
        }}
      >
        <Image
          src={`${basePath}/flavien-portrait.png`}
          alt="Flavien portrait"
          width={500}
          height={700}
          priority
          className="h-auto w-full max-w-[440px] object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.55)]"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, black 55%, black 72%, transparent 100%)",
            maskImage:
              "linear-gradient(to bottom, black 55%, black 72%, transparent 100%)",
          }}
        />
      </div>
    </div>
  );
}
