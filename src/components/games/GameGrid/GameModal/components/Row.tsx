"use client";

type Props = {
  label: string;
  value: string;
};

export function Row({ label, value }: Props) {
  return (
    <div className="flex items-center justify-between gap-4">
      <dt className="text-slate-500">{label}</dt>
      <dd className="font-medium text-slate-900 truncate">{value}</dd>
    </div>
  );
}
