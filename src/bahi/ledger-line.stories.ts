// provenance: made up. A made-up firm, made-up farmers and traders, made-up figures; no real person or firm.
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { expect } from 'storybook/test';
import { LedgerHead, LedgerLine } from '../../packages/design-kit/bahi/index.ts';
import { both, drawn } from './frame.ts';

type Args = { body: string; height?: string };

const meta: Meta<Args> = { title: 'Bahi/ledger-line', render: both };

export default meta;

export const Default: StoryObj<Args> = {
  args: {
    body: LedgerHead(['तारीख', 'पार्टी → कारखाना', 'मीटर', 'रेट', 'अभी']) +
      LedgerLine({ dt: '20 दिस', n: 'पार्टी 1 → कारखाना 1', s: 'डिजिटल प्रिंट', nw: '2,400 मी. × ₹26', a: '2,400', b: '₹26', st: 'ग्रे भेजा' }) +
      LedgerLine({ dt: '4 दिस', n: 'पार्टी 2 → कारखाना 1', s: 'रोटरी प्रिंट', nw: '12,000 मी. × ₹13', a: '12,000', b: '₹13', st: '19 दिन', c: 'warnc', on: true }),
  },
  play: async ({ canvasElement }) => {
    const root = await drawn(canvasElement);
    await expect(root.querySelectorAll('.lr')).toHaveLength(2);
  },
};
