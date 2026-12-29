import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { expect } from 'storybook/test';
import { fields, recordWords, rows } from '../fixtures/admin-data.sample.ts';
import { adminRecordReader, type AdminRecordArgs } from '../parts/admin-record-reader.ts';
import { drawn, framed } from './frame.ts';

const meta: Meta<AdminRecordArgs> = { title: 'Admin/admin-record-reader', render: (a) => framed(adminRecordReader(a as AdminRecordArgs)) };
export default meta;
type Story = StoryObj<AdminRecordArgs>;

const base = { fields, row: rows[0]!, words: recordWords };
const post = { action: '/admin/tables/firms/f-1', cancelHref: '/admin/tables/firms/f-1', hidden: { version: '7' } };

// A token's colour as the browser writes a computed colour.
const painted = (root: ShadowRoot, token: string): string => {
  const probe = root.querySelector('.em')!.appendChild(document.createElement('i'));
  probe.style.color = `var(${token})`;
  const { color } = getComputedStyle(probe);
  probe.remove();
  return color;
};

export const Read: Story = {
  args: { ...base, mode: 'read', editHref: '/admin/tables/firms/f-1/edit', removeHref: '/admin/tables/firms/f-1/delete' },
  play: async ({ canvasElement }) => {
    const root = await drawn(canvasElement);
    await expect([...root.querySelectorAll('dt')].map((t) => t.textContent)).toEqual(fields.map((f) => f.label));
    await expect(root.querySelector('dd')?.textContent).toBe(rows[0]!['name']);
    await expect(root.querySelectorAll('.adm-bar a')).toHaveLength(2);
    // A long value that begins with a line break keeps it: <pre> drops the one straight after its tag.
    const led = document.createElement('div');
    for (const br of ['\n', '\r\n', '\r']) {
      led.innerHTML = adminRecordReader({ ...base, mode: 'read', row: { ...rows[0]!, note: `${br}Second line` } });
      await expect(led.querySelector('pre')?.textContent).toBe('\nSecond line');
    }
    // With no address to change or delete it, neither is offered.
    await expect(adminRecordReader({ ...base, mode: 'read' })).not.toContain('<a');
  },
};

export const Edit: Story = {
  args: { ...base, mode: 'edit', ...post, refusals: { name: 'Another firm has this name.' } },
  play: async ({ canvasElement }) => {
    const root = await drawn(canvasElement);
    const form = root.querySelector('form')!;
    await expect([...new FormData(form).entries()]).toEqual([['version', '7'], ['name', rows[0]!['name']], ['state', 'on'], ['note', 'Opened in April.\nPays on time.']]);
    // What can't be typed here is still drawn, over the form.
    await expect([...root.querySelectorAll('dt')].map((t) => t.textContent)).toEqual(['Bills', 'Message key', 'Code']);
    const name = root.querySelector('[name=name]')!;
    await expect(name.getAttribute('aria-invalid')).toBe('true');
    await expect(name.getAttribute('aria-describedby')?.split(' ').map((id) => root.getElementById(id)?.textContent)).toEqual(['As it stands on its bills.', 'Another firm has this name.']);
    // Save is filled and the refused box is edged in the warning colour: the plain box's own style does not win over them.
    await expect(getComputedStyle(root.querySelector('.adm-save')!).backgroundColor).toBe(painted(root, '--brand'));
    await expect(getComputedStyle(name).borderTopColor).toBe(painted(root, '--bad'));
    // A row that lacks a value is an error in a form too, never an empty box.
    const { note: _, ...lacking } = rows[0]!;
    await expect(() => adminRecordReader({ ...base, mode: 'edit', ...post, row: lacking })).toThrow('no value for note');
    // Saving must not change a value: line breaks get a box that keeps them. A refusal with no box is still told.
    await expect(adminRecordReader({ ...base, mode: 'edit', ...post, row: { ...rows[0]!, name: 'A\nB' } })).toContain('<textarea id="adm-name"');
    await expect(adminRecordReader({ ...base, mode: 'edit', ...post, refusals: { version: 'Changed meanwhile.' } })).toContain('Changed meanwhile.');
    const add = adminRecordReader({ ...base, mode: 'add', ...post, row: {} });
    await expect(add).toContain('name="code"');
    await expect(() => adminRecordReader({ ...base, mode: 'read', row: { ...rows[0]!, secret: 'sk-1' } })).toThrow('masked');
  },
};

export const Remove: Story = {
  args: { ...base, mode: 'remove', ...post },
  play: async ({ canvasElement }) => {
    const root = await drawn(canvasElement);
    await expect(root.querySelector('.adm-bad')?.textContent).toBe(recordWords.removeAsk);
    await expect(root.querySelectorAll('dt')).toHaveLength(fields.length);
    await expect([...new FormData(root.querySelector('form')!).entries()]).toEqual([['version', '7']]);
    await expect(root.querySelector('form')?.getAttribute('method')).toBe('post');
    const yes = getComputedStyle(root.querySelector('button')!);
    await expect([yes.color, yes.borderTopColor]).toEqual([painted(root, '--bad'), painted(root, '--bad')]);
  },
};
