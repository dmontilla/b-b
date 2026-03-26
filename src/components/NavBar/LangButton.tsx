"use client";
import { Box, Menu } from "@mui/material";
import React from "react";
import LanguageSharp from "../icons/LanguageSharp";
import styles from "./NavBar.module.css";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LangButton = () => {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const pathname = usePathname();
  const pathWithoutLang = pathname.replace(/^\/(es|en|por)/, "");

  const closeMenu = () => {
    setAnchorEl(null);
  };
  const handleMenu = (event: React.MouseEvent<HTMLElement | SVGSVGElement>) => {
    setAnchorEl(event.currentTarget as HTMLElement);
  };

  const langs = [
    { code: "es", name: "ES" },
    { code: "en", name: "EN" },
    { code: "por", name: "POR" },
  ];

  return (
    <React.Fragment>
      <LanguageSharp
        className={styles.languageSharp}
        onClick={(e) => handleMenu(e)}
      />
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => {
          closeMenu();
        }}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: -10, horizontal: "right" }}
        sx={{ zIndex: 100000 }}
      >
        <Box className={styles.langMenu}>
          {langs?.map((lang) => (
            <Link
              key={lang?.code}
              href={`/${lang.code}/${pathWithoutLang}`}
              onClick={() => {
                // ✅ guardar idioma en sesión
                sessionStorage.setItem("lang", lang.code);
                closeMenu();
              }}
              className={styles.langMenuItem}
            >
              {lang?.name}
            </Link>
          ))}
        </Box>
      </Menu>
    </React.Fragment>
  );
};

export default LangButton;
