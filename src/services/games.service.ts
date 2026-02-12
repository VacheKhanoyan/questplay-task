import type { GamesQuery } from "../types/games";

type FetchGamesArgs = {
  query: GamesQuery;
  page: number;
};

export async function fetchGames({
  query,
  page,
}: FetchGamesArgs) {
  const params = new URLSearchParams();

  params.set("page", String(page));
  params.set("limit", "20");

  if (query.search) params.set("search", query.search);
  if (query.provider) params.set("provider", query.provider);
  if (query.mobileOnly) params.set("hasMobileVersion", "true");

  params.set("sort", query.sort);
  params.set("dir", query.dir);


  const res = await fetch(`/api/games?${params.toString()}`);
  if (!res.ok) throw new Error("Failed to fetch games");

  return res.json();
}
