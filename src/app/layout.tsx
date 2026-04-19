import type { ReactNode } from "react";

type Props = { children: ReactNode };

/** Root passes through; `<html>` lives in `[locale]/layout.tsx` (next-intl). */
export default function RootLayout({ children }: Props) {
  return children;
}
