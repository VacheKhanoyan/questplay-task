import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { SortSelect } from "../SortSelect";
import type { SortBy, SortDir } from "../../../../types/games";

describe("SortSelect", () => {
  it("renders with current sort+dir selected", () => {
    render(
      <SortSelect
        sort={"name" as SortBy}
        dir={"asc" as SortDir}
        onChange={vi.fn()}
      />,
    );

    const select = screen.getByRole("combobox");
    expect(select).toBeInTheDocument();
    expect(select).toHaveValue("name:asc");
  });

  it("calls onChange with correct values when user selects a different option", () => {
    const onChange = vi.fn();

    render(
      <SortSelect
        sort={"sortOrder" as SortBy}
        dir={"asc" as SortDir}
        onChange={onChange}
      />,
    );

    const select = screen.getByRole("combobox");
    fireEvent.change(select, { target: { value: "name:desc" } });

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith("name", "desc");
  });

  it("does not call onChange when value is not in OPTIONS", () => {
    const onChange = vi.fn();

    render(
      <SortSelect
        sort={"sortOrder" as SortBy}
        dir={"asc" as SortDir}
        onChange={onChange}
      />,
    );

    const select = screen.getByRole("combobox");
    fireEvent.change(select, { target: { value: "unknown:asc" } });

    expect(onChange).not.toHaveBeenCalled();
  });

  it("renders all options", () => {
    render(
      <SortSelect
        sort={"sortOrder" as SortBy}
        dir={"asc" as SortDir}
        onChange={vi.fn()}
      />,
    );

    expect(screen.getByRole("option", { name: "Default" })).toBeInTheDocument();
    expect(
      screen.getByRole("option", { name: "Name (A → Z)" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("option", { name: "Name (Z → A)" }),
    ).toBeInTheDocument();
  });
});
