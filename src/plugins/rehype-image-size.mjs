// Pictures in notes.
//
// Size: end the description with |width
//   ![Head-to-tail addition|300](/images/notes/vectors/vector_2.gif)   → 300 pixels wide
//   ![Head-to-tail addition|60%](/images/notes/vectors/vector_2.gif)   → 60% of the text column
//
// A picture that sits on a line of its own becomes a framed figure. Its description (without the
// |width) is shown as the caption, unless it is just a file name such as "vector_2.gif".
function walk(node, fn, parent) {
  fn(node, parent);
  if (node.children) [...node.children].forEach((c) => walk(c, fn, node));
}
const el = (tagName, properties, children = []) => ({ type: 'element', tagName, properties, children });
const isFileName = (s) => /\.(png|jpe?g|gif|svg|webp|avif)$/i.test(s.trim());

export default function rehypeFigures() {
  return (tree) => {
    walk(tree, (node, parent) => {
      if (node.type !== 'element' || node.tagName !== 'p' || !parent) return;
      const kids = node.children.filter((c) => !(c.type === 'text' && !c.value.trim()) && !(c.type === 'element' && c.tagName === 'br'));
      if (kids.length !== 1 || kids[0].type !== 'element' || kids[0].tagName !== 'img') return;
      const img = kids[0];
      const props = (img.properties ||= {});
      let alt = String(props.alt ?? '');
      let width = '';
      const m = alt.match(/\s*\|\s*(\d+(?:\.\d+)?)(%|px)?\s*$/);
      if (m) {
        alt = alt.slice(0, m.index).trim();
        width = m[2] === '%' ? `${m[1]}%` : `${m[1]}px`;
      }
      const caption = alt && !isFileName(alt) ? alt : '';
      props.alt = caption || 'Figure';
      props.loading = 'lazy';
      props.decoding = 'async';
      // The frame adds 12px padding on each side, so a 300px picture makes a 324px card.
      const figStyle = width ? (width.endsWith('%') ? `width: ${width}` : `width: calc(${width} + 26px)`) : '';
      const zoom = el('button', { type: 'button', className: ['fig-zoom'], ariaLabel: 'Enlarge figure' }, [
        el('svg', { width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none', ariaHidden: 'true' }, [
          el('path', { d: 'M9.5 2.5h4v4M6.5 13.5h-4v-4M13.5 2.5 9 7M2.5 13.5 7 9', stroke: 'currentColor', strokeWidth: '1.5', strokeLinecap: 'round' }),
        ]),
      ]);
      const children = [el('div', { className: ['fig-img'] }, [img, zoom])];
      if (caption) children.push(el('figcaption', {}, [{ type: 'text', value: caption }]));
      const figure = el('figure', { className: ['fig'], style: figStyle || undefined }, children);
      parent.children[parent.children.indexOf(node)] = figure;
    });
    // pictures inside running text: still honour |width
    walk(tree, (node) => {
      if (node.type !== 'element' || node.tagName !== 'img') return;
      const props = node.properties || {};
      const alt = String(props.alt ?? '');
      const m = alt.match(/\s*\|\s*(\d+(?:\.\d+)?)(%|px)?\s*$/);
      if (!m) return;
      props.alt = alt.slice(0, m.index).trim();
      props.style = `width: ${m[2] === '%' ? m[1] + '%' : m[1] + 'px'}`;
    });
  };
}
