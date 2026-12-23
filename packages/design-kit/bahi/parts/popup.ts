import { icon } from '../../parts/icons.ts';

export function Popup(o: { t: string; s?: string; i: string; b: string; f?: string }): string {
  const foot = o.f ? `<div class="sf">${o.f}</div>` : '';
  return `<div class="scrim" data-a="scrim"><div class="sheet" role="dialog" aria-modal="true" aria-label="${o.t}"><div class="sh"><i>${icon(o.i)}</i><h3>${o.t}<small>${o.s || ''}</small></h3><button class="x" data-a="close" aria-label="close">${icon('x')}</button></div><div class="sb">${o.b}</div>${foot}</div></div>`;
}
