"use client";

type Props = {
  checked: boolean;
  onCheckedChange: (next: boolean) => void;
};

export function MobileOnlyToggle({ checked, onCheckedChange }: Props) {
  return (
    <label className="h-11 inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-900 shadow-sm">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onCheckedChange(e.target.checked)}
        className="h-4 w-4 accent-indigo-600"
      />
      Mobile only
    </label>
  );
}
