import { icon } from '../../parts/icons.ts';

export function Status(kind: 'lena' | 'dena' | 'warn' | 'n', word: string, name?: string): string {
  return `<span class="tag ${kind}">${name ? icon(name) : ''}${word}</span>`;
}
