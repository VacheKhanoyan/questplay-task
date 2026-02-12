import React from "react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";

import type { Game, GamesQuery } from "../../../../types/games";
import GameGridWrapper from "../GameGridWrapper";

vi.mock("use-debounce", () => ({
  useDebounce: (value: string, _delay: number) => [value],
}));

type GameGridProps = {
  query: GamesQuery;
  onSelect: (game: Game) => void;
};

type SearchBarProps = {
  value: string;
  onChange: (next: string) => void;
};

type FiltersBarProps = {
  query: GamesQuery;
  onChange: (next: GamesQuery) => void;
};

type GameModalProps = {
  game: Game | null;
  onClose: () => void;
};

const fakeGame: Game = {
  id: "g-1",
  name: "Fake Game",
  provider: "NetEnt",
} as Game;

let lastGameGridProps: GameGridProps | null = null;
let lastFiltersBarProps: FiltersBarProps | null = null;

vi.mock("../GameGrid", () => ({
  default: (props: GameGridProps) => {
    lastGameGridProps = props;

    return (
      <div>
        <div data-testid="game-grid-props">{JSON.stringify(props.query)}</div>

        <button type="button" onClick={() => props.onSelect(fakeGame)}>
          Select fake game
        </button>
      </div>
    );
  },
}));

vi.mock("../SearchBar", () => ({
  default: (props: SearchBarProps) => (
    <label>
      Search
      <input
        aria-label="Search"
        value={props.value}
        onChange={(e) => props.onChange(e.target.value)}
      />
    </label>
  ),
}));

vi.mock("../../FiltersBar/FiltersBar", () => ({
  default: (props: FiltersBarProps) => {
    lastFiltersBarProps = props;

    return (
      <div>
        <div data-testid="filters-query">{JSON.stringify(props.query)}</div>

        <button
          type="button"
          onClick={() =>
            props.onChange({
              ...props.query,
              provider: "netent",
            })
          }
        >
          Set provider to netent
        </button>
      </div>
    );
  },
}));

vi.mock("../GameModal/GameModal", () => ({
  default: (props: GameModalProps) => (
    <div>
      {props.game ? (
        <div>
          <div data-testid="modal-open">Modal open</div>
          <div data-testid="modal-game-name">{props.game.name}</div>
          <button type="button" onClick={props.onClose}>
            Close modal
          </button>
        </div>
      ) : (
        <div data-testid="modal-closed">Modal closed</div>
      )}
    </div>
  ),
}));

describe("GameGridWrapper", () => {
  beforeEach(() => {
    lastGameGridProps = null;
    lastFiltersBarProps = null;
    vi.clearAllMocks();
  });

  it("renders SearchBar, FiltersBar, GameGrid, and GameModal (closed by default)", () => {
    render(<GameGridWrapper />);

    expect(screen.getByLabelText("Search")).toBeInTheDocument();
    expect(screen.getByTestId("filters-query")).toBeInTheDocument();
    expect(screen.getByTestId("game-grid-props")).toBeInTheDocument();
    expect(screen.getByTestId("modal-closed")).toBeInTheDocument();
  });

  it("passes debounced search into GameGrid query.search (debounce mocked as immediate)", () => {
    render(<GameGridWrapper />);

    fireEvent.change(screen.getByLabelText("Search"), {
      target: { value: "book" },
    });

    expect(lastGameGridProps).not.toBeNull();
    expect(lastGameGridProps!.query.search).toBe("book");
  });

  it("updates filters via FiltersBar and passes merged query to GameGrid", () => {
    render(<GameGridWrapper />);

    fireEvent.click(
      screen.getByRole("button", { name: /set provider to netent/i }),
    );

    expect(lastFiltersBarProps).not.toBeNull();
    expect(lastFiltersBarProps!.query.provider).toBe("netent");

    expect(lastGameGridProps).not.toBeNull();
    expect(lastGameGridProps!.query.provider).toBe("netent");
  });

  it("opens modal when GameGrid selects a game and closes it on close", () => {
    render(<GameGridWrapper />);

    fireEvent.click(screen.getByRole("button", { name: /select fake game/i }));

    expect(screen.getByTestId("modal-open")).toBeInTheDocument();
    expect(screen.getByTestId("modal-game-name")).toHaveTextContent(
      "Fake Game",
    );

    fireEvent.click(screen.getByRole("button", { name: /close modal/i }));

    expect(screen.getByTestId("modal-closed")).toBeInTheDocument();
  });
});
