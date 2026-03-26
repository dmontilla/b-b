import { ServiceType } from "@/types/ServiceType";

// Normaliza strings para comparar títulos de forma robusta
export const normalize = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // saca acentos
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();

// Lee el parámetro `expanded` de la URL y soporta '+' como espacio
export const getExpandedFromURL = () => {
  if (typeof window === 'undefined') return '';
  const params = new URLSearchParams(window.location.search);
  const raw = params.get('expanded') ?? '';
  // soporta “+” (caso de tu HTML publicado) y decodeURIComponent
  const withSpaces = raw.replace(/\+/g, ' ');
  try {
    return decodeURIComponent(withSpaces);
  } catch {
    return withSpaces;
  }
};


export const SERVICES: ServiceType[] = [
    {
        title: 'Gestión Aduanera Integral',
        cards: [
            {
                items: [
                    "Item 1",
                    "Item 2",
                    "Item 3",
                ]
            },
            {
                items: [
                    "Item 4",
                    "Item 5",
                    "Item 6",
                ]
            },
        ]
    },
    {
        title: 'Logística & Cargas',
        cards: [
            {
                items: [
                    "Item 1",
                    "Item 2",
                    "Item 3",
                ]
            },
            {
                items: [
                    "Item 4",
                    "Item 5",
                    "Item 6",
                ]
            },
        ]
    },
    {
        title: 'Freight Forwarding',
        cards: [
            {
                items: [
                    "Item 1",
                    "Item 2",
                    "Item 3",
                ]
            },
            {
                items: [
                    "Item 4",
                    "Item 5",
                    "Item 6",
                ]
            },
        ]
    },
    {
        title: 'Smart Supply Chain',
        cards: [
            {
                items: [
                    "Item 1",
                    "Item 2",
                    "Item 3",
                ]
            },
            {
                items: [
                    "Item 4",
                    "Item 5",
                    "Item 6",
                ]
            },
        ]
    },
    {
        title: 'Customer Experience',
        cards: [
            {
                items: [
                    "Item 1",
                    "Item 2",
                    "Item 3",
                ]
            },
            {
                items: [
                    "Item 4",
                    "Item 5",
                    "Item 6",
                ]
            },
        ]
    },
    {
        title: 'Strategic Market Expansion',
        cards: [
            {
                items: [
                    "Item 1",
                    "Item 2",
                    "Item 3",
                ]
            },
            {
                items: [
                    "Item 4",
                    "Item 5",
                    "Item 6",
                ]
            },
        ]
    },
    {
        title: 'Legales y Compliance',
        cards: [
            {
                items: [
                    "Item 1",
                    "Item 2",
                    "Item 3",
                ]
            },
            {
                items: [
                    "Item 4",
                    "Item 5",
                    "Item 6",
                ]
            },
        ]
    },
    {
        title: 'Grandes Proyectos',
        cards: [
            {
                items: [
                    "Item 1",
                    "Item 2",
                    "Item 3",
                ]
            },
            {
                items: [
                    "Item 4",
                    "Item 5",
                    "Item 6",
                ]
            },
        ]
    },
];
