"use client";
import { useLang } from "@/contexts/LangContext";
import somosBB from "@/lang/about-us.json";
import Image from "next/image";
import { useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import HandShake from "../icons/commitments/HandShake";
import SolarPanel from "../icons/commitments/SolarPanel";
import Transparency from "../icons/commitments/Transparency";
import Case from "../icons/commitments/Case";

const pillarIcons = [HandShake, SolarPanel, Transparency, Case];

const AboutUs = () => {
  const lang = useLang();
  const content = somosBB[lang];

  const [seeMoreExpanded, setSeeMoreExpanded] = useState(false);

  const whatWeDo = content?.aboutUs?.whatWeDo;
  const members = content?.aboutUs?.members;
  const timeline = content?.aboutUs?.timeline;
  const commitment = content?.aboutUs?.commitment;
  const bigCard = commitment?.bigCard;
  const pillars = commitment?.pillars;

  const timelineNumbers = ["01", "02", "03", "04", "05", "06", "07", "08"];

  return (
    <div className="overflow-hidden">
      {/* Mission / What We Do */}
      <section className="py-20 px-6 bg-surface">
        <div className="max-w-6xl mx-auto lg:grid lg:grid-cols-12 lg:gap-12 items-start">
          {/* Mission text — col-span-5 */}
          <div className="lg:col-span-5 mb-10 lg:mb-0">
            <span className="inline-block mb-4 px-4 py-1.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-sm font-semibold font-body">
              B&B Global
            </span>
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-on-surface mb-6 leading-tight">
              {whatWeDo?.title}
            </h2>
          </div>

          {/* Vision card — col-span-7 */}
          <div className="lg:col-span-7 bg-surface-container-low rounded-xl border-l-8 border-secondary-fixed p-10">
            <div
              className={`overflow-hidden transition-all duration-300 ${
                seeMoreExpanded ? "max-h-none" : "max-h-40 md:max-h-none"
              }`}
            >
              <p className="text-on-surface-variant font-body text-base leading-relaxed mb-4">
                {whatWeDo?.text1}
              </p>
              <p className="text-on-surface-variant font-body text-base leading-relaxed">
                {whatWeDo?.text2}
              </p>
            </div>
            <button
              className="mt-4 flex items-center gap-1 text-secondary font-semibold text-sm md:hidden"
              onClick={() => setSeeMoreExpanded(!seeMoreExpanded)}
            >
              {seeMoreExpanded ? "Leer menos" : "Leer más"}
              <ChevronDown
                className={`w-5 h-5 transition-transform duration-300 ${
                  seeMoreExpanded ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="bg-surface-container-lowest py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-headline text-2xl md:text-3xl font-bold text-on-surface mb-12 text-center">
            Liderazgo
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {members?.map((member, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-xl bg-surface-container cursor-pointer"
              >
                <div className="relative w-full aspect-square">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="font-headline text-lg font-bold text-white">
                      {member.name}
                    </h3>
                    <p className="text-secondary-fixed text-sm font-body mt-1">
                      {member.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      {timeline && (
        <section className="bg-primary py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="font-headline text-2xl md:text-3xl font-bold text-white mb-16 text-center">
              Nuestra Historia
            </h2>
            <div className="relative">
              {/* Scroll container */}
              <div
                id="timeline-scroll"
                className="overflow-x-auto pb-4 scrollbar-hide"
                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
              >
                <div className="flex gap-0 min-w-max">
                  {timeline.map((event, index) => (
                    <div
                      key={index}
                      className="emerald-trace relative flex flex-col items-start w-56 px-6 py-4"
                    >
                      <span
                        className="font-headline font-bold text-6xl leading-none select-none absolute top-0 left-4"
                        style={{ color: "rgba(138,248,196,0.15)" }}
                      >
                        {timelineNumbers[index] || String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-headline text-xl font-bold text-secondary-fixed mt-8 relative z-10">
                        {event.year}
                      </span>
                      <p className="text-on-primary-container text-sm font-body mt-2 relative z-10 leading-relaxed">
                        {event.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Scroll controls */}
              <div className="flex justify-center gap-4 mt-8">
                <button
                  className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-secondary-fixed hover:bg-secondary-fixed hover:text-on-secondary-fixed transition-colors"
                  aria-label="Scroll timeline left"
                  onClick={() => {
                    const el = document.getElementById("timeline-scroll");
                    if (el) el.scrollBy({ left: -260, behavior: "smooth" });
                  }}
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-secondary-fixed hover:bg-secondary-fixed hover:text-on-secondary-fixed transition-colors"
                  aria-label="Scroll timeline right"
                  onClick={() => {
                    const el = document.getElementById("timeline-scroll");
                    if (el) el.scrollBy({ left: 260, behavior: "smooth" });
                  }}
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Commitment / Pillars */}
      <section className="bg-surface py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-10 items-end">
            {/* Big card */}
            {bigCard && (
              <div className="flex-1 min-w-[260px] max-w-xl bg-primary rounded-xl p-12 flex flex-col justify-between gap-8 min-h-[440px]">
                <div className="flex flex-col gap-6">
                  <h2
                    dangerouslySetInnerHTML={{ __html: bigCard.titleHTML }}
                    className="font-headline text-3xl font-bold text-white leading-tight"
                  />
                  <p className="text-on-primary-container font-body text-base leading-relaxed">
                    {bigCard.text}
                  </p>
                </div>
                <p className="text-secondary-fixed font-semibold font-body text-sm">
                  {bigCard.bottomText}
                </p>
              </div>
            )}

            {/* Pillars grid */}
            {pillars && (
              <div className="flex-1 grid grid-cols-2 gap-4 min-w-[260px]">
                {pillars.map((pillar, index) => {
                  const Icon = pillarIcons[index];
                  return (
                    <div
                      key={index}
                      className="bg-surface-container-lowest rounded-xl p-6 flex flex-col items-center gap-3 text-center border border-surface-container hover:border-secondary-fixed transition-colors"
                    >
                      <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center">
                        {Icon && <Icon />}
                      </div>
                      <h3 className="font-headline text-sm font-bold text-on-surface">
                        {pillar.title}
                      </h3>
                      <p className="text-on-surface-variant text-xs font-body leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
