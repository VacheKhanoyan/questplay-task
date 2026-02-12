"use client";

import Image from "next/image";
import type { Game } from "../../../../../types/games";
import type { PickedImage } from "../gameModal.utils";
import { Badge } from "./Badge";

type Props = {
  game: Game;
  img: PickedImage | null;
  jackpotText: string | null;
};

export function ModalImageBlock({ game, img, jackpotText }: Props) {
  const src = img?.url?.trim() || null;
  const alt = (img?.altText || game.name).trim();

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
      <div className="aspect-square w-full overflow-hidden rounded-lg bg-white flex items-center justify-center">
        {src ? (
          <div className="relative h-full w-full">
            <Image
              src={src}
              alt={alt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        ) : (
          <div className="text-sm text-slate-500">No image available</div>
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {game.hasMobileVersion && <Badge tone="indigo">Mobile</Badge>}
        {game.shouldShowJackpot && <Badge tone="amber">Jackpot</Badge>}
        {game.isAvailableForFun && <Badge tone="emerald">Fun</Badge>}
        {game.isNew && <Badge tone="blue">New</Badge>}
        {game.isHot && <Badge tone="rose">Hot</Badge>}
      </div>

      {jackpotText && (
        <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2">
          <div className="text-xs font-semibold text-amber-800">
            Jackpot value
          </div>
          <div className="text-sm font-medium text-amber-900">
            {jackpotText}
          </div>
        </div>
      )}
    </div>
  );
}
