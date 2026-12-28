// @vitest-environment happy-dom
import { createRawSnippet, flushSync, mount, unmount } from 'svelte';
import { afterEach, describe, expect, test } from 'vitest';
import GatedAction from '../src/lib/components/gated-action/gated-action.svelte';

let mounted: ReturnType<typeof mount> | null = null;
afterEach(async () => {
	if (mounted) await unmount(mounted);
	mounted = null;
	document.body.innerHTML = '';
});

describe('an action that is refused', () => {
	test('is one stop for the keyboard, its control, which says why', () => {
		mounted = mount(GatedAction, {
			target: document.body,
			props: {
				allowed: false,
				reason: 'you are not a reviewer of it',
				children: createRawSnippet(() => ({ render: () => '<button>Accept</button>' })),
			},
		});
		flushSync();

		const stops = [...document.querySelectorAll<HTMLElement>('button, [tabindex]')].filter(
			(el) => el.tabIndex >= 0,
		);
		expect(stops.map((el) => el.outerHTML.slice(0, 7))).toEqual(['<button']);
		const said = document.getElementById(stops[0]!.getAttribute('aria-describedby')!);
		expect(said?.textContent).toBe('you are not a reviewer of it');
	});
});
