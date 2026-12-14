import type { Metadata } from "next";
import { RootShell } from "@/components/RootShell";
import "../../globals.css";

export const metadata: Metadata = {
  title: "Marcelo Keller Vieira — Portfolio",
};

export default function EnRootLayout({ children }: LayoutProps<"/en">) {
  return <RootShell lang="en">{children}</RootShell>;
}
