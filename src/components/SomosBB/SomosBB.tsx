"use client";
import SelectCard from "./SelectCard";
import somosBB from "@/lang/about-us.json";
import { useLang } from "@/contexts/LangContext";
import { useEffect, useState } from "react";
import Section from "./Section";
import { useRouter, usePathname } from "next/navigation";

const SomosBB = () => {
  const lang = useLang();
  const content = somosBB[lang];

  const router = useRouter();
  const pathname = usePathname();

  const [openSection, setOpenSection] = useState<
    "about-us" | "our-differential" | null
  >(null);

  useEffect(() => {
    if (pathname === "/es/somos-bb") {
      setOpenSection(null);
    } else if (pathname === "/es/somos-bb/about-us") {
      setOpenSection("about-us");
    } else if (pathname === "/es/somos-bb/our-differential") {
      setOpenSection("our-differential");
    }
  }, [pathname]);

  const onClick = (section: "about-us" | "our-differential") => {
    if (openSection === section) {
      setOpenSection(null);
      router.replace(`/${lang}/somos-bb`);
    } else {
      setOpenSection(section);
      router.replace(`/${lang}/somos-bb/${section}`);
    }
  };

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-2 gap-4">
          {content?.cards.map((card, index) => (
            <SelectCard
              key={index}
              title={card?.title}
              section={card?.section as "about-us" | "our-differential"}
              onCLick={onClick}
            />
          ))}
        </div>
      </div>
      <Section />
    </>
  );
};

export default SomosBB;
