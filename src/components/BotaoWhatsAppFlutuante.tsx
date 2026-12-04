"use client";
import { useState, useRef, useEffect, useCallback } from "react";
import { WHATSAPP_LINK } from "@/lib/constants";

export default function BotaoWhatsAppFlutuante() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [initialized, setInitialized] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [hasMoved, setHasMoved] = useState(false);
  const dragRef = useRef<{ startX: number; startY: number; offsetX: number; offsetY: number } | null>(null);
  const btnRef = useRef<HTMLDivElement>(null);
  const BTN_SIZE = typeof window !== "undefined" && window.innerWidth < 640 ? 52 : 60;
  const MARGIN = 16;

  // Posição inicial: canto inferior direito
  useEffect(() => {
    setPosition({
      x: window.innerWidth - BTN_SIZE - MARGIN,
      y: window.innerHeight - BTN_SIZE - 80,
    });
    setInitialized(true);
  }, []);

  // Garante que o botão nunca saia da tela ao redimensionar
  useEffect(() => {
    const handleResize = () => {
      setPosition((prev) => ({
        x: Math.min(prev.x, window.innerWidth - BTN_SIZE - MARGIN),
        y: Math.min(prev.y, window.innerHeight - BTN_SIZE - MARGIN),
      }));
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const clamp = useCallback(
    (x: number, y: number) => ({
      x: Math.max(MARGIN, Math.min(x, window.innerWidth - BTN_SIZE - MARGIN)),
      y: Math.max(MARGIN, Math.min(y, window.innerHeight - BTN_SIZE - MARGIN)),
    }),
    []
  );

  // --- MOUSE ---
  const onMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setHasMoved(false);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      offsetX: position.x,
      offsetY: position.y,
    };
    setDragging(true);
  };

  useEffect(() => {
    if (!dragging) return;
    const onMouseMove = (e: MouseEvent) => {
      if (!dragRef.current) return;
      const dx = e.clientX - dragRef.current.startX;
      const dy = e.clientY - dragRef.current.startY;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) setHasMoved(true);
      setPosition(clamp(dragRef.current.offsetX + dx, dragRef.current.offsetY + dy));
    };
    const onMouseUp = () => setDragging(false);

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, [dragging, clamp]);

  // --- TOUCH ---
  const onTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    setHasMoved(false);
    dragRef.current = {
      startX: touch.clientX,
      startY: touch.clientY,
      offsetX: position.x,
      offsetY: position.y,
    };
    setDragging(true);
  };

  useEffect(() => {
    if (!dragging) return;
    const onTouchMove = (e: TouchEvent) => {
      if (!dragRef.current) return;
      const touch = e.touches[0];
      const dx = touch.clientX - dragRef.current.startX;
      const dy = touch.clientY - dragRef.current.startY;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) setHasMoved(true);
      setPosition(clamp(dragRef.current.offsetX + dx, dragRef.current.offsetY + dy));
    };
    const onTouchEnd = () => setDragging(false);

    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd);
    return () => {
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [dragging, clamp]);

  const handleClick = () => {
    if (!hasMoved) window.open(WHATSAPP_LINK, "_blank");
  };

  if (!initialized) return null;

  return (
    <div
      ref={btnRef}
      onMouseDown={onMouseDown}
      onTouchStart={onTouchStart}
      onClick={handleClick}
      className="fixed z-[9998] cursor-grab active:cursor-grabbing select-none touch-none"
      style={{
        left: position.x,
        top: position.y,
        width: BTN_SIZE,
        height: BTN_SIZE,
      }}
    >
      <div className="w-full h-full bg-green-500 hover:bg-green-400 rounded-full flex items-center justify-center shadow-lg shadow-green-600/30 transition-colors">
        <svg viewBox="0 0 32 32" className="w-7 h-7 sm:w-8 sm:h-8 fill-white">
          <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16c0 3.5 1.128 6.744 3.046 9.378L1.054 31.29l6.146-1.97C9.736 31.016 12.746 32 16.004 32 24.826 32 32 24.822 32 16S24.826 0 16.004 0zm9.35 22.606c-.392 1.106-1.942 2.024-3.186 2.292-.852.18-1.964.324-5.71-1.228-4.796-1.986-7.882-6.846-8.122-7.172-.23-.318-1.89-2.52-1.89-4.808 0-2.288 1.196-3.412 1.62-3.876.424-.464.926-.58 1.234-.58.308 0 .616.004.886.016.284.012.666-.108 1.042.794.392.94 1.332 3.246 1.448 3.482.118.236.196.512.04.826-.158.316-.236.512-.47.79-.236.278-.496.62-.708.832-.236.236-.482.492-.206.964.274.47 1.22 2.014 2.62 3.264 1.8 1.606 3.318 2.104 3.788 2.34.47.236.746.196 1.02-.118.278-.316 1.178-1.374 1.492-1.846.316-.47.628-.392 1.06-.236.432.158 2.738 1.292 3.208 1.528.47.236.782.354.9.55.116.196.116 1.136-.276 2.242z" />
        </svg>
      </div>
    </div>
  );
}