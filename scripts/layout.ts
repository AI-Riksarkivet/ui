// What a browser's own layout and accessibility tree say of the stories that stand for them, over the built Storybook
// (`storybook-static/`): a name cut in its middle, in every room, a number field in a label, and an activity
// list longer than its room. Exits non-zero on any
// that is wrong. `make layout` builds Storybook first; `bun scripts/layout.ts` runs over the build that is there.
import { chromium } from 'playwright-core';
import { serve } from './storybook.js';

const { server, base } = await serve();
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const wrong: string[] = [];

const open = async (id: string, ready: string): Promise<void> => {
	await page.goto(`${base}/iframe.html?id=${id}&viewMode=story`);
	await page.locator(ready).first().waitFor();
	await page.evaluate(() => document.fonts.ready.then(() => undefined));
};

await open('components-middletruncation--in-every-room', '[data-slot=middle-truncation]');
const names = await page.locator('[data-slot=middle-truncation]').evaluateAll((boxes) =>
	boxes.map((box) => {
		// The width the name takes on a line of its own, in the same font.
		const whole = document.createElement('span');
		whole.style.cssText = 'position:absolute;white-space:pre;visibility:hidden';
		whole.textContent = box.getAttribute('title');
		box.parentElement?.append(whole);
		const natural = whole.getBoundingClientRect().width;
		whole.remove();
		const text = box.querySelector('[data-text]') as HTMLElement;
		const range = document.createRange();
		range.selectNodeContents(text.lastElementChild as Element);
		const end = range.getBoundingClientRect();
		const head = text.childElementCount > 1 ? (text.firstElementChild as HTMLElement) : null;
		const selection = getSelection();
		selection?.selectAllChildren(box);
		const copied = selection?.toString();
		selection?.removeAllRanges();
		const inside = box.getBoundingClientRect();
		return {
			name: box.getAttribute('title'),
			room: box.clientWidth,
			fits: natural <= box.clientWidth + 0.5,
			cut: head !== null && head.scrollWidth > head.clientWidth,
			endCut: end.right > inside.right || end.left < inside.left,
			follows: head === null || Math.abs(head.getBoundingClientRect().right - end.left) < 1,
			copied,
		};
	}),
);
for (const { name, room, fits, cut, endCut, follows, copied } of names) {
	const at = `"${name}" in ${room}px`;
	if (fits && cut) wrong.push(`${at} fits and is cut`);
	if (!fits && !cut) wrong.push(`${at} does not fit and is not cut`);
	if (endCut) wrong.push(`${at} has its end cut`);
	if (!follows) wrong.push(`${at} has its end apart from its start`);
	if (copied !== name) wrong.push(`${at} is copied as ${JSON.stringify(copied)}`);
}
const cdp = await page.context().newCDPSession(page);
const treeOf = async () => (await cdp.send('Accessibility.getFullAXTree')).nodes;
const said = new Set((await treeOf()).map((n) => n.name?.value));
for (const name of new Set(names.map((n) => n.name))) {
	if (!said.has(name)) wrong.push(`"${name}" is not read aloud as one name`);
}
if (!names.some((n) => n.cut) || !names.some((n) => n.fits))
	wrong.push('no story shows a name cut beside one that fits');

await open('components-numberinput--in-a-label', 'input');
const field = (await treeOf()).find((n) => n.role?.value === 'spinbutton');
if (!/^A claim lasts\s+(30\s+)?minutes$/.test(String(field?.name?.value)))
	wrong.push(`the number field in a label is named ${JSON.stringify(field?.name?.value)}`);

await open('components-activitycenter--many-some-long', 'button[aria-label=Activity]');
await page.getByRole('button', { name: 'Activity' }).focus();
await page.keyboard.press('Enter');
const dialog = page.getByRole('dialog', { name: 'Activity' });
await dialog.waitFor();
if (!(await dialog.evaluate((el) => el === document.activeElement)))
	wrong.push('the activity list, opened, has not the focus itself');
await page.keyboard.press('Tab');
await page.keyboard.press('Tab');
await page.keyboard.press('End');
const list = dialog.getByRole('region', { name: 'What was done' });
const scrolled = await list
	.evaluate((el) =>
		Promise.race([
			new Promise<boolean>((done) => {
				if (el.scrollTop > 0) done(true);
				el.addEventListener('scroll', () => done(true), { once: true });
			}),
			new Promise<boolean>((done) => setTimeout(done, 2000, false)),
		]),
	)
	.catch(() => false);
if (!scrolled) wrong.push('the keyboard does not scroll an activity list longer than its room');
if (await dialog.evaluate((el) => el.scrollWidth > el.clientWidth))
	wrong.push('a long activity entry is wider than its list');

await browser.close();
server.close();
for (const line of wrong) console.log(`FAIL ${line}`);
console.log(
	`layout: ${names.length} names, a number field and an activity list, ${wrong.length} wrong`,
);
process.exit(wrong.length > 0 ? 1 : 0);
