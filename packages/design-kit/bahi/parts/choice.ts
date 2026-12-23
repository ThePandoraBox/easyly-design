import { data, type Data } from './text.ts';

export function Choice(label: string, values: Data, on?: boolean): string {
  return `<button class="chip ${on ? 'on' : ''}" aria-pressed="${!!on}"${data(values)}>${label}</button>`;
}
