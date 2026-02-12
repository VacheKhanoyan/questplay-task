import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import GameModal from "../GameModal";
import type { Game } from "../../../../../types/games";

function makeGame(overrides: Partial<Game> = {}): Game {
  return {
    name: "Mega Slot",
    provider: "NetEnt",
    primaryType: "SLOT",
    content: {
      thumbnailSquare: {
        url: "https://cdn.example.com/sq.png",
        altText: "square",
      },
      thumbnailLandscape: null,
      thumbnail: null,
      thumbnailPortrait: null,
    },
    hasMobileVersion: false,
    shouldShowJackpot: false,
    isAvailableForFun: false,
    isNew: false,
    isHot: false,
    collections: ["Top"],
    gameTypes: ["SLOT"],
    ...overrides,
  } as Game;
}

describe("GameModal", () => {
  const originalAlert = window.alert;

  beforeEach(() => {
    window.alert = vi.fn();
  });

  afterEach(() => {
    window.alert = originalAlert;
  });

  it("renders nothing when game is null", () => {
    const { container } = render(<GameModal game={null} onClose={vi.fn()} />);
    expect(container.firstChild).toBeNull();
  });

  it("renders dialog with title when game exists", () => {
    render(<GameModal game={makeGame()} onClose={vi.fn()} />);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Mega Slot" }),
    ).toBeInTheDocument();
  });

  it("closes on Escape key", () => {
    const onClose = vi.fn();
    render(<GameModal game={makeGame()} onClose={onClose} />);

    fireEvent.keyDown(window, { key: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("closes on backdrop click", () => {
    const onClose = vi.fn();
    render(<GameModal game={makeGame()} onClose={onClose} />);

    fireEvent.click(screen.getByRole("dialog"));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("does NOT close when clicking inside the modal content", () => {
    const onClose = vi.fn();
    render(<GameModal game={makeGame()} onClose={onClose} />);

    // Click modal header text (inside modal)
    fireEvent.click(screen.getByRole("heading", { name: "Mega Slot" }));
    expect(onClose).not.toHaveBeenCalled();
  });

  it("close button closes", () => {
    const onClose = vi.fn();
    render(<GameModal game={makeGame()} onClose={onClose} />);

    const closeButtons = screen.getAllByRole("button", { name: /close/i });
    fireEvent.click(closeButtons[0]);

    expect(onClose).toHaveBeenCalled();
  });

  it("play demo button triggers alert", () => {
    render(<GameModal game={makeGame({ name: "Game X" })} onClose={vi.fn()} />);
    fireEvent.click(screen.getByRole("button", { name: /play \(demo\)/i }));
    expect(window.alert).toHaveBeenCalledWith("Play Game X (demo)");
  });
});
