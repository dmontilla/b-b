import { createContext, useContext, ReactNode } from "react";

const LangContext = createContext<"es" | "en" | "por">("es");

interface LangProviderProps {
  lang: "es" | "en" | "por";
  children: ReactNode;
}

export const LangProvider = ({ lang, children }: LangProviderProps) => {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
};

export const useLang = (): "es" | "en" | "por" => useContext(LangContext);
