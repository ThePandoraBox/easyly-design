// provenance: made up. Made-up firm, accounts, banks and figures for the three journey 3 parts; no real person or firm.
// Every figure is fixed here as text and adds up on its own page; no maths runs in this repository.
// Names have the form Test <Kind> <Letter>. wording holds every key the three samples use; a real pack supplies its own words.
import type { J3BankTilesData } from '../parts/j3-bank-tiles.ts';
import type { J3BanksSettingsData } from '../parts/j3-banks-settings.ts';
import type { J3VoucherPaperData } from '../parts/j3-voucher-paper.ts';

export const voucherPaper: J3VoucherPaperData = [
  { section: 'head', firm: 'Test Firm A', tradeKey: 'firm-trade', place: 'Test Mandi A' },
  { section: 'title', titleKey: 'payment-title', number: 22, date: '05-04-2026' },
  { section: 'party', key: 'paid-to', name: 'Test Farmer A', village: 'Test Village A' },
  { section: 'amount', key: 'amount', text: '₹ 1,00,250.50' },
  { section: 'bank', key: 'from', name: 'Test Bank A', mode: 'rtgs', reference: 'TEST-22' },
  { section: 'note', text: 'Test Note A' },
  { section: 'words', words: { rupees: [{ n: 1, unit: 'lakh' }, { n: 2, unit: 'hundred' }, { n: 50, unit: 'none' }], paise: 50 } },
  { section: 'signatures', left: 'Test Farmer A', rightKey: 'firm-signature', firm: 'Test Firm A' },
];

export const bankTiles: J3BankTilesData = {
  tiles: [
    { id: 'cash', name: 'Test Cash A', amount: '45,000.00', credit: false },
    { id: 'bank-b', name: 'Test Bank B', amount: '12,34,567.89', credit: false },
    { id: 'bank-a', name: 'Test Bank A', amount: '1,00,250.50', credit: true },
    { id: 'bank-c', name: 'Test Bank C', amount: '75,000.00', credit: false },
    { id: 'bank-d', name: 'Test Bank D', amount: '60,000.00', credit: false },
  ],
  more: { key: 'all-banks', count: 7 },
};

export const banksSettings: J3BanksSettingsData = { banks: ['Test Bank B', 'Test Bank A', 'Test Bank C'] };

export const wording: Record<string, string> = {
  paid: 'Paid',
  cheque: 'Cheque',
  online: 'Online',
  rtgs: 'RTGS',
  debit: 'Debit',
  credit: 'Credit',
  'reference-number': 'Reference number',
  'bank-side': 'Choose a bank or cash for this side',
  'firm-trade': 'Commission agents',
  'payment-title': 'Payment voucher',
  'paid-to': 'Paid to',
  amount: 'Amount',
  from: 'From',
  'firm-signature': 'For',
  'words-1': 'one',
  'words-2': 'two',
  'words-6': 'six',
  'words-7': 'seven',
  'words-15': 'fifteen',
  'words-28': 'twenty-eight',
  'words-50': 'fifty',
  'words-lakh': 'lakh',
  'words-thousand': 'thousand',
  'words-hundred': 'hundred',
  'period-year': 'This year',
  'period-year-from': 'Year from',
  'particulars-bill': 'Bill',
  'particulars-voucher': 'Voucher',
  'pay-note': 'This amount is to be paid to the party.',
  'ledger-title': 'Ledger',
  date: 'Date',
  particulars: 'Particulars',
  balance: 'Balance',
  'brought-forward': 'Brought forward',
  'totals-label': 'Total',
  'all-parties': 'All parties',
  farmers: 'Farmers',
  traders: 'Traders',
  'bank-and-cash': 'Bank and cash',
  expenses: 'Expenses',
  account: 'Account',
  village: 'Village',
  group: 'Group',
  'last-entry': 'Last entry',
  'to-pay': 'To pay',
  'to-receive': 'To receive',
  settled: 'Settled',
  'accounts-title': 'List of accounts',
  'all-banks': 'All banks',
  // The parts' own labels.
  'j3-voucher-paper-number': 'Number',
  'j3-voucher-paper-date': 'Date',
  'j3-voucher-paper-village': 'Village',
  'j3-voucher-paper-mode': 'How',
  'j3-voucher-paper-reference': 'Reference',
  'j3-voucher-paper-note': 'Note',
  'j3-voucher-paper-paise': 'paise',
  'j3-bank-tiles-credit': 'Credit balance',
  'j3-banks-settings-title': 'Banks',
  'j3-banks-settings-first': 'Offered first',
  'j3-banks-settings-hint': 'A new voucher offers the first bank of this list.',
};
