'use client';

import { Info } from 'lucide-react';
import { useState, useCallback, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';

const INITIAL_POSITION = { top: 0, left: 0 };

export function Tooltip({ text }: { text: string }) {
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState(INITIAL_POSITION);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const handleToggle = useCallback(() => {
    setOpen((prev) => {
      if (!prev && triggerRef.current) {
        const rect = triggerRef.current.getBoundingClientRect();
        setPosition({
          top: rect.top + window.scrollY - 8,
          left: Math.min(Math.max(rect.left + rect.width / 2, 120), window.innerWidth - 120),
        });
      }
      return !prev;
    });
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleClick = (e: MouseEvent) => {
      if (triggerRef.current && e.target instanceof Node && !triggerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [open]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={handleToggle}
        className="inline-flex text-muted-foreground hover:text-foreground transition-colors"
        aria-label="설명 보기"
      >
        <Info className="h-3.5 w-3.5" />
      </button>
      {open &&
        createPortal(
          <div
            className="fixed z-50 w-56 -translate-x-1/2 -translate-y-full rounded-lg bg-popover border border-border p-3 text-xs text-popover-foreground shadow-xl"
            style={{ top: position.top, left: position.left }}
          >
            {text}
          </div>,
          document.body,
        )}
    </>
  );
}
