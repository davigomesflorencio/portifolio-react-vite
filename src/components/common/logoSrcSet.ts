import type { LogoItem } from "./logoLoop";

// Logos dos carrosséis. Ficam fora do componente para não serem recriados a cada render
// (o LogoLoop é memoizado e refaz suas medições quando a lista muda).
// Todos foram gerados em 240x240 por scripts/optimize-images.mjs, que também cria as
// variantes -80 e -160. São exibidos com 80 px CSS (logoHeight), e o srcset deixa o
// navegador escolher a menor variante que atende a densidade da tela.
export const LOGO_SIZE = 240;
const LOGO_DISPLAY_SIZE = 80;

export type ImageLogo = Extract<LogoItem, { src: string }>;

export const withSrcSet = (logos: ImageLogo[]): ImageLogo[] =>
  logos.map((logo) => ({
    ...logo,
    srcSet: [80, 160]
      .map((w) => `${logo.src.replace(/\.webp$/, `-${w}.webp`)} ${w}w`)
      .concat(`${logo.src} ${LOGO_SIZE}w`)
      .join(", "),
    sizes: `${LOGO_DISPLAY_SIZE}px`,
  }));

// Logos soltos em /public (sem variantes -80/-160), por isso sem srcSet.
export const logo = (src: string, alt: string, width: number, height: number): LogoItem => ({
  src,
  alt,
  width,
  height,
});
