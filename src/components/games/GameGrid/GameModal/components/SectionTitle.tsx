"use client";

type Props = {
  children: string;
  className?: string;
};

export function SectionTitle({ children, className = "" }: Props) {
  return (
    <h3
      className={`text-xs font-semibold uppercase tracking-wide text-slate-500 ${className}`}
    >
      {children}
    </h3>
  );
}
