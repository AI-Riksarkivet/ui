// @vitest-environment happy-dom
import { createRawSnippet, flushSync, mount, unmount } from 'svelte';
import { afterEach, describe, expect, test } from 'vitest';
import Field from '../src/lib/components/field/field.svelte';
import { fieldControlProps, fieldErrorMessages } from '../src/lib/components/field/errors.js';

let mounted: ReturnType<typeof mount> | null = null;
afterEach(() => {
	if (mounted) unmount(mounted);
	mounted = null;
	document.body.innerHTML = '';
});

describe('a field', () => {
	test('an error is distinct messages, blanks dropped, whatever shape it comes in', () => {
		expect(fieldErrorMessages(undefined)).toEqual([]);
		expect(fieldErrorMessages('  ')).toEqual([]);
		expect(fieldErrorMessages('Taken.')).toEqual(['Taken.']);
		expect(fieldErrorMessages([{ message: 'A' }, 'A', null, { message: 'B' }])).toEqual(['A', 'B']);
	});

	test('the control is described by what is shown and invalid only with an error', () => {
		expect(fieldControlProps('f', { description: false, error: false })).toEqual({ id: 'f' });
		expect(fieldControlProps('f', { description: true, error: true, required: true })).toEqual({
			id: 'f',
			'aria-describedby': 'f-description f-error',
			'aria-invalid': true,
			'aria-required': true,
		});
	});

	test('its label names the control and its error describes it', () => {
		const input = createRawSnippet((control: () => Record<string, unknown>) => ({
			render: () => {
				const c = control();
				return `<input id="${String(c.id)}" aria-describedby="${String(c['aria-describedby'])}" aria-invalid="${String(c['aria-invalid'])}" />`;
			},
		}));
		mounted = mount(Field, {
			target: document.body,
			props: { id: 'name', label: 'Name', error: 'The name is taken.', children: input },
		});
		flushSync();
		const label = document.querySelector('label')!;
		const field = document.getElementById(label.htmlFor)!;
		expect(field.getAttribute('aria-invalid')).toBe('true');
		const error = document.getElementById(field.getAttribute('aria-describedby')!)!;
		expect(error.getAttribute('role')).toBe('alert');
		expect(error.textContent?.trim()).toBe('The name is taken.');
	});
});
