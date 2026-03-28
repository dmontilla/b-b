"use client";
import React, { useState, useRef, useEffect } from "react";
import { Globe } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LangButton = () => {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const pathWithoutLang = pathname.replace(/^\/(es|en|por)/, "");
  const ref = useRef<HTMLDivElement>(null);

  const langs = [
    { code: "es", name: "ES" },
    { code: "en", name: "EN" },
    { code: "por", name: "POR" },
  ];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1 text-on-surface-variant hover:text-primary-container transition-colors p-2 rounded-full hover:bg-surface-container-low"
        aria-label="Switch language"
      >
        <Globe size={18} />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-24 bg-white rounded-2xl shadow-float border border-outline-variant z-50 overflow-hidden">
          {langs.map((lang) => (
            <Link
              key={lang.code}
              href={`/${lang.code}${pathWithoutLang}`}
              onClick={() => {
                sessionStorage.setItem("lang", lang.code);
                setOpen(false);
              }}
              className="block px-4 py-2 text-sm font-medium text-on-surface hover:bg-surface-container-low hover:text-primary-container transition-colors"
            >
              {lang.name}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default LangButton;
