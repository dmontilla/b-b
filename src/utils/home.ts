import { SlidesType } from "@/types/SlidesType";
import { EmblaOptionsType } from "embla-carousel";
import Energy from "@/components/icons/areas/Energy";
import Food from "@/components/icons/areas/Food";
import Automotive from "@/components/icons/areas/Automotive";
import AutoParts from "@/components/icons/areas/AutoParts";
import HighTech from "@/components/icons/areas/HighTech";
import Mining from "@/components/icons/areas/Mining";
import ChemicalIndustries from "@/components/icons/areas/ChemicalIndustries";
import Lab from "@/components/icons/areas/Lab";
import MultiIndustry from "@/components/icons/areas/MultiIndustry";
import Agro from "@/components/icons/areas/Agro";
import Quality from "@/components/icons/Quality";
import Lock from "@/components/icons/Lock";
import Scale from "@/components/icons/Scale";

export const SLIDES: SlidesType = [
    {
        src: "/banner_oea.webp",
        textColor: "white",
        link: "/contactmail",
    },
    {
        src: "/CarouselImage1.webp",
        textColor: "white",
        link: "/somos-bb",
    },
    {
        src: "/CarouselImage2.webp",
        textColor: "white",
        link: "/contactmail",
    },
    {
        src: "/CarouselImage3.webp",
        textColor: "white",
        link: "/services",
    },
];

export const OPTIONS: EmblaOptionsType = { align: "start", loop: true };


export const AREAS = [
    {
        image: Energy,
    },
    {
        image: Food,
    },
    {
        image: Automotive,
    },
    {
        image: AutoParts,
    },
    {
        image: HighTech,
    },
    {
        image: Mining,
    },
    {
        image: ChemicalIndustries,
    },
    {
        image: Lab,
    },
    {
        image: MultiIndustry,
    },
    {
        image: Agro,
    }
];

export const CERTS = [
    {
        ImageSvg: Quality,
    },
    {
        ImageSvg: Lock,
    },
    {
        ImageSvg: Scale,
    },
]

export const VIDEO = "https://www.youtube.com/embed/KEKB5zAn9wU?si=epdRh4WCn9vPYGxz&autoplay=1";