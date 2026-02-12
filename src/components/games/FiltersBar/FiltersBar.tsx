"use client";

import type { GamesQuery } from "../../../types/games";
import { ProviderSelect } from "./ProviderSelect";
import { MobileOnlyToggle } from "./MobileOnlyToggle";
import { SortSelect } from "./SortSelect";
import { ClearFiltersButton } from "./ClearFiltersButton";
import { ProviderFilter } from "@/constants/games";

type Props = {
  query: GamesQuery;
  onChange: (next: GamesQuery) => void;
};

export default function FiltersBar({ query, onChange }: Props) {
  const patch = (partial: Partial<GamesQuery>) =>
    onChange({ ...query, ...partial });

  return (
    <div className="mt-3 flex flex-wrap items-center gap-3">
      <ProviderSelect
        provider={query.provider as ProviderFilter}
        onProviderChange={(provider) => patch({ provider })}
      />

      <MobileOnlyToggle
        checked={query.mobileOnly}
        onCheckedChange={(mobileOnly) => patch({ mobileOnly })}
      />

      <SortSelect
        sort={query.sort}
        dir={query.dir}
        onChange={(sort, dir) => patch({ sort, dir })}
      />

      <ClearFiltersButton
        onClick={() =>
          patch({
            provider: "",
            mobileOnly: false,
            sort: "sortOrder",
            dir: "asc",
          })
        }
      />
    </div>
  );
}
