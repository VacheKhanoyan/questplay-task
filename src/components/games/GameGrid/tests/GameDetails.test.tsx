import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import type {
  FetchNextPageOptions,
  InfiniteData,
  InfiniteQueryObserverResult,
} from "@tanstack/react-query";

import GameGrid from "../GameGrid";
import type { Game, GamesQuery } from "../../../../types/games";
import type { PaginatedGamesResponse } from "../../../../types/games";
import { useGames } from "../../../../hooks/games/useGames";

vi.mock("../../../../hooks/games/useGames", () => ({
  useGames: vi.fn(),
}));

vi.mock("../GameCard", () => ({
  default: ({ game }: { game: Game }) => (
    <div data-testid={`game-card-${game.id}`}>{game.name}</div>
  ),
}));

type FetchNextPageFn = (
  options?: FetchNextPageOptions,
) => Promise<
  InfiniteQueryObserverResult<
    InfiniteData<PaginatedGamesResponse, unknown>,
    Error
  >
>;

const resolvedFetchNextPageResult = Promise.resolve(
  {} as InfiniteQueryObserverResult<
    InfiniteData<PaginatedGamesResponse, unknown>,
    Error
  >,
);

type UseGamesReturn = ReturnType<typeof useGames>;
const mockedUseGames = vi.mocked(useGames);

const query: GamesQuery = {
  provider: "",
  mobileOnly: false,
  sort: "sortOrder",
  dir: "asc",
  search: "",
};

const games: Game[] = [
  { id: "1", name: "Game One", provider: "NetEnt" } as Game,
  { id: "2", name: "Game Two", provider: "Play'n GO" } as Game,
];

const makeUseGames = (
  override: Partial<UseGamesReturn> = {},
): UseGamesReturn => {
  const base = {
    data: undefined,
    isLoading: false,
    fetchNextPage: vi.fn<FetchNextPageFn>(() => resolvedFetchNextPageResult),
    hasNextPage: false,
    isFetchingNextPage: false,
    ...override,
  } satisfies Partial<UseGamesReturn>;

  return base as unknown as UseGamesReturn;
};

describe("GameGrid", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("shows Spinner when loading", () => {
    mockedUseGames.mockReturnValue(
      makeUseGames({
        isLoading: true,
        data: undefined,
      }),
    );

    render(<GameGrid query={query} onSelect={vi.fn()} />);

    expect(screen.queryByTestId("game-card-1")).not.toBeInTheDocument();
    expect(screen.queryByTestId("game-card-2")).not.toBeInTheDocument();
  });

  it("renders games when loaded", () => {
    mockedUseGames.mockReturnValue(
      makeUseGames({
        data: { pages: [{ games }] } as UseGamesReturn["data"],
      }),
    );

    render(<GameGrid query={query} onSelect={vi.fn()} />);

    expect(screen.getByTestId("game-card-1")).toHaveTextContent("Game One");
    expect(screen.getByTestId("game-card-2")).toHaveTextContent("Game Two");
  });

  it("calls onSelect with correct game when a card is clicked", () => {
    mockedUseGames.mockReturnValue(
      makeUseGames({
        data: { pages: [{ games }] } as UseGamesReturn["data"],
      }),
    );

    const onSelect = vi.fn();
    render(<GameGrid query={query} onSelect={onSelect} />);

    fireEvent.click(screen.getByTestId("game-card-1").closest("button")!);

    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect).toHaveBeenCalledWith(games[0]);
  });

  it("shows LoadMoreButton only when hasNextPage is true", () => {
    mockedUseGames.mockReturnValue(
      makeUseGames({
        data: { pages: [{ games }] } as UseGamesReturn["data"],
        hasNextPage: true,
      }),
    );

    render(<GameGrid query={query} onSelect={vi.fn()} />);

    expect(
      screen.getByRole("button", { name: /load more/i }),
    ).toBeInTheDocument();
  });

  it("calls fetchNextPage when Load More is clicked", () => {
    const fetchNextPage = vi.fn<FetchNextPageFn>(
      () => resolvedFetchNextPageResult,
    );

    mockedUseGames.mockReturnValue(
      makeUseGames({
        data: { pages: [{ games }] } as UseGamesReturn["data"],
        hasNextPage: true,
        fetchNextPage,
      }),
    );

    render(<GameGrid query={query} onSelect={vi.fn()} />);

    fireEvent.click(screen.getByRole("button", { name: /load more/i }));
    expect(fetchNextPage).toHaveBeenCalledTimes(1);
  });
});
