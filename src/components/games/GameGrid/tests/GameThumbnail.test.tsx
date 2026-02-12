import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import GameThumbnail from "../GameThumbnail";

vi.mock("next/image", () => ({
  default: (props: React.ImgHTMLAttributes<HTMLImageElement>) => {
    return <img {...props} />;
  },
}));

describe("GameThumbnail", () => {
  const url = "https://example.com/game.jpg";
  const altText = "Amazing Game";

  it("renders image with correct src and alt", () => {
    render(<GameThumbnail url={url} altText={altText} />);

    const img = screen.getByRole("img");

    expect(img).toHaveAttribute("src", url);
    expect(img).toHaveAttribute("alt", altText);
  });

  it("applies layout container styles", () => {
    const { container } = render(<GameThumbnail url={url} altText={altText} />);

    const wrapper = container.firstChild as HTMLElement;

    expect(wrapper).toHaveClass("relative");
    expect(wrapper).toHaveClass("h-48");
    expect(wrapper).toHaveClass("w-full");
    expect(wrapper).toHaveClass("overflow-hidden");
    expect(wrapper).toHaveClass("rounded-t-lg");
  });

  it("passes sizing attributes to image", () => {
    render(<GameThumbnail url={url} altText={altText} />);

    const img = screen.getByRole("img");

    expect(img).toHaveAttribute(
      "sizes",
      "(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 20vw",
    );
  });
});
