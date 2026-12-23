import { icon } from '../../parts/icons.ts';
import { data, type Data } from './text.ts';

export interface Figure { l: string; v: string; s?: string; i?: string; c?: 'lena' | 'dena' | 'warn' | ''; d?: Data }

export function Numbers(items: Figure[]): string {
  const cells = items.map((o) => `<button class="kpi ${o.c || ''}"${data(o.d)}><span>${icon(o.i ?? '')}${o.l}</span><b>${o.v}</b><small>${o.s || ''}</small></button>`);
  return `<div class="kpis">${cells.join('')}</div>`;
}
