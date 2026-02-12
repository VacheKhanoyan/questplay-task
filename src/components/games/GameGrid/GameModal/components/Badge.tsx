"use client";

type Tone = "slate" | "indigo" | "amber" | "emerald" | "blue" | "rose";

type Props = {
  children: string;
  tone?: Tone;
};

const STYLES: Record<Tone, string> = {
  slate: "bg-slate-100 text-slate-700",
  indigo: "bg-indigo-100 text-indigo-700",
  amber: "bg-amber-100 text-amber-800",
  emerald: "bg-emerald-100 text-emerald-700",
  blue: "bg-blue-100 text-blue-700",
  rose: "bg-rose-100 text-rose-700",
};

export function Badge({ children, tone = "slate" }: Props) {
  return (
    <span
      className={`px-2.5 py-1 rounded-full text-xs font-semibold ${STYLES[tone]}`}
    >
      {children}
    </span>
  );
}
