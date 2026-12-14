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
//
// Sandwich cards: put a line with just --- (with a blank line above and below) inside the
// card. Everything above it is the hidden steps; everything below it is the result, which
// stays visible under the card's title even when the steps are collapsed.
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

// Titles may contain inline maths written as $…$; KaTeX renders it like any other inline maths.
function titleChildren(title) {
  const out = [];
  let last = 0;
  for (const m of title.matchAll(/(?<!\\)\$([^$]+)\$/g)) {
    if (m.index > last) out.push(txt(title.slice(last, m.index).replace(/\\\$/g, '$')));
    out.push({ type: 'element', tagName: 'code', properties: { className: ['language-math', 'math-inline'] }, children: [txt(m[1])] });
    last = m.index + m[0].length;
  }
  if (last < title.length) out.push(txt(title.slice(last).replace(/\\\$/g, '$')));
  return out;
}

function card(title, body) {
  // A top-level --- splits the steps from the always-visible result.
  const cut = body.findIndex((n) => n.type === 'thematicBreak');
  const steps = cut >= 0 ? body.slice(0, cut) : body;
  const result = cut >= 0 ? body.slice(cut + 1) : [];
  const eqs = countMath(steps);
  const icon = el('span', 'dv-icon', [el('span', 'dv-l1'), el('span', 'dv-l2'), el('span', 'dv-dot')], { ariaHidden: 'true' });
  const text = el('span', 'dv-text', [el('span', 'dv-kicker', [txt('Derivation')]), el('span', 'dv-title', titleChildren(title))]);
  const meta = el('span', 'dv-meta', eqs > 1 ? [txt(`${eqs} equation${eqs === 1 ? '' : 's'}`)] : []);
  const btn = el('span', 'dv-btn', [el('span', 'dv-show', [txt(result.length ? 'Show steps' : 'Show')]), el('span', 'dv-hide', [txt(result.length ? 'Hide steps' : 'Hide')]), el('span', 'dv-chev', [txt('▾')], { ariaHidden: 'true' })]);
  const details = {
    type: 'derivation',
    data: { hName: 'details', hProperties: { className: ['derivation'] } },
    children: [
      { type: 'derivationSummary', data: { hName: 'summary', hChildren: [icon, text, meta, btn] }, children: [] },
      {
        type: 'derivationBody',
        data: { hName: 'div', hProperties: { className: ['dv-body'] } },
        children: [{ type: 'derivationInner', data: { hName: 'div', hProperties: { className: ['dv-inner'] } }, children: steps }],
      },
    ],
  };
  if (!result.length) return details;
  return {
    type: 'derivationSandwich',
    data: { hName: 'div', hProperties: { className: ['dv-sandwich'] } },
    children: [
      details,
      {
        type: 'derivationResult',
        data: { hName: 'div', hProperties: { className: ['dv-result'] } },
        children: [
          { type: 'derivationResultLabel', data: { hName: 'span', hProperties: { className: ['dv-result-label'] }, hChildren: [txt('Result')] }, children: [] },
          ...result,
        ],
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
