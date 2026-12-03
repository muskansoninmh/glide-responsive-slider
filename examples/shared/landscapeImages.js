function createLandscape(sky, sun, distantHill, nearHill) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="640" height="320" viewBox="0 0 640 320">
      <rect width="640" height="320" fill="${sky}" />
      <circle cx="500" cy="82" r="38" fill="${sun}" />
      <path d="M0 220 140 95 270 220 390 120 560 250 640 180 640 320 0 320Z" fill="${distantHill}" />
      <path d="M0 255 155 165 300 278 455 150 640 265 640 320 0 320Z" fill="${nearHill}" />
    </svg>`;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export const landscapeImages = [
  createLandscape("#b9d9ef", "#fff1bd", "#7299a5", "#456b68"),
  createLandscape("#d7c8f2", "#ffe4a3", "#9c87b0", "#5d7287"),
  createLandscape("#b9e3dc", "#fff0bc", "#6faaa0", "#3f766d"),
  createLandscape("#f1c9a7", "#fff0b0", "#c18169", "#81594f")
];
