import { useEffect, useRef } from "react";

export default function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduced || !fine) return;

    const el = ref.current;
    if (!el) return;

    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      el.style.opacity = "1";
    };
    const onLeave = () => {
      el.style.opacity = "0";
    };

    const follow = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      el.style.left = x + "px";
      el.style.top = y + "px";
      rafId = requestAnimationFrame(follow);
    };

    window.addEventListener("mousemove", onMove);
    document.documentElement.addEventListener("mouseleave", onLeave);
    rafId = requestAnimationFrame(follow);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="fixed w-[340px] h-[340px] rounded-full pointer-events-none z-[2] opacity-0 transition-opacity duration-400"
      style={{
        background: "radial-gradient(circle, rgba(45,212,191,.07), transparent 60%)",
        transform: "translate(-50%, -50%)",
      }}
      aria-hidden="true"
    />
  );
}