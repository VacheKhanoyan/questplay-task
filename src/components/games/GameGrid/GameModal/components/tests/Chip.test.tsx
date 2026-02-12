import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Chip } from "../Chip";

describe("Chip", () => {
  it("renders children", () => {
    render(<Chip>Slots</Chip>);
    expect(screen.getByText("Slots")).toBeInTheDocument();
  });

  it("has pill-like styling classes (basic check)", () => {
    render(<Chip>Test</Chip>);
    const el = screen.getByText("Test");
    expect(el.className).toContain("rounded-full");
    expect(el.className).toContain("text-xs");
  });
});
