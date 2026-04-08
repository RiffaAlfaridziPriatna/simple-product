import { ReactNode } from "react";

interface Props {
  title: string;
  children: ReactNode;
}

export function PageShell({ title, children }: Props) {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-8">
      <header className="flex items-center">
        <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
      </header>
      {children}
    </div>
  );
}
