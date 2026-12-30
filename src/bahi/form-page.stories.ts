// provenance: made up. A made-up firm, made-up farmers and traders, made-up figures; no real person or firm.
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { expect } from 'storybook/test';
import { Button, ErrorLine, FormLine, FormPage, FormSelect, HiddenField, LinkButton, OrLine, RadioLine } from '../../packages/design-kit/bahi/index.ts';
import { html } from 'lit';
import { drawn } from './frame.ts';

type Args = { body: string; height?: string };

// Drawn once, in light, as a served page shows it: a document holds one main landmark, so two themes cannot share it.
const meta: Meta<Args> = { title: 'Bahi/form-page', render: ({ body }) => html`<bahi-frame .body=${body}></bahi-frame>` };

export default meta;

const form = '<form method="post" action="/login">'
  + HiddenField('next', '/')
  + FormLine('Email', 'email', '', undefined, '', { name: 'email', type: 'email', required: true, autocomplete: 'email' })
  + FormLine('Password', 'password', '', undefined, '', { name: 'password', type: 'password', required: true, autocomplete: 'current-password' })
  + FormSelect('Firm', 'firm', 'f1', [['f1', 'Firm 1'], ['f2', 'Firm 2']], { name: 'firm' })
  + RadioLine('Keep me signed in', 'keep', 'yes', true)
  + RadioLine('This is a shared device', 'keep', 'no', false)
  + Button('Sign in', undefined, 'pri big', undefined, { type: 'submit' })
  + '</form>';

export const Default: StoryObj<Args> = {
  args: {
    body: FormPage({ title: 'Sign in', inner: ErrorLine('That email and password do not match.') + form + OrLine('or') + LinkButton('Continue with Google', '/auth/google', 'big') + LinkButton('Forgot your password?', '/forgot', 'lnk') }),
  },
  play: async ({ canvasElement }) => {
    const root = await drawn(canvasElement);
    await expect(root.querySelector('[role="alert"]')?.textContent).toBe('That email and password do not match.');
    await expect(new FormData(root.querySelector('form')!).get('firm')).toBe('f1');
    const main = root.querySelector('.fp > main')!.getBoundingClientRect();
    const page = root.querySelector('.fp')!.getBoundingClientRect();
    await expect(Math.abs(main.left + main.right - page.left - page.right)).toBeLessThan(2);
    await expect(main.width).toBe(Math.min(420, page.width - 32));
  },
};
