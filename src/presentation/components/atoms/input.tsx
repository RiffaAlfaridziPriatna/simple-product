import { InputHTMLAttributes } from "react";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export function Input({ label, error, className = "", ...props }: Props) {
  const inputStateClassName = error
    ? "border-red-500 focus:border-red-500"
    : "border-slate-300 focus:border-slate-500";

  return (
    <label className="flex w-full flex-col gap-2 text-sm">
      <span className="font-medium text-slate-700">{label}</span>
      <input
        className={`w-full rounded-md border px-3 py-2 outline-none transition ${inputStateClassName} ${className}`}
        {...props}
      />
      {error && <span className="text-xs text-red-600">{error}</span>}
    </label>
  );
}
