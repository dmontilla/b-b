"use client";
import { usePathname } from "next/navigation";
import { LangProvider } from "@/contexts/LangContext";

export default function LangWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const lang = pathname.split("/")[1] as "es" | "en" | "por";

  return <LangProvider lang={lang}>{children}</LangProvider>;
}
