import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import FiltersBar from "../FiltersBar"; 
import type { GamesQuery } from "../../../../types/games";

vi.mock("../ProviderSelect", () => ({
  ProviderSelect: ({
    provider,
    onProviderChange,
  }: {
    provider: string;
    onProviderChange: (v: string) => void;
  }) => (
    <button
      type="button"
      data-testid="provider-select"
      data-provider={provider}
      onClick={() => onProviderChange("netent")}
    >
      ProviderSelect
    </button>
  ),
}));

vi.mock("../MobileOnlyToggle", () => ({
  MobileOnlyToggle: ({
    checked,
    onCheckedChange,
  }: {
    checked: boolean;
    onCheckedChange: (v: boolean) => void;
  }) => (
    <button
      type="button"
      data-testid="mobile-toggle"
      data-checked={String(checked)}
      onClick={() => onCheckedChange(!checked)}
    >
      MobileOnlyToggle
    </button>
  ),
}));

vi.mock("../SortSelect", () => ({
  SortSelect: ({
    sort,
    dir,
    onChange,
  }: {
    sort: string;
    dir: string;
    onChange: (sort: string, dir: string) => void;
  }) => (
    <button
      type="button"
      data-testid="sort-select"
      data-sort={`${sort}:${dir}`}
      onClick={() => onChange("name", "desc")}
    >
      SortSelect
    </button>
  ),
}));

vi.mock("../ClearFiltersButton", () => ({
  ClearFiltersButton: ({ onClick }: { onClick: () => void }) => (
    <button type="button" data-testid="clear-button" onClick={onClick}>
      Clear
    </button>
  ),
}));

describe("FiltersBar", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  const baseQuery: GamesQuery = {
    provider: "playngo",
    mobileOnly: true,
    sort: "name",
    dir: "asc",
  } as GamesQuery;

  it("calls onChange with patched provider when ProviderSelect changes", () => {
    const onChange = vi.fn();
    render(<FiltersBar query={baseQuery} onChange={onChange} />);

    fireEvent.click(screen.getByTestId("provider-select"));

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith({
      ...baseQuery,
      provider: "netent",
    });
  });

  it("calls onChange with patched mobileOnly when MobileOnlyToggle changes", () => {
    const onChange = vi.fn();
    render(<FiltersBar query={baseQuery} onChange={onChange} />);

    fireEvent.click(screen.getByTestId("mobile-toggle"));

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith({
      ...baseQuery,
      mobileOnly: false,
    });
  });

  it("calls onChange with patched sort+dir when SortSelect changes", () => {
    const onChange = vi.fn();
    render(<FiltersBar query={baseQuery} onChange={onChange} />);

    fireEvent.click(screen.getByTestId("sort-select"));

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith({
      ...baseQuery,
      sort: "name",
      dir: "desc",
    });
  });

  it("clears filters to defaults when ClearFiltersButton clicked", () => {
    const onChange = vi.fn();
    render(<FiltersBar query={baseQuery} onChange={onChange} />);

    fireEvent.click(screen.getByTestId("clear-button"));

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith({
      ...baseQuery,
      provider: "",
      mobileOnly: false,
      sort: "sortOrder",
      dir: "asc",
    });
  });

  it("patch keeps other fields untouched", () => {
    const onChange = vi.fn();

    const query: GamesQuery = {
      provider: "",
      mobileOnly: false,
      sort: "sortOrder",
      dir: "asc",
    } as GamesQuery;

    render(<FiltersBar query={query} onChange={onChange} />);

    fireEvent.click(screen.getByTestId("sort-select"));

    expect(onChange).toHaveBeenCalledWith({
      provider: "",
      mobileOnly: false,
      sort: "name",
      dir: "desc",
    });
  });
});
