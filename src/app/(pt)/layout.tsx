import type { Metadata } from "next";
import { RootShell } from "@/components/RootShell";
import "../globals.css";

export const metadata: Metadata = {
  title: "Marcelo Keller Vieira — Portfólio",
};

export default function PtRootLayout({ children }: LayoutProps<"/">) {
  return <RootShell lang="pt">{children}</RootShell>;
}
