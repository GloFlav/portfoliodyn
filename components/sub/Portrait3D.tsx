"use client";

import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Suspense, useEffect, useRef } from "react";
import Image from "next/image";
import WebGLEffect from "./WebGLEffect";
import * as THREE from "three";
import { basePath } from "@/utils/basePath";

function PortraitMesh({
  scrollY,
  mouse,
}: {
  scrollY: { current: number };
  mouse: { current: { x: number; y: number } };
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const texture = useLoader(THREE.TextureLoader, `${basePath}/flavien-portrait.png`);

  useEffect(() => {
    if (texture) {
      texture.anisotropy = 16;
      texture.colorSpace = THREE.SRGBColorSpace;
    }
  }, [texture]);

  useFrame(() => {
    if (!meshRef.current) return;
    const targetRotY = -scrollY.current * 0.8 + mouse.current.x * 0.3;
    const targetRotX = -mouse.current.y * 0.15;
    meshRef.current.rotation.y += (targetRotY - meshRef.current.rotation.y) * 0.08;
    meshRef.current.rotation.x += (targetRotX - meshRef.current.rotation.x) * 0.08;
    meshRef.current.position.y += (mouse.current.y * 0.08 - meshRef.current.position.y) * 0.05;
  });

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[2.3, 3.2, 1, 1]} />
      <meshBasicMaterial
        map={texture}
        transparent
        side={THREE.DoubleSide}
        toneMapped={false}
      />
    </mesh>
  );
}

export default function Portrait3D() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const scrollY = useRef(0);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const onScroll = () => {
      if (!wrapRef.current) return;
      const rect = wrapRef.current.getBoundingClientRect();
      const vh = window.innerHeight;
      const center = rect.top + rect.height / 2;
      const distanceFromCenter = center - vh / 2;
      scrollY.current = Math.max(-1.2, Math.min(1.2, distanceFromCenter / vh));
    };

    const onMove = (e: PointerEvent) => {
      if (!wrapRef.current) return;
      const rect = wrapRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
      const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
      mouse.current.x = Math.max(-1, Math.min(1, x * 2));
      mouse.current.y = Math.max(-1, Math.min(1, y * 2));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  const fallback = (
    <Image
      src={`${basePath}/flavien-portrait.png`}
      alt="Portrait de Flavien"
      fill
      sizes="(max-width: 480px) 100vw, 440px"
      className="object-contain"
    />
  );

  return (
    <div
      ref={wrapRef}
      className="relative mx-auto aspect-[440/620] w-full max-w-[440px]"
      style={{
        WebkitMaskImage:
          "linear-gradient(to bottom, black 55%, black 72%, transparent 100%)",
        maskImage:
          "linear-gradient(to bottom, black 55%, black 72%, transparent 100%)",
      }}
    >
      <WebGLEffect fallback={fallback}>
        <Canvas
          camera={{ position: [0, 0, 3.6], fov: 45 }}
          gl={{ antialias: true, alpha: true, preserveDrawingBuffer: false }}
          dpr={[1, 2]}
          className="!absolute inset-0"
        >
          <Suspense fallback={null}>
            <PortraitMesh scrollY={scrollY} mouse={mouse} />
          </Suspense>
        </Canvas>
      </WebGLEffect>
    </div>
  );
}
