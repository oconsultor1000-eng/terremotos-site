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
  const BTN_SIZE = 60;

  // Posição inicial: canto inferior direito
  useEffect(() => {
    setPosition({
      x: window.innerWidth - BTN_SIZE - 20,
      y: window.innerHeight - BTN_SIZE - 20,
    });
    setInitialized(true);
  }, []);

  // Garante que o botão nunca saia da tela ao redimensionar
  useEffect(() => {
    const handleResize = () => {
      setPosition((prev) => ({
        x: Math.min(prev.x, window.innerWidth - BTN_SIZE - 8),
        y: Math.min(prev.y, window.innerHeight - BTN_SIZE - 8),
      }));
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const clamp = useCallback(
    (x: number, y: number) => ({
      x: Math.max(8, Math.min(x, window.innerWidth - BTN_SIZE - 8)),
      y: Math.max(8, Math.min(y, window.innerHeight - BTN_SIZE - 8)),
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
      setPosition(
        clamp(dragRef.current.offsetX + dx, dragRef.current.offsetY + dy)
      );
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
      setPosition(
        clamp(dragRef.current.offsetX + dx, dragRef.current.offsetY + dy)
      );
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
    if (!hasMoved) {
      window.open(WHATSAPP_LINK, "_blank");
    }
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
        <svg viewBox="0 0 32 32" className="w-8 h-8 fill-white">
          <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16c0 3.5 1.128 6.744 3.046 9.378L1.054 31.29l6.146-1.97C9.736 31.016 12.746 32 16.004 32 24.826 32 32 24.822 32 16S24.826 0 16.004 0zm9.35 22.606c-.392 1.106-1.942 2.024-3.186 2.292-.852.18-1.964.324-5.71-1.228-4.796-1.986-7.882-6.846-8.122-7.164-.228-.318-1.926-2.566-1.926-4.892s1.218-3.47 1.65-3.942c.394-.428 1.04-.64 1.66-.64.198 0 .376.01.536.018.432.018.648.044.934.724.356.846 1.224 2.986 1.33 3.204.108.218.216.516.066.816-.14.308-.264.498-.482.754-.218.258-.424.456-.642.734-.198.248-.422.514-.176.946.246.432 1.094 1.804 2.35 2.922 1.616 1.438 2.978 1.886 3.402 2.094.324.158.71.128.966-.148.324-.356.724-.946 1.132-1.528.29-.416.658-.468 1.014-.318.362.148 2.286 1.078 2.678 1.274.392.198.652.294.748.458.094.164.094.95-.298 2.056z" />
        </svg>
      </div>
    </div>
  );
}