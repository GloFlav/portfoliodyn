"use client";

import { Component, useEffect, useState, type ReactNode } from "react";

type Props = { children: ReactNode; fallback?: ReactNode };

class WebGLErrorBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export default function WebGLEffect({ children, fallback = null }: Props) {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function update() {
      if (motion.matches) {
        setEnabled(false);
        return;
      }

      try {
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
        context?.getExtension("WEBGL_lose_context")?.loseContext();
        setEnabled(Boolean(context));
      } catch {
        setEnabled(false);
      }
    }

    update();
    motion.addEventListener("change", update);
    return () => motion.removeEventListener("change", update);
  }, []);

  return enabled ? <WebGLErrorBoundary fallback={fallback}>{children}</WebGLErrorBoundary> : fallback;
}
