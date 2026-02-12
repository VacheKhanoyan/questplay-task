'use client';

type Props = {
  onClick: () => void;
};

export function ClearFiltersButton({ onClick }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="h-11 rounded-lg border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 shadow-sm
                 hover:bg-slate-50 active:bg-slate-100"
    >
      Clear
    </button>
  );
}
