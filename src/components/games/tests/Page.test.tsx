import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import React from "react";
import Page from "../HomePage";

vi.mock("../GameGrid/GameGridWrapper", () => ({
  __esModule: true,
  default: () => <div data-testid="game-grid-wrapper" />,
}));

describe("Page", () => {
  it("renders main landmark", () => {
    render(<Page />);
    expect(screen.getByRole("main")).toBeInTheDocument();
  });

  it("renders page title", () => {
    render(<Page />);
    expect(
      screen.getByRole("heading", { level: 1, name: /casino lobby/i }),
    ).toBeInTheDocument();
  });

  it("renders GameGridWrapper", () => {
    render(<Page />);
    expect(screen.getByTestId("game-grid-wrapper")).toBeInTheDocument();
  });

  it("applies layout spacing class", () => {
    render(<Page />);
    const main = screen.getByRole("main");
    expect(main).toHaveClass("p-6");
  });
});
