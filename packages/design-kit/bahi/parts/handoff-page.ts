import { esc } from './text.ts';

// The whole document a form POST lands on before it goes on to a page of the same site: no styles, and a plain link for a browser with scripting off.
// The caller bounds landing to its own site; here it is only escaped for the two attributes and the script.
export function HandoffPage(landing: string): string {
  const attr = esc(landing);
  return [
    '<!doctype html><html><head><meta charset="utf-8">',
    `<meta http-equiv="refresh" content="0;url=${attr}">`,
    '<title>Signing you in…</title></head><body>',
    `<p>Signing you in… <a href="${attr}">continue</a> if this does not redirect.</p>`,
    `<script>location.replace(${JSON.stringify(landing).replace(/</g, '\\u003c')})</script>`,
    '</body></html>',
  ].join('');
}
