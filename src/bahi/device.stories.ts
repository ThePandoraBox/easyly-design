// provenance: made up. Made-up words and figures; no real person or firm.
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { expect } from 'storybook/test';
import { FoldedLine, FormLine, FormSelect, Khata, LinkButton, Status, TextLine } from '../../packages/design-kit/bahi/index.ts';
import { drawn } from './frame.ts';

type Args = { body: string };

// An empty theme leaves data-theme off, so the device's light or dark setting chooses.
const meta: Meta<Args> = { title: 'Bahi/device', render: ({ body }) => html`<bahi-frame .body=${body} .theme=${''}></bahi-frame>` };

export default meta;

export const Default: StoryObj<Args> = {
  args: {
    body: '<div>' + Status('lena', 'मिल गया', 'check') + ' ' + Status('dena', 'देना है') + '</div>',
  },
  play: async ({ canvasElement }) => {
    const root = await drawn(canvasElement);
    await expect(root.querySelectorAll('.tag')).toHaveLength(2);
    await expect(root.querySelector('[data-theme]')).toBeNull();
  },
};

// Every part with a dark rule of its own, for scripts/shots.ts to read as a dark device draws it.
export const Parts: StoryObj<Args> = {
  args: {
    body: [
      LinkButton('आगे देखें', '/khata', 'lnk'),
      FoldedLine(false, 'भाड़ा ₹ 120', ''),
      '<button class="rbtn go" type="button" aria-label="भेजें">➤</button>',
      '<div class="snav"><button class="on" type="button">हिसाब</button></div>',
      '<button class="tg on" type="button" aria-label="याद दिलाएँ" aria-pressed="true"></button>',
      '<div class="msgs">आज का संदेश</div>',
      '<div class="solo">दूसरी तरफ़ का पन्ना</div>',
      Khata({ t: 'आया', rows: [{ n: 'गेहूँ', a: '₹ 500' }], f: '₹ 500' }, { t: 'गया', rows: [{ n: 'भाड़ा', a: '₹ 120' }], f: '₹ 120' }),
      FormLine('नाम', 'naam', 'गेहूँ'),
      FormSelect('किस्म', 'kism', 'a', [['a', 'पहली'], ['b', 'दूसरी']]),
      TextLine([{ link: 'पूरा हिसाब', href: '/khata' }]),
    ].join(''),
  },
  play: async ({ canvasElement }) => {
    const root = await drawn(canvasElement);
    for (const part of ['.lnk', '.more u', '.rbtn.go', '.snav button.on', '.tg.on', '.msgs', '.solo', '.khata', 'input', 'select', '.tl a']) await expect(root.querySelector(part)).not.toBeNull();
    await expect(root.querySelector('[data-theme]')).toBeNull();
  },
};
