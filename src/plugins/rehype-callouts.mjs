// Turns a blockquote that starts with [!result], [!note] or [!assumption]
// into a styled callout box, e.g.
//
//   > [!result]
//   > $m_\ell = 0, \pm 1, \pm 2, \dots$
//
const LABELS = { result: 'Result', note: 'Note', assumption: 'Assumption', warning: 'Careful' };

function walk(node, fn) {
  fn(node);
  if (node.children) node.children.forEach((c) => walk(c, fn));
}

export default function rehypeCallouts() {
  return (tree) => {
    walk(tree, (node) => {
      if (node.type !== 'element' || node.tagName !== 'blockquote') return;
      const firstP = (node.children || []).find((c) => c.type === 'element' && c.tagName === 'p');
      if (!firstP || !firstP.children?.length) return;
      const first = firstP.children[0];
      if (first.type !== 'text') return;
      const m = first.value.match(/^\s*\[!(\w+)\]\s*/);
      if (!m) return;
      const kind = m[1].toLowerCase();
      first.value = first.value.slice(m[0].length);
      // drop a now-empty leading line break
      if (!first.value.trim() && firstP.children[1]?.tagName === 'br') firstP.children.splice(0, 2);
      node.tagName = 'aside';
      node.properties = { ...(node.properties || {}), className: ['callout', `callout-${kind}`] };
      node.children.unshift({
        type: 'element',
        tagName: 'p',
        properties: { className: ['callout-label'] },
        children: [{ type: 'text', value: LABELS[kind] || kind }],
      });
    });
  };
}
