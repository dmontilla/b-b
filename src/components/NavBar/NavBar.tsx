"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ChevronDown } from "lucide-react";
import { useLang } from "@/contexts/LangContext";
import navbar from "@/lang/navbar.json";
import LangButton from "./LangButton";
import React from "react";

const NavBar = () => {
  const lang = useLang();
  const menuItems = navbar[lang]?.menu;

  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedCard, setExpandedCard] = useState("");
  const [desktopHover, setDesktopHover] = useState("");
  const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const toggleExpand = (label: string) =>
    setExpandedCard((prev) => (prev === label ? "" : label));

  const handleDesktopEnter = (label: string) => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    setDesktopHover(label);
  };

  const handleDesktopLeave = () => {
    hoverTimerRef.current = setTimeout(() => setDesktopHover(""), 200);
  };

  useEffect(() => {
    return () => {
      if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    };
  }, []);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-xl shadow-sm">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href={`/${lang}`} aria-label="Ir al inicio">
          <div className="relative w-36 h-12 flex-shrink-0">
            <Image
              src="/LOGO_30_ANIV.webp"
              alt="B&B Global 30 Años"
              fill
              priority
              className="object-contain object-left"
            />
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {menuItems?.map((item, idx) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => item.submenu && handleDesktopEnter(item.label)}
              onMouseLeave={() => item.submenu && handleDesktopLeave()}
            >
              {item.link !== "" ? (
                <Link
                  href={item.link}
                  className={
                    item.link.includes("contactmail")
                      ? "rounded-full bg-primary-container text-white px-5 py-2.5 text-sm font-semibold hover:bg-primary transition-colors"
                      : "flex items-center gap-1 text-sm font-medium text-on-surface-variant hover:text-primary-container transition-colors"
                  }
                >
                  {item.label}
                  {item.submenu && <ChevronDown size={14} className={`transition-transform ${desktopHover === item.label ? "rotate-180" : ""}`} />}
                </Link>
              ) : (
                <button
                  className="flex items-center gap-1 text-sm font-medium text-on-surface-variant hover:text-primary-container transition-colors"
                  onClick={() => handleDesktopEnter(desktopHover === item.label ? "" : item.label)}
                >
                  {item.label}
                  {item.submenu && <ChevronDown size={14} className={`transition-transform ${desktopHover === item.label ? "rotate-180" : ""}`} />}
                </button>
              )}

              {/* Desktop Dropdown */}
              {item.submenu && desktopHover === item.label && (
                <div
                  className="absolute left-0 top-full mt-3 w-64 bg-white rounded-2xl shadow-float border border-outline-variant z-50 overflow-hidden py-2"
                  onMouseEnter={() => handleDesktopEnter(item.label)}
                  onMouseLeave={handleDesktopLeave}
                >
                  {item.submenu.map((sub) => (
                    <Link
                      key={sub.label}
                      href={sub.link}
                      className="block px-4 py-2.5 text-sm font-medium text-on-surface hover:bg-surface-container-low hover:text-primary-container transition-colors emerald-trace"
                      {...(idx === menuItems.length - 1
                        ? { target: "_blank", rel: "noopener noreferrer nofollow" }
                        : {})}
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <LangButton />
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden p-2 rounded-full hover:bg-surface-container-low transition-colors text-on-surface"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu Panel */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-outline-variant shadow-float">
          <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-1">
            {menuItems?.map((item) => (
              <React.Fragment key={item.label}>
                <div className="flex items-center justify-between">
                  {item.link !== "" ? (
                    <Link
                      href={item.link}
                      onClick={() => setMobileOpen(false)}
                      className={
                        item.link.includes("contactmail")
                          ? "rounded-full bg-primary-container text-white px-5 py-2 text-sm font-semibold"
                          : "text-base font-semibold text-on-surface py-2 hover:text-primary-container transition-colors"
                      }
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <button
                      className="text-base font-semibold text-on-surface py-2 hover:text-primary-container transition-colors"
                      onClick={() => toggleExpand(item.label)}
                    >
                      {item.label}
                    </button>
                  )}
                  {item.submenu && (
                    <button
                      onClick={() => toggleExpand(item.label)}
                      className="p-2 rounded-full hover:bg-surface-container-low transition-colors"
                    >
                      <ChevronDown
                        size={16}
                        className={`transition-transform text-on-surface-variant ${expandedCard === item.label ? "rotate-180" : ""}`}
                      />
                    </button>
                  )}
                </div>

                {item.submenu && expandedCard === item.label && (
                  <div className="ml-4 flex flex-col gap-1 border-l-2 border-secondary-fixed pl-4 mb-2">
                    {item.submenu.map((sub) => (
                      <Link
                        key={sub.label}
                        href={sub.link}
                        onClick={() => setMobileOpen(false)}
                        className="text-sm font-medium text-on-surface-variant hover:text-primary-container py-1.5 transition-colors"
                        target="_blank"
                        rel="noopener noreferrer nofollow"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </React.Fragment>
            ))}
            <div className="pt-2 border-t border-outline-variant mt-2">
              <LangButton />
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default NavBar;
