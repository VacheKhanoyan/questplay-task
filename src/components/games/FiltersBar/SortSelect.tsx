'use client';

import type { SortDir, SortBy } from '../../../types/games';

const OPTIONS: Array<{ label: string; sort: SortBy; dir: SortDir }> = [
  { label: 'Default', sort: 'sortOrder', dir: 'asc' },
  { label: 'Name (A → Z)', sort: 'name', dir: 'asc' },
  { label: 'Name (Z → A)', sort: 'name', dir: 'desc' },
];

type Props = {
  sort: SortBy;
  dir: SortDir;
  onChange: (sort: SortBy, dir: SortDir) => void;
};

export function SortSelect({ sort, dir, onChange }: Props) {
  const value = `${sort}:${dir}`;

  return (
    <select
      value={value}
      onChange={(e) => {
        const next = OPTIONS.find(
          (o) => `${o.sort}:${o.dir}` === e.target.value,
        );
        if (next) onChange(next.sort, next.dir);
      }}
      className="h-11 w-48 rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-900 shadow-sm
                 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
    >
      {OPTIONS.map((o) => (
        <option key={`${o.sort}:${o.dir}`} value={`${o.sort}:${o.dir}`}>
          {o.label}
        </option>
      ))}
    </select>
  );
}
