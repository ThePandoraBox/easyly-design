import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { expect } from 'storybook/test';
import { accounts, type PaperTable } from '../fixtures/paper-table.sample.ts';

const meta: Meta<PaperTable> = {
  title: 'Paper table/accounts',
  render: (t) => html`<div class="em">
    <div class="scrim">
      <div class="sheet wide">
        <div class="sb">
          <div class="doc">
            <h2>${t.title}</h2>
            <table>
              <thead>
                <tr>${t.columns.map((c) => html`<th scope="col" align=${c.align}>${c.head}</th>`)}</tr>
              </thead>
              <tbody>
                ${t.rows.map((row) => html`<tr>${row.map((cell, i) => html`<td align=${t.columns[i].align}>${cell}</td>`)}</tr>`)}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </div>`,
};

export default meta;
type Story = StoryObj<PaperTable>;

export const Default: Story = {
  args: accounts,
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll('.doc thead th').length).toBe(accounts.columns.length);
    await expect(canvasElement.querySelectorAll('.doc tbody tr').length).toBe(accounts.rows.length);
  },
};
