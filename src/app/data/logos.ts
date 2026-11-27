// Generado desde public/brands-mono (logos en blanco, recortados al contenido).
export interface MonoLogo { src: string; w: number; h: number }

export const MONO_LOGOS: Record<string, MonoLogo> = {
  "brands/21stCentury.png": {
    "src": "brands-mono/21stCentury.png",
    "w": 197,
    "h": 116
  },
  "brands/Algabo.png": {
    "src": "brands-mono/Algabo.png",
    "w": 210,
    "h": 95
  },
  "brands/Asepxia.png": {
    "src": "brands-mono/Asepxia.png",
    "w": 205,
    "h": 58
  },
  "brands/Carolina.png": {
    "src": "brands-mono/Carolina.png",
    "w": 234,
    "h": 143
  },
  "brands/Cicatricure.png": {
    "src": "brands-mono/Cicatricure.png",
    "w": 271,
    "h": 42
  },
  "brands/drselby.png": {
    "src": "brands-mono/drselby.png",
    "w": 221,
    "h": 42
  },
  "brands/Farmax.png": {
    "src": "brands-mono/Farmax.png",
    "w": 220,
    "h": 76
  },
  "brands/Genomma-Lab.png": {
    "src": "brands-mono/Genomma-Lab.png",
    "w": 236,
    "h": 192
  },
  "brands/Goicochea.png": {
    "src": "brands-mono/Goicochea.png",
    "w": 283,
    "h": 54
  },
  "brands/Hidraderm.png": {
    "src": "brands-mono/Hidraderm.png",
    "w": 260,
    "h": 31
  },
  "brands/Moskitoff.png": {
    "src": "brands-mono/Moskitoff.png",
    "w": 227,
    "h": 32
  },
  "brands/Number1.png": {
    "src": "brands-mono/Number1.png",
    "w": 286,
    "h": 67
  },
  "brands/Septona.png": {
    "src": "brands-mono/Septona.png",
    "w": 259,
    "h": 121
  },
  "brands/Siluet40.png": {
    "src": "brands-mono/Siluet40.png",
    "w": 247,
    "h": 124
  },
  "brands/Sunless.png": {
    "src": "brands-mono/Sunless.png",
    "w": 233,
    "h": 66
  },
  "brands/Teatrical.png": {
    "src": "brands-mono/Teatrical.png",
    "w": 287,
    "h": 140
  },
  "brands/Tio-Nacho.png": {
    "src": "brands-mono/Tio-Nacho.png",
    "w": 241,
    "h": 175
  },
  "brands/Tulipan.png": {
    "src": "brands-mono/Tulipan.png",
    "w": 249,
    "h": 80
  }
};

/** Tamaño con área visual constante: los logos anchos no se ven gigantes ni los cuadrados diminutos. */
export function logoSize(l: MonoLogo, area = 7600, maxH = 68, maxW = 210) {
  let h = Math.sqrt(area / (l.w / l.h));
  h = Math.min(h, maxH);
  let w = h * (l.w / l.h);
  if (w > maxW) { w = maxW; h = w / (l.w / l.h); }
  return { w: Math.round(w), h: Math.round(h) };
}
