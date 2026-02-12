import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import type { Game } from "../../../../../../types/games";
import { ModalDetails } from "../ModalDetails";

function makeGame(overrides: Partial<Game> = {}): Game {
  return {
    gameStudio: "NetEnt",
    slug: "mega-slot",
    launchType: "STANDARD",
    primaryVariantId: "v1",
    collections: ["Top", "Featured"],
    gameTypes: ["SLOT", "MEGAWAYS"],
    ...overrides,
  } as Game;
}

describe("ModalDetails", () => {
  it("renders the Details section with rows", () => {
    render(<ModalDetails game={makeGame()} />);

    expect(
      screen.getByRole("heading", { name: /details/i }),
    ).toBeInTheDocument();
    expect(screen.getByText("Studio")).toBeInTheDocument();
    expect(screen.getByText("NetEnt")).toBeInTheDocument();
    expect(screen.getByText("Slug")).toBeInTheDocument();
    expect(screen.getByText("mega-slot")).toBeInTheDocument();
  });

  it("renders collections chips", () => {
    render(<ModalDetails game={makeGame()} />);
    expect(
      screen.getByRole("heading", { name: /collections/i }),
    ).toBeInTheDocument();
    expect(screen.getByText("Top")).toBeInTheDocument();
    expect(screen.getByText("Featured")).toBeInTheDocument();
  });

  it("renders dash when collections empty", () => {
    render(<ModalDetails game={makeGame({ collections: [] })} />);
    expect(
      screen.getByRole("heading", { name: /collections/i }),
    ).toBeInTheDocument();
    // there may be multiple "—" on the page; check at least one exists
    expect(screen.getAllByText("—").length).toBeGreaterThan(0);
  });

  it("renders game types chips", () => {
    render(<ModalDetails game={makeGame()} />);
    expect(
      screen.getByRole("heading", { name: /game types/i }),
    ).toBeInTheDocument();
    expect(screen.getByText("SLOT")).toBeInTheDocument();
    expect(screen.getByText("MEGAWAYS")).toBeInTheDocument();
  });
});
