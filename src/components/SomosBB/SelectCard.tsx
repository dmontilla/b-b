"use client";
import { ChevronDown } from "lucide-react";
import { usePathname } from "next/navigation";

const SelectCard = ({
  title,
  onCLick,
  section,
}: {
  title: string;
  section: "about-us" | "our-differential";
  onCLick: (section: "about-us" | "our-differential") => void;
}) => {
  const pathname = usePathname();
  const isAboutUs = section === "about-us";
  const isActive = isAboutUs
    ? pathname?.endsWith("/somos-bb/about-us")
    : pathname?.endsWith("/somos-bb/our-differential");

  return (
    <div
      className={`
        relative overflow-hidden rounded-2xl p-10 cursor-pointer transition-all
        flex flex-col justify-between gap-5 min-h-[140px] md:min-h-[200px]
        ${isAboutUs
          ? "bg-primary-container hover:opacity-90" +
            (isActive ? " border-l-4 border-secondary-fixed" : "")
          : "bg-surface-container-low hover:bg-surface-container text-primary" +
            (isActive ? " border-l-4 border-secondary-fixed" : "")}
      `}
      onClick={() => onCLick(section)}
    >
      <h2
        className={`font-headline text-xl font-bold relative z-10 ${
          isAboutUs ? "text-white" : "text-primary"
        }`}
      >
        {title}
      </h2>

      <div className="flex justify-end w-full">
        <ChevronDown
          className={`w-10 h-10 ${
            isAboutUs ? "text-secondary-fixed" : "text-primary-container"
          }`}
        />
      </div>

      {/* Bottom accent bar */}
      {isActive && (
        <span className="absolute bottom-0 left-0 right-0 h-1 bg-secondary-fixed" />
      )}
    </div>
  );
};

export default SelectCard;
