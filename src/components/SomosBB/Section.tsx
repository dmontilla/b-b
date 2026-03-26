"use client";
import { Container } from "@mui/material";
import styles from "./Section.module.css";
import AboutUs from "../AboutUs/AboutUs";
import { usePathname } from "next/navigation";
import OurDifferential from "../OurDifferential/OurDifferential";

const Section = () => {
  const pathname = usePathname();
  return (
    <Container className={styles.container}>
      {pathname?.endsWith("/somos-bb/about-us") && <AboutUs />}
      {pathname?.endsWith("/somos-bb/our-differential") && <OurDifferential />}
    </Container>
  );
};

export default Section;
