export type tTagNode = {
  item: string;
  lat: number;
  lng: number;
  subItems?: string | null;
};

export type tCard = {
  id: string;
  title: string;
  subtitle?: string;
  titleLink?: string;
  location: string;
  background?: string;
  lat: number;
  lng: number;
  email: string;
  contactButton?: string;
  buttonLink?: string;
  tags?: tTagNode[];
  bigTags?: tTagNode[];
};


export type tLocationsSchema = {
  [lang: string]: { title: string; cardsContent: tCard[] };
};