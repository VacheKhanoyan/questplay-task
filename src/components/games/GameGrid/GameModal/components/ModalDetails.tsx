"use client";

import type { Game } from "../../../../../types/games";
import { SectionTitle } from "./SectionTitle";
import { Row } from "./Row";
import { Chip } from "./Chip";

type Props = { game: Game };

export function ModalDetails({ game }: Props) {
  return (
    <div className="min-w-0">
      <SectionTitle>Details</SectionTitle>

      <dl className="mt-3 space-y-3 text-sm">
        <Row label="Studio" value={game.gameStudio || "—"} />
        <Row label="Slug" value={game.slug || "—"} />
        <Row label="Launch Type" value={game.launchType || "—"} />
        <Row label="Variant" value={game.primaryVariantId || "—"} />
      </dl>

      <SectionTitle className="mt-6">Collections</SectionTitle>
      <div className="mt-3 flex flex-wrap gap-2">
        {game.collections?.length ? (
          game.collections.map((c) => <Chip key={c}>{c}</Chip>)
        ) : (
          <span className="text-sm text-slate-500">—</span>
        )}
      </div>

      <SectionTitle className="mt-6">Game Types</SectionTitle>
      <div className="mt-3 flex flex-wrap gap-2">
        {game.gameTypes?.length ? (
          game.gameTypes.map((t) => <Chip key={t}>{t}</Chip>)
        ) : (
          <span className="text-sm text-slate-500">—</span>
        )}
      </div>
    </div>
  );
}
