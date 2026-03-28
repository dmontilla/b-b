"use client";
import AboutUs from "../AboutUs/AboutUs";
import { usePathname } from "next/navigation";
import OurDifferential from "../OurDifferential/OurDifferential";

const Section = () => {
  const pathname = usePathname();
  return (
    <div>
      {pathname?.endsWith("/somos-bb/about-us") && <AboutUs />}
      {pathname?.endsWith("/somos-bb/our-differential") && <OurDifferential />}
    </div>
  );
};

export default Section;
