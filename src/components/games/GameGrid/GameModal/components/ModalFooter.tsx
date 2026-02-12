"use client";

import type { Game } from "../../../../../types/games";

type Props = {
  game: Game;
  onClose: () => void;
};

export function ModalFooter({ game, onClose }: Props) {
  return (
    <div className="flex items-center justify-end gap-2 px-6 py-4 border-t border-slate-200 bg-slate-50">
      <button
        onClick={onClose}
        className="h-10 rounded-lg border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800
                   hover:bg-slate-50 active:bg-slate-100"
        type="button"
      >
        Close
      </button>

      <button
        type="button"
        className="h-10 rounded-lg bg-indigo-600 px-4 text-sm font-semibold text-white hover:bg-indigo-700 active:bg-indigo-800"
        onClick={() => alert(`Play ${game.name} (demo)`)}
      >
        Play (demo)
      </button>
    </div>
  );
}
