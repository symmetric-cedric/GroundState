// Lets you size a picture from Markdown by ending its description with |width:
//
//   ![A vector from the origin|300](/images/notes/vectors/vector_1.png)   → 300 pixels wide
//   ![The sum of two vectors|60%](/images/notes/vectors/vector_2.gif)      → 60% of the text column
//
// Pictures are never wider than the text column, so a large number is safe on phones too.
function walk(node, fn) {
  fn(node);
  if (node.children) node.children.forEach((c) => walk(c, fn));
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
      props.loading = 'lazy';
      props.decoding = 'async';
    });
  };
}
