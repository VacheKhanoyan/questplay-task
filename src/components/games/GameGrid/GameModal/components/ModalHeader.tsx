"use client";

import type { Game } from "../../../../../types/games";

type Props = {
  game: Game;
  onClose: () => void;
};

export function ModalHeader({ game, onClose }: Props) {
  return (
    <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-slate-200">
      <div className="min-w-0">
        <h2 className="text-2xl font-semibold text-slate-900 truncate">
          {game.name}
        </h2>

        <p className="mt-1 text-sm text-slate-600">
          <span className="font-medium text-slate-700">{game.provider}</span>
          <span className="mx-2 text-slate-300">•</span>
          {game.primaryType}
        </p>
      </div>

      <button
        onClick={onClose}
        aria-label="Close"
        className="shrink-0 inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500
                   hover:bg-slate-50 hover:text-slate-700 active:bg-slate-100"
        type="button"
      >
        ✕
      </button>
    </div>
  );
}
