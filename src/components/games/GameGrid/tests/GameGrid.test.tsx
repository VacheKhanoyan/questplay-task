import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import GameGrid from "../GameGrid";
import type { Game, GamesQuery } from "../../../../types/games";

vi.mock("../../../../hooks/games/useGames", () => ({
  useGames: vi.fn(),
}));

vi.mock("../GameCard", () => ({
  default: ({ game }: { game: Game }) => (
    <div data-testid={`game-card-${game.id}`}>{game.name}</div>
  ),
}));

import * as useGamesModule from "../../../../hooks/games/useGames";

const query: GamesQuery = {
  provider: "",
  mobileOnly: false,
  sort: "sortOrder",
  dir: "asc",
  search: "",
};

const games: Game[] = [
  { id: "1", name: "Game One" } as Game,
  { id: "2", name: "Game Two" } as Game,
];

describe("GameGrid", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("shows Spinner when loading", () => {
    (
      useGamesModule.useGames as unknown as ReturnType<typeof vi.fn>
    ).mockReturnValue({
      data: undefined,
      isLoading: true,
      fetchNextPage: vi.fn(),
      hasNextPage: false,
      isFetchingNextPage: false,
    });

    render(<GameGrid query={query} onSelect={vi.fn()} />);
    expect(screen.queryByTestId("game-card-1")).not.toBeInTheDocument();
  });

  it("renders games when loaded", () => {
    (
      useGamesModule.useGames as unknown as ReturnType<typeof vi.fn>
    ).mockReturnValue({
      data: { pages: [{ games }] },
      isLoading: false,
      fetchNextPage: vi.fn(),
      hasNextPage: false,
      isFetchingNextPage: false,
    });

    render(<GameGrid query={query} onSelect={vi.fn()} />);
    expect(screen.getByTestId("game-card-1")).toHaveTextContent("Game One");
    expect(screen.getByTestId("game-card-2")).toHaveTextContent("Game Two");
  });

  it("calls onSelect with correct game when a card is clicked", () => {
    (
      useGamesModule.useGames as unknown as ReturnType<typeof vi.fn>
    ).mockReturnValue({
      data: { pages: [{ games }] },
      isLoading: false,
      fetchNextPage: vi.fn(),
      hasNextPage: false,
      isFetchingNextPage: false,
    });

    const onSelect = vi.fn();
    render(<GameGrid query={query} onSelect={onSelect} />);

    fireEvent.click(screen.getByTestId("game-card-1"));
    expect(onSelect).toHaveBeenCalledWith(games[0]);
  });

  it("shows LoadMoreButton only when hasNextPage is true", () => {
    (
      useGamesModule.useGames as unknown as ReturnType<typeof vi.fn>
    ).mockReturnValue({
      data: { pages: [{ games }] },
      isLoading: false,
      fetchNextPage: vi.fn(),
      hasNextPage: true,
      isFetchingNextPage: false,
    });

    render(<GameGrid query={query} onSelect={vi.fn()} />);
    expect(
      screen.getByRole("button", { name: /load more/i }),
    ).toBeInTheDocument();
  });

  it("calls fetchNextPage when Load More is clicked", () => {
    const fetchNextPage = vi.fn();

    (
      useGamesModule.useGames as unknown as ReturnType<typeof vi.fn>
    ).mockReturnValue({
      data: { pages: [{ games }] },
      isLoading: false,
      fetchNextPage,
      hasNextPage: true,
      isFetchingNextPage: false,
    });

    render(<GameGrid query={query} onSelect={vi.fn()} />);
    fireEvent.click(screen.getByRole("button", { name: /load more/i }));
    expect(fetchNextPage).toHaveBeenCalledTimes(1);
  });
});
