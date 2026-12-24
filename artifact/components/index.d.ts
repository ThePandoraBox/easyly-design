/** Every part returns an HTML string to place inside an element with class "em". Escape user values with esc(). */
type Data = Record<string, string>; // becomes data-* attributes
export interface KhataSide { t: string; c?: 'lena' | 'dena'; rows: { n: string; s?: string; a: string; d?: Data }[]; f: string }
export function Khata(left: KhataSide, right: KhataSide): string;
export function Numbers(items: { l: string; v: string; s?: string; c?: 'lena' | 'dena' | 'warn'; d?: Data }[]): string;
export function LedgerHead(cells: [string, string, string, string, string]): string;
export function LedgerLine(o: { dt: string; n: string; s?: string; nw?: string; a?: string; b?: string; st?: string; c?: string; on?: boolean; d?: Data }): string;
export function FormLine(label: string, id: string, value?: string | number, numeric?: 1, placeholder?: string): string;
export function FormSelect(label: string, id: string, value: string, options: [string, string][]): string;
export function FormRow(label: string, inner: string): string;
export function FoldedLine(open: boolean, said: string, inner: string): string;
export function Choice(label: string, data: Data, on?: boolean): string;
export function JobButton(o: { l: string; i: string; pri?: 1; d?: Data }): string;
export function Button(label: string, data: Data, kind?: 'pri' | 'pri big' | 'big' | '', icon?: string): string;
export function Pair(label: string, value: string, kind?: 'tot' | 'miss'): string;
export function Popup(o: { t: string; s?: string; i: string; b: string; f?: string }): string;
export function Status(kind: 'lena' | 'dena' | 'warn' | 'n', word: string, icon?: string): string;
export function Note(text: string, info?: 1): string;
export function esc(value: unknown): string;
export function setLanguage(lang: 'hi' | 'en'): void;
