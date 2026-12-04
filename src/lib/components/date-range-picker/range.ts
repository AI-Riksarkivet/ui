// The picker speaks calendar dates as ISO strings (`2026-12-04`), the shape a URL, a form and a native date input
// already use, so an app needs no date library of its own to hold a range; Bits UI speaks `DateValue`. These convert at
// the edge.
import { type DateValue, parseDate, toCalendarDate } from '@internationalized/date';

/** A range of calendar dates, each end open (`null`) until it is picked. */
export type IsoDateRange = { start: string | null; end: string | null };

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

/** The calendar date an ISO string names, or `undefined` for none, for a malformed string and for a date the calendar
 *  does not have (`2026-02-30`): a range read back from an address may hold anything. */
export function parseIsoDate(value: string | null | undefined): DateValue | undefined {
	if (!value || !ISO_DATE.test(value)) return undefined;
	try {
		return parseDate(value);
	} catch {
		// A day or month out of range (`2026-02-30`): parseDate refuses it.
		return undefined;
	}
}

/** The ISO string of a picked date, or `null` when none is picked. A date with a time keeps only its day. */
export function toIsoDate(value: DateValue | undefined): string | null {
	return value ? toCalendarDate(value).toString() : null;
}
