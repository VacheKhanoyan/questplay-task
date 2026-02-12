import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { ProviderSelect } from "../ProviderSelect";
import type { ProviderFilter } from "../../../../constants/games";

vi.mock("../../../../constants/games", () => ({
  PROVIDERS: [
    { label: "All", value: "" },
    { label: "NetEnt", value: "netent" },
    { label: "Play'n GO", value: "playngo" },
  ],
}));

describe("ProviderSelect", () => {
  it("renders a select (combobox)", () => {
    render(
      <ProviderSelect
        provider={"" as ProviderFilter}
        onProviderChange={vi.fn()}
      />,
    );

    expect(screen.getByRole("combobox")).toBeInTheDocument();
  });

  it("renders all provider options from PROVIDERS", () => {
    render(
      <ProviderSelect
        provider={"" as ProviderFilter}
        onProviderChange={vi.fn()}
      />,
    );

    expect(screen.getByRole("option", { name: "All" })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "NetEnt" })).toBeInTheDocument();
    expect(
      screen.getByRole("option", { name: "Play'n GO" }),
    ).toBeInTheDocument();
  });

  it("select shows current provider value", () => {
    render(
      <ProviderSelect
        provider={"netent" as ProviderFilter}
        onProviderChange={vi.fn()}
      />,
    );

    expect(screen.getByRole("combobox")).toHaveValue("netent");
  });

  it("calls onProviderChange with selected provider", () => {
    const onProviderChange = vi.fn();

    render(
      <ProviderSelect
        provider={"" as ProviderFilter}
        onProviderChange={onProviderChange}
      />,
    );

    fireEvent.change(screen.getByRole("combobox"), {
      target: { value: "playngo" },
    });

    expect(onProviderChange).toHaveBeenCalledTimes(1);
    expect(onProviderChange).toHaveBeenCalledWith("playngo");
  });
});
