"use client";
import {
  IconButton,
  Typography,
  Box,
  useMediaQuery,
  Menu,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import CloseIcon from "@mui/icons-material/Close";
import { useTheme } from "@mui/material/styles";
import styles from "./NavBar.module.css";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import LangButton from "./LangButton";
import navbar from "@/lang/navbar.json";
import { useLang } from "@/contexts/LangContext";
import React, { useState } from "react";
import Image from "next/image";

const NavBar = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const lang = useLang();
  const menuItems = navbar[lang]?.menu;

  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [mobileAnchorEl, setMobileAnchorEl] = useState<null | HTMLElement>(null);
  const [expandedCard, setExpandedCard] = useState("");

  const toggleExpand = (label: string) => setExpandedCard(label);
  const toggleMobileMenu = () => setMobileOpen(!mobileOpen);
  const handleMenu = (event: React.MouseEvent<HTMLElement>) => setAnchorEl(event.currentTarget);
  const handleMobileMenu = (event: React.MouseEvent<HTMLElement>) => setMobileAnchorEl(event.currentTarget);
  const closeMenu = () => setAnchorEl(null);
  const closeMobileMenu = () => setMobileAnchorEl(null);

  return (
    <Box className={styles.navbar}>
      <Box className={styles.container}>
        <Link href={`/${lang}`} aria-label="Ir al inicio">
          <div className={styles.logoWrap}>
            <Image
              src="/LOGO_30_ANIV.webp"
              alt="B&B Global 30 Años"
              fill
              priority
              className={styles.logoImg}
            />
          </div>
        </Link>

        {isMobile ? (
          <>
            <IconButton
              edge="end"
              onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                toggleMobileMenu();
                handleMobileMenu(e);
              }}
            >
              {mobileOpen ? <CloseIcon /> : <MenuIcon />}
            </IconButton>
            <Menu
              anchorEl={mobileAnchorEl}
              open={Boolean(mobileAnchorEl)}
              onClose={() => {
                closeMobileMenu();
                toggleMobileMenu();
              }}
            >
              <Box className={styles.mobileMenu}>
                {menuItems?.map((item, idx) => (
                  <React.Fragment key={item.label}>
                    <Box className={styles.optionContainer}>
                      {item?.submenu && (
                        <Box
                          onClick={() =>
                            toggleExpand(expandedCard === item.label ? "" : item.label)
                          }
                        >
                          <motion.div
                            animate={{ rotate: expandedCard === item.label ? 180 : 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            <ExpandMoreIcon width={14} height={7} />
                          </motion.div>
                        </Box>
                      )}
                      {item.link !== "" ? (
                        <Link
                          href={`${item.link}`}
                          onClick={() => {
                            closeMobileMenu();
                            toggleMobileMenu();
                          }}
                          className={
                            item.link.includes("contactmail")
                              ? styles.ctaButton
                              : styles.menuItem
                          }
                        >
                          {item.label}
                        </Link>
                      ) : (
                        <Typography
                          className={styles.menuItem}
                          onClick={(e: React.MouseEvent<HTMLDivElement>) => {
                            handleMenu(e);
                            toggleExpand(expandedCard === item.label ? "" : item.label);
                          }}
                        >
                          {item.label}
                        </Typography>
                      )}
                    </Box>

                    <AnimatePresence initial={false}>
                      {expandedCard === item.label && (
                        <motion.div
                          key="content"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          style={{ overflow: "hidden", width: "100%" }}
                        >
                          <Box className={styles.mobileSubMenu}>
                            {item?.submenu?.map((sub) => (
                              <Link
                                href={`${sub.link}`}
                                onClick={() => {
                                  closeMobileMenu();
                                  toggleMobileMenu();
                                }}
                                key={sub.label}
                                className={styles.subMenuItem}
                                target="_blank"
                                rel="noopener noreferrer nofollow"
                              >
                                {sub.label}
                              </Link>
                            ))}
                          </Box>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </React.Fragment>
                ))}
              </Box>
            </Menu>
          </>
        ) : (
          <Box className={styles.desktopMenu}>
            {menuItems?.map((item, idx) => (
              <React.Fragment key={item.label}>
                <Box>
                  {item?.submenu ? (
                    <Link
                      href={item.link}
                      className={styles.menuItem}
                      onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) => {
                        toggleExpand(expandedCard === item.label ? "" : item.label);
                        handleMenu(e);
                      }}
                      style={{ cursor: "pointer", zIndex: 99999, position: "relative" }}
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <Link
                      href={`${item?.link}`}
                      className={
                        item.link?.includes("contactmail")
                          ? styles.ctaButton
                          : styles.menuItem
                      }
                      style={{ cursor: "pointer", zIndex: 99999, position: "relative" }}
                    >
                      {item.label}
                    </Link>
                  )}
                </Box>

                {item?.submenu && expandedCard === item.label && (
                  <Menu
                    anchorEl={anchorEl}
                    open={Boolean(anchorEl)}
                    onClose={() => {
                      closeMenu();
                      setTimeout(() => setExpandedCard(""), 500);
                    }}
                    anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
                    transformOrigin={{ vertical: -20, horizontal: "left" }}
                  >
                    <Box className={styles.desktopSubMenu}>
                      {item?.submenu?.map((sub) => (
                        <Link
                          href={`${sub.link}`}
                          onClick={() => {
                            closeMenu();
                            setExpandedCard("");
                          }}
                          key={sub.label}
                          className={styles.subMenuItem}
                          {...(idx === menuItems.length - 1
                            ? { target: "_blank", rel: "noopener noreferrer nofollow" }
                            : {})}
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </Box>
                  </Menu>
                )}
              </React.Fragment>
            ))}
            <LangButton />
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default NavBar;
