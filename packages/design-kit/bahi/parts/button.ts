import { icon } from '../../parts/icons.ts';
import { data, type Data } from './text.ts';

export function Button(label: string, values?: Data, kind?: 'pri' | 'pri big' | 'big' | '', name?: string): string {
  return `<button class="btn ${kind || ''}"${data(values)}>${name ? icon(name) : ''}${label}</button>`;
}
