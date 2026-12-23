import { data, type Data } from './text.ts';

export interface Entry { dt: string; n: string; s?: string; nw?: string; a?: string; b?: string; st?: string; c?: string; on?: boolean; d?: Data }

export function LedgerHead(c: [string, string, string, string, string]): string {
  return `<div class="lh"><span>${c[0]}</span><span>${c[1]}</span><span class="num w">${c[2]}</span><span class="num w">${c[3]}</span><span class="num">${c[4]}</span></div>`;
}

export function LedgerLine(o: Entry): string {
  const phone = o.nw ? `<small class="nw">${o.nw}</small>` : '';
  return `<button class="lr ${o.on ? 'on' : ''}"${data(o.d)}><span class="dt">${o.dt}</span><span><b>${o.n}</b><small>${o.s || ''}</small>${phone}</span><span class="num w">${o.a || ''}</span><span class="num w">${o.b || ''}</span><span class="num ${o.c || ''}">${o.st || ''}</span></button>`;
}
