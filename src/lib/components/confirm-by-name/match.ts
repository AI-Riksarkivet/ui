/** Whether what was typed names the thing to destroy: exactly, ignoring only whitespace at either end. Case and
 *  inner spacing count, so a near-miss never arms the action. */
export function namesMatch(typed: string, expected: string): boolean {
	return expected.length > 0 && typed.trim() === expected;
}
