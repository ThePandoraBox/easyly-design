// The admin layout: one whole HTML page as text, drawn on the server. One fixed navigation and one main, and no script.
// Every admin page is drawn by this function, so there is one admin layout.

export interface AdminNavEntry {
  /** A path of this site, like "/admin". */
  readonly href: string;
  readonly text: string;
}

export interface AdminShellArgs {
  /** Drawn as the page's title and its one h1. Escaped here. */
  readonly title: string;
  /** The entries in the order they are drawn, the same list on every page. Escaped here. */
  readonly nav: readonly AdminNavEntry[];
  /** The href of the entry this page belongs to. When no entry has it, none is marked. */
  readonly current: string;
  /** The page's own markup, drawn as given: escape every value a person can type before it goes in. No h1, nav or main. */
  readonly inner: string;
  /** Where the consumer serves this package's kit/tokens.css. */
  readonly tokensHref?: string;
}

// HARDCODED: the path easyly-shell serves kit/tokens.css under; source: its route /design-kit/kit/:name.
const TOKENS_HREF = '/design-kit/kit/tokens.css';

// HARDCODED: the sizes below (navigation 216px wide, sideways up to 720px, main 1100px at most); source: this part's own choice, seen in its snapshots.
// scroll-padding-top there is the navigation's 60px and 8px of air: without it a jump or a Tab leaves its target under the navigation.
// Colours, radius and font come from kit/tokens.css, which sets them on .em.
const STYLE = `
*{box-sizing:border-box}
.ash{margin:0;min-height:100vh;background:var(--paper);color:var(--ink);font:400 15px/1.5 var(--f);font-variant-numeric:tabular-nums}
.ash-skip{position:fixed;left:8px;top:-60px;z-index:2;padding:10px 14px;border-radius:var(--r2);background:var(--card);color:var(--brand)}
.ash-skip:focus{top:8px}
.ash-nav[data-easyly-admin-nav]{position:fixed;inset:0 auto 0 0;z-index:1;width:216px;padding:20px 12px;overflow-y:auto;background:var(--brand);color:var(--on)}
.ash-nav ul{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:4px}
.ash-nav a{display:flex;align-items:center;min-height:var(--tap);padding:0 12px;border-radius:var(--r2);color:var(--on);text-decoration:none;white-space:nowrap}
.ash-nav a:hover{text-decoration:underline}
.ash-nav a[aria-current]{background:var(--card);color:var(--brand);font-weight:700}
.ash :focus-visible{outline:3px solid var(--gold);outline-offset:2px}
.ash-main{margin-left:216px;padding:24px 28px 40px;max-width:1100px;overflow-x:auto}
.ash-main h1{margin:0 0 16px;font-size:24px;line-height:1.25}
.ash-main h2{margin:24px 0 8px;font-size:18px;line-height:1.3}
.ash-main a{color:var(--brand2)}
.ash-main table{border-collapse:collapse;margin:8px 0 16px;background:var(--card)}
.ash-main :is(th,td){border:1px solid var(--line);padding:6px 10px;text-align:left;vertical-align:top}
.ash-main th{background:var(--sunk)}
.ash-main td.n{text-align:right;white-space:nowrap}
@media (max-width:720px){
  html{scroll-padding-top:68px}
  .ash-nav[data-easyly-admin-nav]{position:sticky;inset:0 0 auto 0;width:auto;padding:8px;overflow:auto hidden}
  .ash-nav ul{flex-direction:row}
  .ash-main{margin-left:0;padding:16px 16px 32px}
}
@media print{.ash-nav[data-easyly-admin-nav],.ash-skip{display:none}.ash-main{margin:0;max-width:none}}
`;

const esc = (text: string): string =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

function entry({ href, text }: AdminNavEntry, current: string): string {
  // One slash first: a path of this site, never another site's address or a script. No tab or line break: a browser
  // drops those, and "/<tab>/example.com" is then another site's address.
  if (!/^\/(?![/\\])[^\t\n\r]*$/.test(href)) throw new Error('adminShell: a navigation entry takes a path of this site');
  return `<li><a href="${esc(href)}"${href === current ? ' aria-current="page"' : ''}>${esc(text)}</a></li>`;
}

export function adminShell({ title, nav, current, inner, tokensHref = TOKENS_HREF }: AdminShellArgs): string {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<title>${esc(title)}</title>
<link rel="stylesheet" href="${esc(tokensHref)}">
<style>${STYLE}</style>
</head>
<body class="em ash">
<a class="ash-skip" href="#main">Skip to the page</a>
<nav class="ash-nav" data-easyly-admin-nav aria-label="Admin"><ul>${nav.map((n) => entry(n, current)).join('')}</ul></nav>
<main class="ash-main" id="main" tabindex="0"><h1>${esc(title)}</h1>
${inner}
</main>
</body>
</html>
`;
}
