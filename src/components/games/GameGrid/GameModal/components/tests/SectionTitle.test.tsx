import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { SectionTitle } from "../SectionTitle";

describe("SectionTitle", () => {
  it("renders heading text", () => {
    render(<SectionTitle>Details</SectionTitle>);
    expect(
      screen.getByRole("heading", { name: "Details" }),
    ).toBeInTheDocument();
  });

  it("applies optional className", () => {
    render(<SectionTitle className="mt-6">Collections</SectionTitle>);
    const el = screen.getByRole("heading", { name: "Collections" });
    expect(el.className).toContain("mt-6");
  });

  it("uses h3 tag", () => {
    render(<SectionTitle>Game Types</SectionTitle>);
    const el = screen.getByRole("heading", { name: "Game Types" });
    expect(el.tagName.toLowerCase()).toBe("h3");
  });
});
