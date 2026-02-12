import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import type { Game } from "../../../../../../types/games";
import { ModalFooter } from "../ModalFooter";

function makeGame(overrides: Partial<Game> = {}): Game {
  return { name: "Mega Slot", ...overrides } as Game;
}

describe("ModalFooter", () => {
  const originalAlert = window.alert;

  beforeEach(() => {
    window.alert = vi.fn();
  });

  afterEach(() => {
    window.alert = originalAlert;
  });

  it("calls onClose when Close clicked", () => {
    const onClose = vi.fn();
    render(<ModalFooter game={makeGame()} onClose={onClose} />);

    fireEvent.click(screen.getByRole("button", { name: /^close$/i }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("shows Play (demo) and calls alert with game name", () => {
    render(
      <ModalFooter game={makeGame({ name: "Game X" })} onClose={vi.fn()} />,
    );

    fireEvent.click(screen.getByRole("button", { name: /play \(demo\)/i }));
    expect(window.alert).toHaveBeenCalledTimes(1);
    expect(window.alert).toHaveBeenCalledWith("Play Game X (demo)");
  });
});
