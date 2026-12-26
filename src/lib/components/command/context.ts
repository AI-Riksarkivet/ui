// Adapted from Baby UI's `command` (https://github.com/kanakkholwal/baby-ui, Apache-2.0; see THIRD_PARTY.md in this
// package): the context its parts share, cut to what the parts kept here read.
import { createContext } from 'svelte';

export type CommandContext = {
	/** Visible rows after filtering, for the live region under the search field. */
	readonly resultCount: number;
	/** What is searched for. */
	readonly search: string;
	/** What the rows are, for that live region: "3 tables available." */
	readonly noun: { one: string; other: string };
	/** What stands where no row does (`Command.Empty`, `Command.Loading`), whose words the live region says. */
	readonly placeholder: HTMLElement | null;
	/** Names that element while it is there; the answer lets go of it. */
	stand(element: HTMLElement): () => void;
};

export const [getCommand, setCommand] = createContext<CommandContext>();
