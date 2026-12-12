// Turns
//
//   <details>
//   <summary>Solving the characteristic equation</summary>
//
//   …Markdown and maths…
//
//   </details>
//
// into an animated "derivation" card. The Markdown inside is processed as normal.
const OPEN = /^<details\b[^>]*>\s*(?:<summary>([\s\S]*?)<\/summary>)?\s*$/i;
const SUMMARY = /^<summary>([\s\S]*?)<\/summary>\s*$/i;
const CLOSE = /^<\/details>\s*$/i;

const el = (tagName, className, children = [], extra = {}) => ({
  type: 'element', tagName, properties: { className: [className], ...extra }, children,
});
const txt = (value) => ({ type: 'text', value });

function countMath(nodes) {
  let n = 0;
  const walk = (node) => {
    if (node.type === 'math') n++;
    (node.children || []).forEach(walk);
  };
  nodes.forEach(walk);
  return n;
}

function card(title, body) {
  const eqs = countMath(body);
  const icon = el('span', 'dv-icon', [el('span', 'dv-l1'), el('span', 'dv-l2'), el('span', 'dv-dot')], { ariaHidden: 'true' });
  const text = el('span', 'dv-text', [el('span', 'dv-kicker', [txt('Derivation')]), el('span', 'dv-title', [txt(title)])]);
  const meta = el('span', 'dv-meta', eqs > 1 ? [txt(`${eqs} equation${eqs === 1 ? '' : 's'}`)] : []);
  const btn = el('span', 'dv-btn', [el('span', 'dv-show', [txt('Show')]), el('span', 'dv-hide', [txt('Hide')]), el('span', 'dv-chev', [txt('▾')], { ariaHidden: 'true' })]);
  return {
    type: 'derivation',
    data: { hName: 'details', hProperties: { className: ['derivation'] } },
    children: [
      { type: 'derivationSummary', data: { hName: 'summary', hChildren: [icon, text, meta, btn] }, children: [] },
      {
        type: 'derivationBody',
        data: { hName: 'div', hProperties: { className: ['dv-body'] } },
        children: [{ type: 'derivationInner', data: { hName: 'div', hProperties: { className: ['dv-inner'] } }, children: body }],
      },
    ],
  };
}

function transform(parent) {
  if (!parent.children) return;
  parent.children.forEach(transform);
  const out = [];
  const stack = []; // open cards waiting for </details>
  for (let i = 0; i < parent.children.length; i++) {
    const node = parent.children[i];
    const target = stack.length ? stack[stack.length - 1].body : out;
    if (node.type === 'html') {
      const o = node.value.match(OPEN);
      if (o) {
        let title = o[1];
        const next = parent.children[i + 1];
        if (title === undefined && next?.type === 'html' && SUMMARY.test(next.value)) {
          title = next.value.match(SUMMARY)[1];
          i++;
        }
        stack.push({ title: (title || 'Show the derivation').trim(), body: [] });
        continue;
      }
      if (CLOSE.test(node.value) && stack.length) {
        const done = stack.pop();
        (stack.length ? stack[stack.length - 1].body : out).push(card(done.title, done.body));
        continue;
      }
    }
    target.push(node);
  }
  // an unclosed <details> keeps its content visible rather than losing it
  while (stack.length) {
    const done = stack.pop();
    (stack.length ? stack[stack.length - 1].body : out).push(card(done.title, done.body));
  }
  parent.children = out;
}

export default function remarkDerivations() {
  return (tree) => transform(tree);
}
