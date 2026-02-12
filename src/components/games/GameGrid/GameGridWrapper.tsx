"use client";

import { useMemo, useState } from "react";
import { useDebounce } from "use-debounce";
import SearchBar from "./SearchBar";
import FiltersBar from "../FiltersBar/FiltersBar";
import GameGrid from "./GameGrid";
import GameModal from "./GameModal/GameModal";
import { GamesQuery, Game } from "../../../types/games";

export default function GameGridWrapper() {
  const [search, setSearch] = useState("");
  const [debouncedSearch] = useDebounce(search, 500);

  const [query, setQuery] = useState<GamesQuery>({
    search: "",
    provider: "",
    mobileOnly: false,
    sort: "sortOrder",
    dir: "asc",
  });

  const finalQuery = useMemo(
    () => ({ ...query, search: debouncedSearch }),
    [query, debouncedSearch],
  );

  const [selectedGame, setSelectedGame] = useState<Game | null>(null);

  return (
    <div className="max-w-6xl mx-auto px-4">
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-5">
        <SearchBar value={search} onChange={setSearch} />
        <FiltersBar query={query} onChange={setQuery} />
      </div>

      <div className="mt-8">
        <GameGrid query={finalQuery} onSelect={setSelectedGame} />
        <GameModal game={selectedGame} onClose={() => setSelectedGame(null)} />
      </div>
    </div>
  );
}
