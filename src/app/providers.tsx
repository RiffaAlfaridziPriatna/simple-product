"use client";

import { QueryProvider } from "@/lib/query/query-client";
import { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export function Providers({ children }: Props) {
  return <QueryProvider>{children}</QueryProvider>;
}
