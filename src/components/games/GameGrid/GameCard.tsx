import { Game } from "../../../types/games";
import GameThumbnail from "./GameThumbnail";
import GameDetails from "./GameDetails";

export default function GameCard({ game }: { game: Game }) {
  return (
    <div className="border border-gray-200 rounded-lg shadow-sm hover:shadow-lg transition-shadow bg-white flex flex-col cursor-pointer">
      <GameThumbnail
        url={game?.content?.thumbnail?.url || ""}
        altText={game?.content?.thumbnail?.altText || ""}
      />
      <GameDetails name={game.name} provider={game.provider} />
    </div>
  );
}
