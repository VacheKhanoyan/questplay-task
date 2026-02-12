import type { ComponentProps } from "react";
import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import Header from "../Header";

type LinkProps = ComponentProps<"a"> & {
  href: string;
};
vi.mock("next/link", () => ({
  default: ({ href, children, ...props }: LinkProps) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

describe("Header", () => {
  it("renders the header", () => {
    render(<Header />);
    expect(screen.getByRole("banner")).toBeInTheDocument();
  });

  it("renders navigation", () => {
    render(<Header />);
    expect(screen.getByRole("navigation")).toBeInTheDocument();
  });

  it("renders the Questplay Lobby link", () => {
    render(<Header />);
    expect(screen.getByText("Questplay Lobby")).toBeInTheDocument();
  });

  it("link points to home page", () => {
    render(<Header />);
    const link = screen.getByRole("link", { name: /questplay lobby/i });
    expect(link).toHaveAttribute("href", "/");
  });
});
