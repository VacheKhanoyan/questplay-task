import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Badge } from "../Badge";

describe("Badge", () => {
  it("renders children text", () => {
    render(<Badge tone="indigo">Mobile</Badge>);
    expect(screen.getByText("Mobile")).toBeInTheDocument();
  });

  it("applies tone styles (basic check)", () => {
    render(<Badge tone="rose">Hot</Badge>);
    const el = screen.getByText("Hot");
    expect(el.className).toContain("bg-rose-100");
    expect(el.className).toContain("text-rose-700");
  });

  it("defaults to slate tone when not provided", () => {
    render(<Badge>Default</Badge>);
    const el = screen.getByText("Default");
    expect(el.className).toContain("bg-slate-100");
    expect(el.className).toContain("text-slate-700");
  });
});
