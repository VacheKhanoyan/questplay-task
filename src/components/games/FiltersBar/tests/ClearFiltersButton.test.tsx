import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { ClearFiltersButton } from "../ClearFiltersButton";

describe("ClearFiltersButton", () => {
  it("renders button with text", () => {
    render(<ClearFiltersButton onClick={vi.fn()} />);

    const button = screen.getByRole("button", { name: /clear/i });
    expect(button).toBeInTheDocument();
  });

  it("has type='button'", () => {
    render(<ClearFiltersButton onClick={vi.fn()} />);

    const button = screen.getByRole("button", { name: /clear/i });
    expect(button).toHaveAttribute("type", "button");
  });

  it("calls onClick when clicked", () => {
    const onClick = vi.fn();

    render(<ClearFiltersButton onClick={onClick} />);

    const button = screen.getByRole("button", { name: /clear/i });
    fireEvent.click(button);

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("does not call onClick if not clicked", () => {
    const onClick = vi.fn();

    render(<ClearFiltersButton onClick={onClick} />);

    expect(onClick).not.toHaveBeenCalled();
  });
});
