import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";

import type { Game } from "../../../../../../types/games";
import type { PickedImage } from "../../gameModal.utils";
import { ModalImageBlock } from "../ModalImageBlock";

vi.mock("next/image", () => ({
  default: (props: {
    src: string;
    alt: string;
    className?: string;
    sizes?: string;
  }) => {
    return <img {...props} />;
  },
}));

function makeGame(overrides: Partial<Game> = {}): Game {
  const base = {
    name: "Test Game",
    hasMobileVersion: false,
    shouldShowJackpot: false,
    isAvailableForFun: false,
    isNew: false,
    isHot: false,
  } satisfies Partial<Game>;

  return { ...base, ...overrides } as Game;
}

function makeImg(overrides: Partial<PickedImage> = {}): PickedImage {
  const base = {
    url: "https://cdn.example.com/game.png",
    altText: "Game image",
  } satisfies Partial<PickedImage>;

  return { ...base, ...overrides } as PickedImage;
}

describe("ModalImageBlock", () => {
  it("renders Next Image when img.url is non-empty", () => {
    const game = makeGame({ name: "Mega Slot" });
    const img = makeImg({
      url: "https://cdn.example.com/mega.png",
      altText: "Mega thumb",
    });

    render(<ModalImageBlock game={game} img={img} jackpotText={null} />);

    const image = screen.getByRole("img", { name: "Mega thumb" });
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src", "https://cdn.example.com/mega.png");

    expect(screen.queryByText(/no image available/i)).not.toBeInTheDocument();
  });

  it("renders fallback when img is null", () => {
    const game = makeGame({ name: "No Image Game" });

    render(<ModalImageBlock game={game} img={null} jackpotText={null} />);

    expect(screen.getByText(/no image available/i)).toBeInTheDocument();
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("renders fallback when img.url is empty string", () => {
    const game = makeGame({ name: "Empty URL Game" });
    const img = makeImg({ url: "" });

    render(<ModalImageBlock game={game} img={img} jackpotText={null} />);

    expect(screen.getByText(/no image available/i)).toBeInTheDocument();
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("renders fallback when img.url is whitespace", () => {
    const game = makeGame({ name: "Whitespace URL Game" });
    const img = makeImg({ url: "   " });

    render(<ModalImageBlock game={game} img={img} jackpotText={null} />);

    expect(screen.getByText(/no image available/i)).toBeInTheDocument();
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("renders badges based on game flags", () => {
    const game = makeGame({
      hasMobileVersion: true,
      shouldShowJackpot: true,
      isAvailableForFun: true,
      isNew: true,
      isHot: true,
    });

    render(<ModalImageBlock game={game} img={null} jackpotText={null} />);

    expect(screen.getByText("Mobile")).toBeInTheDocument();
    expect(screen.getByText("Jackpot")).toBeInTheDocument();
    expect(screen.getByText("Fun")).toBeInTheDocument();
    expect(screen.getByText("New")).toBeInTheDocument();
    expect(screen.getByText("Hot")).toBeInTheDocument();
  });

  it("renders jackpot block only when jackpotText is provided", () => {
    const game = makeGame({ shouldShowJackpot: true });

    render(<ModalImageBlock game={game} img={null} jackpotText={"$123.45"} />);

    expect(screen.getByText(/jackpot value/i)).toBeInTheDocument();
    expect(screen.getByText("$123.45")).toBeInTheDocument();
  });

  it("does not render jackpot block when jackpotText is null", () => {
    const game = makeGame({ shouldShowJackpot: true });

    render(<ModalImageBlock game={game} img={null} jackpotText={null} />);

    expect(screen.queryByText(/jackpot value/i)).not.toBeInTheDocument();
  });
});
