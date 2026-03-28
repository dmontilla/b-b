"use client";
import React, { useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
  useMap,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import locations from "@/lang/locations.json";
import { useLang } from "@/contexts/LangContext";
import RightArrow from "../icons/RightArrow";
import Link from "next/link";
import type { tCard, tTagNode, tLocationsSchema } from "@/types/Locations";
import { flattenTags, TagPoint } from "@/utils/Locations";

const colorMain = "#140d6bcb"; // sedes
const colorTag = "#616166cb";  // puntos de tags

type Lang = "es" | "en" | "por";
type Card = {
  id: string;
  title: string;
  subtitle?: string;
  titleLink?: string;
  location: string | string[];
  lat: number;
  lng: number;
  email: string;
  background: string;
  contactButton: string;
  buttonLink: string;
  tags?: { item: string; lat: number;lng: number; subItems: string | null }[];
  bigTags?: { item: string; lat: number;lng: number; subItems: string | null }[] | null;
};
type LocationsSchema = Record<Lang, { title: string; cardsContent: Card[] }>;

function ResizeFix() {
  const map = useMap();
  useEffect(() => {
    const id = setTimeout(() => map.invalidateSize(), 0);
    return () => clearTimeout(id);
  }, [map]);
  return null;
}

const Map: React.FC = () => {
  const lang = useLang() as Lang;
  const { cardsContent } = (locations as unknown as LocationsSchema)[lang];

  return (
    <MapContainer
      center={[-23.55, -46.63]}
      zoom={4}
      scrollWheelZoom={false}
      attributionControl={false}
      // ⬇️ altura inline para evitar 0px si el padre no tiene altura
      style={{ height: 480, width: "100%" }}
    >
      <ResizeFix />

      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      {cardsContent.map((loc) => (
        <CircleMarker
          key={loc.id}
          center={[loc.lat, loc.lng]}
          radius={4}
          pathOptions={{ color: colorMain, fillColor: colorMain, fillOpacity: 1 }}
        >
          <Popup closeButton={false} offset={[125, 20]} keepInView>
            <div className="bg-white rounded-xl shadow-float p-4 min-w-[240px] flex flex-col gap-2">
              <h6 className="font-headline font-bold text-primary m-0">{loc.title}</h6>
              {loc.subtitle && (
                <p className="text-sm text-on-surface-variant m-0">{loc.subtitle}</p>
              )}
              <Link
                href={`?branch=${loc.id}`}
                className="text-secondary font-bold text-xs flex items-center gap-1 mt-2"
              >
                Explorar
                <RightArrow stroke="#082D5B" />
              </Link>
            </div>
          </Popup>
        </CircleMarker>
     ))}

     {/* Tags con coordenadas (incluye subItems) */}
      {cardsContent.flatMap(card =>
        flattenTags(card.tags).filter(pt => Number.isFinite(pt.lat) && Number.isFinite(pt.lng))
                              .map((pt, i) => (
          <CircleMarker
            key={`${card.id}-tag-${i}`}
            center={[pt.lat as number, pt.lng as number]}
            radius={4}
            pathOptions={{ color: colorTag, fillColor: colorTag, fillOpacity: 1 }}
          >
            <Popup closeButton={false} offset={[125, 20]} keepInView>
              <div className="bg-white rounded-xl shadow-float p-4 min-w-[240px] flex flex-col gap-2">
                <h6 className="font-headline font-bold text-primary m-0">{card.title}</h6>
                <p className="text-sm text-on-surface-variant m-0">{card.subtitle}</p>
              </div>
            </Popup>
          </CircleMarker>
        ))
      )}

    </MapContainer>
  );
};

export default Map;
