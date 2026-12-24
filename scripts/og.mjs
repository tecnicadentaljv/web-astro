import sharp from 'sharp';
import { readFileSync, writeFileSync } from 'node:fs';
const logo = readFileSync('public/marca.svg', 'utf8')
  .replace(' x="0px" y="0px"', '')
  .replace(/^[\s\S]*?<svg /, '<svg x="260" y="130" width="680" height="222" ');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
<rect width="1200" height="630" fill="white"/>
<path fill="#203cff" d="M0 0H760L722 38H0ZM1200 630H440L478 592H1200Z"/>
${logo}
<text x="600" y="450" text-anchor="middle" font-family="Arial" font-size="40" fill="#14294a">Laboratorio de prótesis dental en Valencia</text>
</svg>`;
writeFileSync('scripts/og-default.svg', svg);
await sharp(Buffer.from(svg))
  .jpeg({ quality: 90, chromaSubsampling: '4:4:4' })
  .toFile('public/og-default.jpg');
