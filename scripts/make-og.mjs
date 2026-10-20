// Gera a imagem de compartilhamento (Open Graph) e o ícone do iPhone.
// Rodar na raiz do projeto: node scripts/make-og.mjs
import sharp from "sharp";
import { copyFileSync } from "node:fs";

const W = 1200;
const H = 630;

// Degradê escuro na base para o logo ficar legível sobre a foto
const gradient = Buffer.from(
  `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0.35" stop-color="#0F2F33" stop-opacity="0"/>
        <stop offset="1" stop-color="#0F2F33" stop-opacity="0.9"/>
      </linearGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#g)"/>
  </svg>`,
);

// Logo completo para fundo escuro, 380 px de largura
const logo = await sharp("public/brand/logo-fourg-dark.svg", { density: 300 })
  .resize({ width: 380 })
  .png()
  .toBuffer();
const { height: logoHeight } = await sharp(logo).metadata();

await sharp("public/images/hero/hero-home.webp")
  .resize(W, H, { fit: "cover", position: "attention" })
  .composite([
    { input: gradient },
    { input: logo, left: 56, top: H - logoHeight - 48 },
  ])
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile("src/app/opengraph-image.jpg");

// O Twitter/X usa o mesmo arquivo, com nome próprio
copyFileSync("src/app/opengraph-image.jpg", "src/app/twitter-image.jpg");

// Ícone da tela inicial do iPhone (180x180), sobre fundo papel
await sharp("public/brand/favicon.svg", { density: 600 })
  .resize(180, 180, { fit: "contain", background: "#FBF7EE" })
  .flatten({ background: "#FBF7EE" })
  .png()
  .toFile("src/app/apple-icon.png");

console.log("Imagens geradas em src/app.");
