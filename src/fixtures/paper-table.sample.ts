// provenance: made up. Made-up account names, dates and figures; no real person or firm. No maths runs in this repository.
// Long on purpose: crore figures with paise and long Latin, Devanagari and Gurmukhi words, to fill a paper table on a phone.

export type Column = { head: string; align: 'left' | 'right' };
export type PaperTable = { title: string; columns: Column[]; rows: string[][] };

const left = (head: string): Column => ({ head, align: 'left' });
const right = (head: string): Column => ({ head, align: 'right' });
const words = 'Voucher Paid Commission आढ़तिया ਆੜ੍ਹਤੀਆ';

export const ledger: PaperTable = {
  title: 'Ledger',
  columns: [left('Date'), left('Particulars'), right('Debit'), right('Credit'), right('Balance')],
  rows: [
    ['', 'Brought forward', '', '', '1,23,45,678.50 Debit'],
    ['02-04-2026', words, '2,34,56,789.25', '', '1,11,11,110.75 Credit'],
    ['05-04-2026', words, '', '3,45,67,890.50', '4,56,79,001.25 Credit'],
    ['', 'Total', '2,34,56,789.25', '3,45,67,890.50', '4,56,79,001.25 Credit'],
  ],
};

export const accounts: PaperTable = {
  title: 'Accounts',
  columns: [left('Account'), left('Group'), right('Balance'), left('Last entry')],
  rows: [
    ['Commission आढ़तिया', 'ਆੜ੍ਹਤੀਆ Group', '1,23,45,678.50 Credit', '09-04-2026'],
    ['Particulars', 'Test', '2,34,56,789.25 Debit', '05-04-2026'],
  ],
};
