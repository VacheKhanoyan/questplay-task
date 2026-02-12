import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { MobileOnlyToggle } from "../MobileOnlyToggle"; // adjust path if needed

describe("MobileOnlyToggle", () => {
  it("renders checkbox and label text", () => {
    render(<MobileOnlyToggle checked={false} onCheckedChange={vi.fn()} />);

    const checkbox = screen.getByRole("checkbox", { name: /mobile only/i });
    expect(checkbox).toBeInTheDocument();
  });

  it("reflects checked prop", () => {
    render(<MobileOnlyToggle checked={true} onCheckedChange={vi.fn()} />);

    const checkbox = screen.getByRole("checkbox", { name: /mobile only/i });
    expect(checkbox).toBeChecked();
  });

  it("calls onCheckedChange with true when checked", () => {
    const onCheckedChange = vi.fn();

    render(
      <MobileOnlyToggle checked={false} onCheckedChange={onCheckedChange} />,
    );

    const checkbox = screen.getByRole("checkbox", { name: /mobile only/i });
    fireEvent.click(checkbox);

    expect(onCheckedChange).toHaveBeenCalledTimes(1);
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });

  it("calls onCheckedChange with false when unchecked", () => {
    const onCheckedChange = vi.fn();

    render(
      <MobileOnlyToggle checked={true} onCheckedChange={onCheckedChange} />,
    );

    const checkbox = screen.getByRole("checkbox", { name: /mobile only/i });
    fireEvent.click(checkbox);

    expect(onCheckedChange).toHaveBeenCalledWith(false);
  });
});
