"use client";

import type { ReactNode } from "react";

type Props = {
  onClose: () => void;
  children: ReactNode;
};

export function ModalOverlay({ onClose, children }: Props) {
  return (
    <div
      className="fixed inset-0 z-[9999] bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}
