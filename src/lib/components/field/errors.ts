/** An error as a validator reports it: a message, or an entry holding one (`{ message }`, as Standard Schema issues
 *  and most form libraries give them). */
export type FieldErrorEntry = string | { message?: string } | null | undefined;

/** The distinct messages of `errors`, in order, blanks dropped. */
export function fieldErrorMessages(errors: FieldErrorEntry | readonly FieldErrorEntry[]): string[] {
	const list = Array.isArray(errors) ? errors : [errors];
	const seen = new Set<string>();
	for (const error of list as readonly FieldErrorEntry[]) {
		const message = typeof error === 'string' ? error : error?.message;
		if (message?.trim()) seen.add(message);
	}
	return [...seen];
}

/** What a field hands its control so the control is named, described and marked invalid by the field's parts. */
export type FieldControlProps = {
	id: string;
	'aria-describedby'?: string;
	'aria-invalid'?: true;
	'aria-required'?: true;
};

/** The control's props from what the field shows: its description and error are named in `aria-describedby`, and an
 *  error marks it `aria-invalid`. */
export function fieldControlProps(
	id: string,
	shown: { description: boolean; error: boolean; required?: boolean },
): FieldControlProps {
	const describedBy = [shown.description && `${id}-description`, shown.error && `${id}-error`]
		.filter(Boolean)
		.join(' ');
	return {
		id,
		...(describedBy ? { 'aria-describedby': describedBy } : {}),
		...(shown.error ? { 'aria-invalid': true as const } : {}),
		...(shown.required ? { 'aria-required': true as const } : {}),
	};
}
