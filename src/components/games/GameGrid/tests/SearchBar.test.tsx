import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import SearchBar from "../SearchBar";

describe("SearchBar", () => {
  it("renders input with placeholder", () => {
    render(<SearchBar value="" onChange={() => {}} />);

    const input = screen.getByPlaceholderText(/search games/i);
    expect(input).toBeInTheDocument();
  });

  it("displays provided value", () => {
    render(<SearchBar value="slot" onChange={() => {}} />);

    const input = screen.getByDisplayValue("slot");
    expect(input).toBeInTheDocument();
  });

  it("calls onChange when user types", () => {
    const handleChange = vi.fn();

    render(<SearchBar value="" onChange={handleChange} />);

    const input = screen.getByPlaceholderText(/search games/i);

    fireEvent.change(input, { target: { value: "mega" } });

    expect(handleChange).toHaveBeenCalledTimes(1);
    expect(handleChange).toHaveBeenCalledWith("mega");
  });

  it("is a controlled component (value does not change without prop update)", () => {
    const handleChange = vi.fn();

    render(<SearchBar value="" onChange={handleChange} />);

    const input = screen.getByPlaceholderText(
      /search games/i,
    ) as HTMLInputElement;

    fireEvent.change(input, { target: { value: "test" } });

    expect(input.value).toBe("");
  });

  it("applies styling classes", () => {
    render(<SearchBar value="" onChange={() => {}} />);

    const input = screen.getByPlaceholderText(/search games/i);

    expect(input).toHaveClass("rounded-lg");
    expect(input).toHaveClass("border-slate-300");
    expect(input).toHaveClass("focus:ring-indigo-500");
  });
});
