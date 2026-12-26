/** One thing a person did and how it ended. An app's own entry may hold more, which its `about` snippet draws. */
export interface ActivityEntry {
	readonly id: string;
	/** What was done, in the app's words. */
	readonly label: string;
	/** When, in milliseconds since the epoch. */
	readonly at: number;
	/** `unconfirmed`: nothing answered, or an answer that leaves open whether it was done all the same. */
	readonly outcome: 'succeeded' | 'failed' | 'unconfirmed';
	/** Said of an outcome that is no success in place of its own word, such as "Failed (HTTP 409)". */
	readonly outcomeText?: string;
	/** Why it did not succeed, where that is known. */
	readonly detail?: string;
}

export const OUTCOME_WORDS: Readonly<Record<ActivityEntry['outcome'], string>> = {
	succeeded: 'Succeeded',
	failed: 'Failed',
	unconfirmed: 'Not confirmed',
};

export interface ActivityDay<Entry extends ActivityEntry> {
	readonly key: string;
	readonly heading: string;
	readonly entries: Entry[];
}

/** `entries`, newest first, under the day each was made on, in the reader's time zone: today and yesterday by those
 *  words, an earlier one by its date. */
export function byDay<Entry extends ActivityEntry>(
	entries: readonly Entry[],
	now: number,
): ActivityDay<Entry>[] {
	const today = new Date(now);
	const yesterday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1);
	const days: ActivityDay<Entry>[] = [];
	for (const entry of entries) {
		const date = new Date(entry.at);
		const key = date.toDateString();
		const last = days.at(-1);
		if (last?.key === key) {
			last.entries.push(entry);
			continue;
		}
		const heading =
			key === today.toDateString()
				? 'Today'
				: key === yesterday.toDateString()
					? 'Yesterday'
					: date.toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' });
		days.push({ key, heading, entries: [entry] });
	}
	return days;
}

/** The time of day, under a heading that says the day: in the reader's own locale, on the 24-hour clock the apps' other
 *  times are on. */
export const clockTime = (at: number): string =>
	new Date(at).toLocaleTimeString(undefined, {
		hour: '2-digit',
		minute: '2-digit',
		hourCycle: 'h23',
	});
