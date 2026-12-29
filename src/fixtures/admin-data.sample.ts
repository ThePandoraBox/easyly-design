// provenance: made up. Made-up firms and figures; no real person or firm.
import type { AdminField, AdminRow } from '../parts/admin-fields.ts';

export const fields: readonly AdminField[] = [
  { key: 'name', label: 'Firm', kind: 'text', sortable: true, writable: 'always', required: true, hint: 'As it stands on its bills.' },
  { key: 'state', label: 'State', kind: 'text', sortable: true, writable: 'always', required: true, options: [['on', 'Active'], ['off', 'Stopped']] },
  { key: 'bills', label: 'Bills', kind: 'number', sortable: true },
  { key: 'secret', label: 'Message key', kind: 'masked' },
  { key: 'code', label: 'Code', kind: 'text', writable: 'create', required: true, recordOnly: true },
  { key: 'note', label: 'Note', kind: 'long', writable: 'always', recordOnly: true },
];

export const rows: readonly AdminRow[] = [
  { id: 'f-1', name: 'Sample firm <b>one</b> & "sons"', state: 'on', bills: '1,250', secret: true, code: 'S-1', note: 'Opened in April.\nPays on time.' },
  { id: 'f-2', name: 'Sample firm two', state: 'off', bills: '0', secret: false, code: 'S-2', note: null },
  { id: 'f-3', name: 'Sample firm three', state: 'on', bills: '65,628', secret: true, code: 'S-3', note: null },
];

export const tableWords = {
  none: 'not set', masked: 'set, hidden', search: 'Search firms', searchButton: 'Search', clear: 'Show all', add: 'Add a firm',
  empty: 'No firm fits this search.', previous: 'Previous', next: 'Next', pageLine: 'Page 2 of 3, 8 firms', pages: 'Pages',
};

export const recordWords = {
  none: 'not set', masked: 'set, hidden', edit: 'Edit', save: 'Save', remove: 'Delete', removeYes: 'Delete this firm',
  removeAsk: 'This deletes the firm below. It can’t be undone.', cancel: 'Cancel', required: '(needed)', refused: 'Not saved. Look at the marked field.',
};
