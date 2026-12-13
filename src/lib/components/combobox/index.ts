import Empty from '../command/command-empty.svelte';
import Group from '../command/command-group.svelte';
import Input from '../command/command-input.svelte';
import Item from '../command/command-item.svelte';
import List from '../command/command-list.svelte';
import Loading from '../command/command-loading.svelte';
import Separator from '../command/command-separator.svelte';
import Root from './combobox.svelte';
import Content from './combobox-content.svelte';
import Trigger from './combobox-trigger.svelte';

// The combobox's own parts, and the command's rows under the combobox's names, so one import builds the whole.
export {
	Root,
	Trigger,
	Content,
	Input,
	List,
	Empty,
	Loading,
	Group,
	Item,
	Separator,
	//
	Root as Combobox,
	Trigger as ComboboxTrigger,
	Content as ComboboxContent,
	Input as ComboboxInput,
	List as ComboboxList,
	Empty as ComboboxEmpty,
	Loading as ComboboxLoading,
	Group as ComboboxGroup,
	Item as ComboboxItem,
	Separator as ComboboxSeparator,
};
export { combobox, type ComboboxSize } from './variants.js';
