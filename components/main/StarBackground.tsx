"use client";

import React, { useState, useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import WebGLEffect from "../sub/WebGLEffect";
import { Points, PointMaterial, Preload } from "@react-three/drei";
// @ts-ignore
import * as random from "maath/random/dist/maath-random.esm";

const StarBackground = (props: any) => {
  const ref: any = useRef();
  const [sphere] = useState(() =>
    random.inSphere(new Float32Array(5000), { radius: 1.2 })
  );

  useFrame((state, delta) => {
    ref.current.rotation.x -= delta/10;
    ref.current.rotation.y -= delta/15;
  })


  return (
    <group rotation={[0,0, Math.PI / 4]}>
        <Points
        ref={ref}
        positions={sphere}
        stride={3}
        frustumCulled
        {...props}
        >
            <PointMaterial
                transparent
                color="$fff"
                size={0.002}
                sizeAttenuation={true}
                dethWrite={false}
            />
        </Points>
    </group>
  )
};

const StarsCanvas = () => (
    // pointer-events-none : sinon ce div fixed z-20 pleine viewport
    // intercepte TOUS les clics et bloque la sélection de texte de la page.
    // z-[-1] pour rester derrière tout le contenu (nav z-50, sections default).
    <div className="w-full h-auto fixed inset-0 z-[-1] pointer-events-none">
        <WebGLEffect>
          <Canvas camera={{ position: [0, 0, 1] }}>
            <Suspense fallback={null}>
              <StarBackground />
            </Suspense>
          </Canvas>
        </WebGLEffect>
    </div>
)

export default StarsCanvas;
