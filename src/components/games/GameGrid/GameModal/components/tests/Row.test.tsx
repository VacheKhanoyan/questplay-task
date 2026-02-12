import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Row } from "../Row";

describe("Row", () => {
  it("renders label and value", () => {
    render(<Row label="Studio" value="NetEnt" />);
    expect(screen.getByText("Studio")).toBeInTheDocument();
    expect(screen.getByText("NetEnt")).toBeInTheDocument();
  });

  it("uses dt/dd semantics", () => {
    render(<Row label="Slug" value="my-slug" />);
    const dt = screen.getByText("Slug");
    const dd = screen.getByText("my-slug");
    expect(dt.tagName.toLowerCase()).toBe("dt");
    expect(dd.tagName.toLowerCase()).toBe("dd");
  });
});
