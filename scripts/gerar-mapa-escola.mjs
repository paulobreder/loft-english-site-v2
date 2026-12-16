// Desenha o mapa de ruas em volta da escola (página Contato), nas cores da marca.
// Uso: node scripts/gerar-mapa-escola.mjs <dados-overpass.json> <saida.svg>
//   depois: abrir o SVG no Chrome em 1600×1000 e exportar como src/assets/images/mapa-escola-ruas.webp
// Dados: Overpass API (way["highway"], com "out tags geom"), © colaboradores do OpenStreetMap (ODbL) —
// a atribuição aparece junto ao mapa. O site publicado não faz nenhuma requisição externa.
// O centro é o ponto da ficha "Loft English" no Google Maps (consulta de 14/12/2026). O pino é HTML, por cima.
import fs from 'node:fs';

const [entrada, saida] = process.argv.slice(2);
const LAT = -19.0141575, LON = -40.5384509;
const W = 1600, H = 1000, PX_M = 3.1; // px por metro
const { elements } = JSON.parse(fs.readFileSync(entrada, 'utf8'));
const xy = ({ lat, lon }) => [
  W / 2 + (lon - LON) * 111320 * Math.cos((LAT * Math.PI) / 180) * PX_M,
  H / 2 - (lat - LAT) * 110574 * PX_M,
];
const d = (pts) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const ruas = elements.filter((e) => e.tags?.highway).map((e) => ({ nome: e.tags.name, tipo: e.tags.highway, pts: e.geometry.map(xy) }));
const largura = (t) => (['primary', 'secondary', 'trunk'].includes(t) ? 40 : t === 'tertiary' ? 32 : t === 'residential' || t === 'unclassified' ? 24 : 12);
const ordem = [...ruas].sort((a, b) => largura(a.tipo) - largura(b.tipo));
const traco = (r, cor, w) => `<path d="${d(r.pts)}" stroke="${cor}" stroke-width="${w}"/>`;
const principal = (r) => largura(r.tipo) >= 40;
const areas = elements.filter((e) => e.tags?.leisure || e.tags?.landuse).map((e) => `<path d="${d(e.geometry.map(xy))}Z" fill="#f3d3d6"/>`);

// junta os trechos de mesmo nome e põe um rótulo por rua, sem colisão
const nomeCerto = (n) => n.replace(/Atilio Viv[a-z]+/, 'Atílio Vivacqua').replace('Presidente', 'Pres.').replace('Senador ', '').replace('Sete de', '7 de').replace('Avenida', 'Av.').replace(/^Rua /, 'R. ').replace('Dom Pedro Segundo', 'Dom Pedro II');
const grupos = new Map();
for (const r of ruas.filter((r) => r.nome)) {
  const k = nomeCerto(r.nome);
  if (!grupos.has(k)) grupos.set(k, []);
  grupos.get(k).push(r.pts.slice());
}
const perto = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 3;
for (const l of grupos.values()) {
  for (let mudou = true; mudou; ) {
    mudou = false;
    fora: for (let i = 0; i < l.length; i++) for (let j = 0; j < l.length; j++) {
      if (i === j) continue;
      for (const b of [l[j], [...l[j]].reverse()]) if (perto(l[i].at(-1), b[0])) {
        l[i] = [...l[i], ...b.slice(1)]; l.splice(j, 1); mudou = true; break fora;
      }
    }
  }
}
const FS = 33, M = 45;
const ocupado = [];
for (let y = H / 2 - 225; y <= H / 2 - 30; y += 25) for (let x = W / 2 - 170; x <= W / 2 + 170; x += 25) ocupado.push([x, y]); // pino + etiqueta
for (let x = 0; x <= 880; x += 25) for (let y = 0; y <= 120; y += 25) ocupado.push([x, y]); // etiqueta do endereço
for (let x = 1000; x <= W; x += 25) ocupado.push([x, H - 30]); // crédito
const rotulos = [];
const prioridade = (n) => (n.includes('Atílio') ? 0 : n.startsWith('Av.') ? 1 : 2);
const passo = 12;
for (const [nome, linhas] of [...grupos].sort((a, b) => prioridade(a[0]) - prioridade(b[0]))) {
  const comp = nome.length * FS * 0.53 + 16;
  let melhor = null;
  for (const l of linhas) {
    const s = []; // pontos a cada `passo` px
    let resto = 0;
    for (let i = 1; i < l.length; i++) {
      const [a, b] = [l[i - 1], l[i]], t = Math.hypot(b[0] - a[0], b[1] - a[1]);
      for (; resto < t; resto += passo) s.push([a[0] + ((b[0] - a[0]) * resto) / t, a[1] + ((b[1] - a[1]) * resto) / t]);
      resto -= t;
    }
    const n = Math.ceil(comp / passo);
    for (let i = 0; i + n < s.length; i++) {
      const c = s.slice(i, i + n + 1);
      if (!c.every(([x, y]) => x > M && x < W - M && y > M && y < H - M)) continue;
      if (c.some((p) => ocupado.some((o) => Math.hypot(p[0] - o[0], p[1] - o[1]) < FS * 1.25))) continue;
      const reto = Math.hypot(c.at(-1)[0] - c[0][0], c.at(-1)[1] - c[0][1]) / (n * passo);
      if (reto < 0.97) continue;
      const nota = reto * 900 - Math.hypot(c[n >> 1][0] - W / 2, c[n >> 1][1] - H / 2) * 0.3;
      if (!melhor || nota > melhor.nota) melhor = { nota, c };
    }
  }
  if (!melhor) continue;
  const c = melhor.c;
  ocupado.push(...c);
  const [a, b] = c[0][0] <= c.at(-1)[0] ? [c[0], c.at(-1)] : [c.at(-1), c[0]];
  const ang = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
  rotulos.push(`<text transform="translate(${((a[0] + b[0]) / 2).toFixed(1)} ${((a[1] + b[1]) / 2).toFixed(1)}) rotate(${ang.toFixed(1)})" dy=".34em">${esc(nome)}</text>`);
}

fs.writeFileSync(saida, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<rect width="${W}" height="${H}" fill="#fae9eb"/>${areas.join('')}
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
${ordem.map((r) => traco(r, principal(r) ? '#d98f96' : '#efcdd1', largura(r.tipo) + 5)).join('')}
${ordem.map((r) => traco(r, principal(r) ? '#f0b9be' : '#ffffff', largura(r.tipo))).join('')}
</g>
<g font-family="Satoshi" font-weight="600" font-size="${FS}" fill="#071d3d" text-anchor="middle" stroke="#fff" stroke-width="7" stroke-linejoin="round" paint-order="stroke">${rotulos.join('')}</g>
</svg>`);
console.log(`${rotulos.length} nomes de rua`);
