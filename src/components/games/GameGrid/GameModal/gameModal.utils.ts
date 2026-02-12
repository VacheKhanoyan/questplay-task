import type { Game } from "../../../../types/games";

export type PickedImage = { url: string; altText?: string | null };

export function pickGameImage(game: Game): PickedImage | null {
  return (
    game.content.thumbnailSquare ??
    game.content.thumbnailLandscape ??
    game.content.thumbnail ??
    game.content.thumbnailPortrait ??
    null
  );
}

export function formatJackpot(game: Game): string | null {
  const j = game.jackpotValue;
  if (!j) return null;
  return `${j.currencySymbol}${j.value.toFixed(2)}`;
}
