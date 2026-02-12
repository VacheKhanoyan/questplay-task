import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import type { Game } from "../../../../../../types/games";
import { ModalHeader } from "../ModalHeader";

function makeGame(overrides: Partial<Game> = {}): Game {
  return {
    name: "Mega Slot",
    provider: "NetEnt",
    primaryType: "SLOT",
    ...overrides,
  } as Game;
}

describe("ModalHeader", () => {
  it("renders title and meta", () => {
    const game = makeGame();
    render(<ModalHeader game={game} onClose={vi.fn()} />);

    expect(
      screen.getByRole("heading", { name: "Mega Slot" }),
    ).toBeInTheDocument();
    expect(screen.getByText("NetEnt")).toBeInTheDocument();
    expect(screen.getByText("SLOT")).toBeInTheDocument();
  });

  it("calls onClose when X button clicked", () => {
    const onClose = vi.fn();
    render(<ModalHeader game={makeGame()} onClose={onClose} />);

    fireEvent.click(screen.getByRole("button", { name: /close/i }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
