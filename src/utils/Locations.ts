// "@/utils/Locations"
import type { tTagNode } from "@/types/Locations";

type RawTag ={ item: string; lat: number; lng: number; id?: string; subItems?: string | null };

export function normalizeTags(raw?: RawTag[] | null): tTagNode[] {
  if (!raw || !Array.isArray(raw)) return [];
  const toNode = (n: RawTag): tTagNode => ({
    item: n.item,
    lat: n.lat,
    lng: n.lng,
    subItems: n.subItems ?? null,
  });
  return raw.map(toNode);
}

export type TagPoint = {
 item: string;
  lat: number;
  lng: number;
  subItems?: string | null;
};

export function flattenTags(tags?: tTagNode[] | null): TagPoint[] {
  if (!tags || !Array.isArray(tags)) return [];
  const out: TagPoint[] = [];
  const walk = (nodes: tTagNode[]) => {
    for (const n of nodes) {
        out.push({ item: n.item, lat: n.lat, lng: n.lng,subItems: n.subItems });
    }
  };
  walk(tags);
  return out;
}
