// Lets you size a picture from Markdown by ending its description with |width:
//
//   ![A vector from the origin|300](/images/notes/vectors/vector_1.png)   → 300 pixels wide
//   ![The sum of two vectors|60%](/images/notes/vectors/vector_2.gif)      → 60% of the text column
//
// Pictures are never wider than the text column, so a large number is safe on phones too.
//
// It also reads each picture's real size from public/ and writes it into the page. That way the
// browser keeps the right amount of space for every picture before it has loaded, so the page does
// not jump around and links to a section (…/#composite-matrix) land in the right place.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

function walk(node, fn) {
  fn(node);
  if (node.children) node.children.forEach((c) => walk(c, fn));
}

const cache = new Map();

function svgSize(text) {
  const head = text.slice(0, 4000).match(/<svg\b[^>]*>/i)?.[0] ?? '';
  const num = (name) => {
    const v = head.match(new RegExp(`\\s${name}\\s*=\\s*["']\\s*([\\d.]+)\\s*(px)?\\s*["']`, 'i'));
    return v ? parseFloat(v[1]) : null;
  };
  let w = num('width'), h = num('height');
  const vb = head.match(/viewBox\s*=\s*["']\s*[-\d.]+[\s,]+[-\d.]+[\s,]+([\d.]+)[\s,]+([\d.]+)/i);
  if (vb) {
    const vw = parseFloat(vb[1]), vh = parseFloat(vb[2]);
    if (w && !h) h = (w * vh) / vw;
    else if (h && !w) w = (h * vw) / vh;
    else if (!w && !h) { w = vw; h = vh; }
  }
  return w && h ? [w, h] : null;
}

function jpegSize(b) {
  let i = 2;
  while (i + 9 < b.length) {
    if (b[i] !== 0xff) { i++; continue; }
    const marker = b[i + 1];
    const len = b.readUInt16BE(i + 2);
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
    }
    i += 2 + len;
  }
  return null;
}

function webpSize(b) {
  const kind = b.toString('ascii', 12, 16);
  if (kind === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  if (kind === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  if (kind === 'VP8L') {
    const n = b.readUInt32LE(21);
    return [1 + (n & 0x3fff), 1 + ((n >> 14) & 0x3fff)];
  }
  return null;
}

function imageSize(src) {
  if (cache.has(src)) return cache.get(src);
  let size = null;
  try {
    if (src.startsWith('/') && !src.startsWith('//')) {
      const file = join(process.cwd(), 'public', decodeURIComponent(src.split(/[?#]/)[0]));
      const b = readFileSync(file);
      const ext = file.toLowerCase().split('.').pop();
      if (ext === 'svg') size = svgSize(b.toString('utf8'));
      else if (b.toString('ascii', 1, 4) === 'PNG') size = [b.readUInt32BE(16), b.readUInt32BE(20)];
      else if (b.toString('ascii', 0, 3) === 'GIF') size = [b.readUInt16LE(6), b.readUInt16LE(8)];
      else if (b[0] === 0xff && b[1] === 0xd8) size = jpegSize(b);
      else if (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') size = webpSize(b);
    }
  } catch {
    size = null; // missing or unreadable picture: leave it as it was
  }
  cache.set(src, size);
  return size;
}

export default function rehypeImageSize() {
  return (tree) => {
    walk(tree, (node) => {
      if (node.type !== 'element' || node.tagName !== 'img') return;
      const props = (node.properties ||= {});
      const alt = String(props.alt ?? '');
      const m = alt.match(/\s*\|\s*(\d+(?:\.\d+)?)(%|px)?\s*$/);
      if (m) {
        props.alt = alt.slice(0, m.index).trim();
        const width = m[2] === '%' ? `${m[1]}%` : `${m[1]}px`;
        props.style = `width: ${width}${props.style ? '; ' + props.style : ''}`;
      }
      const size = props.width == null && props.height == null ? imageSize(String(props.src ?? '')) : null;
      if (size) {
        props.width = Math.round(size[0]);
        props.height = Math.round(size[1]);
      }
      props.loading = 'lazy';
      props.decoding = 'async';
    });
  };
}
