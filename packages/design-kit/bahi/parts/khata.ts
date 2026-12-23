import { data, say, type Data } from './text.ts';

export interface KhataRow { n: string; s?: string; a: string; d?: Data }
export interface KhataSide { t: string; c?: 'lena' | 'dena' | ''; rows: KhataRow[]; f: string }

function line(row: KhataRow): string {
  const tag = row.d ? 'button' : 'div';
  return `<${tag} class="kl"${data(row.d)}><span>${row.n}${row.s ? `<small>${row.s}</small>` : ''}</span><b>${row.a}</b></${tag}>`;
}

function side(x: KhataSide): string {
  return `<div><h5>${x.t}</h5>${x.rows.map(line).join('')}<div class="kf ${x.c || ''}"><span>${say('जोड़', 'Total')}</span><span>${x.f}</span></div></div>`;
}

export function Khata(left: KhataSide, right: KhataSide): string {
  return `<div class="khata">${side(left)}${side(right)}</div>`;
}
