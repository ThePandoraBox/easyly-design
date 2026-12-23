export function Pair(label: string, value: string, kind?: 'tot' | 'miss' | ''): string {
  return `<div class="kv ${kind || ''}"><span>${label}</span><b>${value}</b></div>`;
}
