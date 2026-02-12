import { render, screen, fireEvent } from "@testing-library/react";
import { LoadMoreButton } from "../LoadMoreButton";
import { describe, it, expect, vi } from "vitest";

describe("LoadMoreButton", () => {
  it("calls onLoadMore when clicked", () => {
    const mockFn = vi.fn();

    render(<LoadMoreButton onLoadMore={mockFn} isLoading={false} />);

    fireEvent.click(screen.getByRole("button"));
    expect(mockFn).toHaveBeenCalledTimes(1);
  });

  it("is disabled when loading", () => {
    render(<LoadMoreButton onLoadMore={() => {}} isLoading />);

    expect(screen.getByRole("button")).toBeDisabled();
    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });
});
