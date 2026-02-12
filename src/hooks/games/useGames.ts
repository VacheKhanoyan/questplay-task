// 

import { useInfiniteQuery } from "@tanstack/react-query";
import type { GamesQuery, PaginatedGamesResponse } from "@/types/games";
import { fetchGames } from "../../services/games.service";

export function useGames(query: GamesQuery) {
  return useInfiniteQuery<PaginatedGamesResponse>({
    queryKey: ["games", query],

    initialPageParam: 1,

    queryFn: ({ pageParam }) =>
      fetchGames({
        query,
        page: pageParam as number,
      }),

    getNextPageParam: (lastPage) => {
      const { page, limit, total } = lastPage;

      // if we still have more items → next page
      if (page * limit < total) {
        return page + 1;
      }

      return undefined;
    },
  });
}
