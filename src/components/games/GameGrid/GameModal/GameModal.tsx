"use client";

import type { Game } from "../../../../types/games";
import { useEscapeKey } from "./useEscapeKey";
import { pickGameImage, formatJackpot } from "./gameModal.utils";
import { ModalOverlay } from "./components/ModalOverlay";
import { ModalHeader } from "./components/ModalHeader";
import { ModalImageBlock } from "./components/ModalImageBlock";
import { ModalDetails } from "./components/ModalDetails";
import { ModalFooter } from "./components/ModalFooter";

type Props = {
  game: Game | null;
  onClose: () => void;
};

export default function GameModal({ game, onClose }: Props) {
  useEscapeKey(onClose);

  if (!game) return null;

  const img = pickGameImage(game);
  const jackpotText = formatJackpot(game);

  return (
    <ModalOverlay onClose={onClose}>
      <ModalHeader game={game} onClose={onClose} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-6 py-6">
        <ModalImageBlock game={game} img={img} jackpotText={jackpotText} />
        <ModalDetails game={game} />
      </div>

      <ModalFooter game={game} onClose={onClose} />
    </ModalOverlay>
  );
}
