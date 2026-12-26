// provenance: made up. Made-up firm, accounts, banks and figures for the eight journey 3 parts; no real person or firm.
// Every figure is fixed here as text and adds up on its own page; no maths runs in this repository.
// Names have the form Test <Kind> <Letter>. wording holds every key the eight samples use; a real pack supplies its own words.
import type { J3AccountsData } from '../parts/j3-accounts.ts';
import type { J3AccountsPaperData } from '../parts/j3-accounts-paper.ts';
import type { J3BankTilesData } from '../parts/j3-bank-tiles.ts';
import type { J3BanksSettingsData } from '../parts/j3-banks-settings.ts';
import type { J3LedgerData } from '../parts/j3-ledger.ts';
import type { J3LedgerPaperData } from '../parts/j3-ledger-paper.ts';
import type { J3VoucherDialogData } from '../parts/j3-voucher-dialog.ts';
import type { J3VoucherPaperData } from '../parts/j3-voucher-paper.ts';

export const voucherDialog: J3VoucherDialogData = {
  kind: 'paid',
  account: 'Test Farmer A',
  bankSide: 'Test Bank A',
  amount: '1,00,250.50',
  date: '05-04-2026',
  mode: 'rtgs',
  modes: ['cheque', 'online', 'rtgs'],
  referenceKey: 'reference-number',
  reference: 'TEST-22',
  note: 'Test Note A',
  refusal: 'bank-side',
  accounts: ['Test Farmer A', 'Test Farmer B', 'Test Trader A'],
  banks: ['Test Bank A', 'Test Bank B'],
};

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

// 5,000.00 debit + 1,02,750.50 debit - 1,23,456.78 credit = 15,706.28 credit.
export const ledger: J3LedgerData = {
  account: 'Test Farmer A',
  village: 'Test Village A',
  periodKey: 'period-year',
  broughtForward: { text: '5,000.00', marker: 'debit' },
  rows: [
    {
      date: '02-04-2026',
      particulars: { key: 'particulars-bill', params: { number: 21, buyer: 'Test Trader A' } },
      debit: '',
      credit: '1,23,456.78',
      balance: { text: '1,18,456.78', marker: 'credit' },
    },
    {
      date: '05-04-2026',
      particulars: { key: 'particulars-voucher', params: { kind: 'paid', bankSide: 'Test Bank A', mode: 'rtgs', reference: 'TEST-22' } },
      debit: '1,00,250.50',
      credit: '',
      balance: { text: '18,206.28', marker: 'credit' },
    },
    {
      date: '09-04-2026',
      particulars: { key: 'particulars-voucher', params: { kind: 'paid', bankSide: 'Test Bank B', mode: 'online' } },
      debit: '2,500.00',
      credit: '',
      balance: { text: '15,706.28', marker: 'credit' },
    },
  ],
  totalDebit: '1,02,750.50',
  totalCredit: '1,23,456.78',
  closing: { text: '15,706.28', marker: 'credit' },
  note: 'pay-note',
  noEntry: false,
};

export const ledgerPaper: J3LedgerPaperData = [
  { section: 'head', top: 'Test Line A', firm: 'Test Firm A', address: 'Test Address A', place: 'Test Mandi A', taxId: 'TEST-TAX-A' },
  { section: 'title', key: 'ledger-title' },
  { section: 'account', name: 'Test Farmer A', village: 'Test Village A', period: { key: 'period-year-from', date: '01-04-2026' } },
  {
    section: 'table',
    columns: ['date', 'particulars', 'debit', 'credit', 'balance'],
    rows: [
      { row: 'brought-forward', date: '', particulars: { key: 'brought-forward' }, debit: '', credit: '', balance: ledger.broughtForward },
      ...ledger.rows.map((r) => ({ row: 'entry', ...r })),
      {
        row: 'totals',
        date: '',
        particulars: { key: 'totals-label' },
        debit: ledger.totalDebit,
        credit: ledger.totalCredit,
        balance: ledger.closing,
      },
    ],
  },
  { section: 'closing', balance: ledger.closing, note: 'pay-note' },
  {
    section: 'words',
    words: { rupees: [{ n: 15, unit: 'thousand' }, { n: 7, unit: 'hundred' }, { n: 6, unit: 'none' }], paise: 28 },
  },
  { section: 'signatures', left: 'Test Farmer A', rightKey: 'firm-signature', firm: 'Test Firm A' },
];

export const accounts: J3AccountsData = {
  group: 'farmers',
  counts: { 'all-parties': 5, farmers: 3, traders: 2, 'bank-and-cash': 3, expenses: 0 },
  columns: ['account', 'village', 'balance', 'last-entry'],
  rows: [
    {
      id: 'farmer-a',
      account: 'Test Farmer A',
      villageOrGroup: 'Test Village A',
      balance: { cell: 'chip', key: 'to-pay', text: '15,706.28' },
      lastEntry: '09-04-2026',
    },
    {
      id: 'farmer-b',
      account: 'Test Farmer B',
      villageOrGroup: 'Test Village B',
      balance: { cell: 'chip', key: 'to-receive', text: '12,34,567.89' },
      lastEntry: '08-04-2026',
    },
    { id: 'farmer-c', account: 'Test Farmer C', villageOrGroup: '', balance: { cell: 'chip', key: 'settled' }, lastEntry: '' },
  ],
};

export const accountsPaper: J3AccountsPaperData = [
  { section: 'head', firm: 'Test Firm A', address: 'Test Address A', place: 'Test Mandi A' },
  { section: 'title', key: 'accounts-title', group: 'bank-and-cash' },
  {
    section: 'table',
    columns: ['account', 'group', 'balance', 'last-entry'],
    rows: [
      {
        id: 'cash',
        account: 'Test Cash A',
        villageOrGroup: 'Test Group A',
        balance: { cell: 'amount', text: '45,000.00', marker: 'debit' },
        lastEntry: '09-04-2026',
      },
      {
        id: 'bank-a',
        account: 'Test Bank A',
        villageOrGroup: 'Test Group B',
        balance: { cell: 'amount', text: '1,00,250.50', marker: 'credit' },
        lastEntry: '05-04-2026',
      },
      { id: 'bank-b', account: 'Test Bank B', villageOrGroup: 'Test Group B', balance: { cell: 'blank' }, lastEntry: '' },
    ],
  },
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
  'j3-voucher-dialog-title': 'Voucher',
  'j3-voucher-dialog-account': 'Account',
  'j3-voucher-dialog-bank-side': 'Bank or cash',
  'j3-voucher-dialog-mode': 'How',
  'j3-voucher-dialog-date': 'Date',
  'j3-voucher-dialog-note': 'Note',
  'j3-voucher-dialog-amount': 'Amount',
  'j3-voucher-paper-number': 'Number',
  'j3-voucher-paper-date': 'Date',
  'j3-voucher-paper-village': 'Village',
  'j3-voucher-paper-mode': 'How',
  'j3-voucher-paper-reference': 'Reference',
  'j3-voucher-paper-note': 'Note',
  'j3-voucher-paper-paise': 'paise',
  'j3-ledger-date': 'Date',
  'j3-ledger-particulars': 'and particulars',
  'j3-ledger-debit': 'Debit',
  'j3-ledger-credit': 'Credit',
  'j3-ledger-balance': 'Balance',
  'j3-ledger-brought-forward': 'Brought forward',
  'j3-ledger-no-entry': 'No entry in this period',
  'j3-ledger-totals': 'Total',
  'j3-ledger-closing': 'Closing balance',
  'j3-ledger-paper-account': 'Account',
  'j3-ledger-paper-village': 'Village',
  'j3-ledger-paper-tax-id': 'Tax number',
  'j3-ledger-paper-period': 'Period',
  'j3-ledger-paper-period-start': 'From',
  'j3-ledger-paper-period-end': 'To',
  'j3-ledger-paper-closing': 'Closing balance',
  'j3-ledger-paper-paise': 'paise',
  'j3-bank-tiles-credit': 'Credit balance',
  'j3-banks-settings-title': 'Banks',
  'j3-banks-settings-first': 'Offered first',
  'j3-banks-settings-hint': 'A new voucher offers the first bank of this list.',
};
