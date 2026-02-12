"use client";
import { useGames } from "../../../hooks/games/useGames";
import GameCard from "./GameCard";

import { Game, GamesQuery } from "../../../types/games";
import { Spinner } from "./Spinner";
import { LoadMoreButton } from "./LoadMoreButton";

export default function GameGrid({
  query,
  onSelect,
}: {
  query: GamesQuery;
  onSelect: (game: Game) => void;
}) {
  const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useGames(query);

  if (isLoading) return <Spinner />;

  const allGames = data?.pages.flatMap((page) => page.games) ?? [];
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {allGames.map((game: Game) => (
          <button
            key={game.id}
            type="button"
            onClick={() => onSelect(game)}
            className="text-left"
          >
            <GameCard game={game} />
          </button>
        ))}
      </div>

      {hasNextPage && (
        <LoadMoreButton
          onLoadMore={fetchNextPage}
          isLoading={isFetchingNextPage}
        />
      )}
    </>
  );
}
