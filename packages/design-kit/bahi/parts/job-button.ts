import { icon } from '../../parts/icons.ts';
import { data, type Data } from './text.ts';

export function JobButton(o: { l: string; i: string; pri?: 1; d?: Data }): string {
  return `<button class="job ${o.pri ? 'pri' : ''}"${data(o.d)}><i>${icon(o.i)}</i>${o.l}</button>`;
}
