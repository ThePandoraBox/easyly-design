import { say } from './text.ts';

export function FoldedLine(open: boolean, said: string, inner: string): string {
  return `<button type="button" class="more" data-a="more" aria-expanded="${!!open}"><b>${said}</b><u>${open ? say('बंद करें', 'Close') : say('बदलें', 'Change')}</u></button>${open ? inner : ''}`;
}
