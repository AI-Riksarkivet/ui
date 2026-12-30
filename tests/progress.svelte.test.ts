// @vitest-environment happy-dom
import { flushSync, mount, unmount } from 'svelte';
import { afterEach, expect, test } from 'vitest';
import { Progress } from '../src/lib/components/progress/index.js';

let shown: Record<string, unknown> | undefined;
afterEach(async () => {
	if (shown) await unmount(shown);
	shown = undefined;
});

test('the blocks that are filled at once wait for each other, and the others for none', () => {
	const props = $state({ value: 25, segments: 8 });
	shown = mount(Progress, { target: document.body, props });
	const delays = () =>
		[...document.querySelectorAll<HTMLElement>('[data-slot=progress-block]')].map(
			({ style }) => style.transitionDelay,
		);
	flushSync(() => (props.value = 75));
	const [first, second, third, fourth, , last, seventh] = delays();
	expect([first, second, seventh]).toEqual(['', '', '']);
	expect(third).toContain('* 0');
	expect(fourth).toContain('0.25');
	expect(last).toContain('0.75');

	flushSync(() => (props.value = 50));
	expect(delays().every((delay) => delay === '')).toBe(true);
});
