import { icon } from '../../parts/icons.ts';

export function Note(text: string, info?: 1): string {
  return `<div class="note ${info ? 'info' : ''}">${icon(info ? 'help' : 'alert')}<span>${text}</span></div>`;
}
