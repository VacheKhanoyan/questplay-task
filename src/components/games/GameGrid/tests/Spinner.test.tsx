import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Spinner } from "../Spinner";

describe("Spinner", () => {
  it("renders container and spinner element", () => {
    const { container } = render(<Spinner />);

    expect(container.firstChild).toBeTruthy();

    const divs = container.querySelectorAll("div");
    expect(divs.length).toBe(2);

    expect(divs[1].className).toContain("animate-spin");
  });
});
