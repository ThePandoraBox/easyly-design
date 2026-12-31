// provenance: made up. Made-up words and made-up addresses; no real person or firm.
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { expect } from 'storybook/test';
import { Button, Fieldset, Form, FormPage, ListBlock, RadioLine, TextLine } from '../../packages/design-kit/bahi/index.ts';
import { html } from 'lit';
import { drawn } from './frame.ts';

type Args = { body: string; height?: string };

// In light only, like the form page: a document holds one main landmark.
const meta: Meta<Args> = { title: 'Bahi/form-parts', render: ({ body }) => html`<bahi-frame .body=${body}></bahi-frame>` };

export default meta;

const form = Form({
  method: 'POST',
  action: '/authorize',
  inner: Fieldset('Keep me signed in', RadioLine('On this device', 'keep', 'yes', true) + RadioLine('Only this time', 'keep', 'no', false))
    + Button('Continue', undefined, 'pri big', undefined, { type: 'submit' }),
});

export const Default: StoryObj<Args> = {
  args: {
    body: FormPage({
      title: 'Allow access',
      inner: TextLine(['A sign-in ', { strong: 'link' }, ' was sent to your email.'], { role: 'status' })
        + ListBlock({ data: { group: 'see' }, heading: 'This app can see', items: [{ data: { tool: 'ledger' }, text: 'Your ledger entries' }, { data: { tool: 'slips' }, text: 'Your sale slips' }], note: 'It cannot change anything.' })
        + form
        + TextLine([{ link: 'Back to sign in', href: '/login' }, ' or read ', { link: 'how this works', href: 'https://example.com/help', external: true }, '.']),
    }),
  },
  play: async ({ canvasElement }) => {
    const root = await drawn(canvasElement);
    await expect(root.querySelector('[role="status"]')?.textContent).toBe('A sign-in link was sent to your email.');
    await expect(root.querySelector('legend')?.textContent).toBe('Keep me signed in');
    await expect(new FormData(root.querySelector('form')!).get('keep')).toBe('yes');
    await expect(root.querySelectorAll('li[data-tool]').length).toBe(2);
  },
};
