import { afterEach, describe, expect, test, vi } from 'vitest';

const from = vi.fn(() => ({ kill: vi.fn() }));
vi.mock('../src/lib/gsap', () => ({ gsap: { from }, reduced: () => false }));

const { enter, stagger } = await import('../src/lib/motion.js');

afterEach(() => from.mockClear());

describe('an entrance', () => {
	test('hides by visibility too unless it must stay reachable while it settles', () => {
		const node = { children: [] } as unknown as HTMLElement;
		enter()(node);
		expect(from).toHaveBeenLastCalledWith(node, expect.objectContaining({ autoAlpha: 0 }));
		enter({ keepVisible: true })(node);
		const opacityOnly = from.mock.lastCall as unknown as [unknown, Record<string, unknown>];
		expect(opacityOnly[1]).toMatchObject({ opacity: 0 });
		expect(opacityOnly[1]).not.toHaveProperty('autoAlpha');
		stagger({ keepVisible: true })(node);
		expect(from).toHaveBeenLastCalledWith(node.children, expect.objectContaining({ opacity: 0 }));
	});
});
