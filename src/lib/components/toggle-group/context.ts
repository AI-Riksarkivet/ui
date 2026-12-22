// Adapted from Baby UI's `toggle-group` (Apache-2.0; see THIRD_PARTY.md in this package).
import { createContext } from 'svelte';
import type { ToggleGroupSize } from './variants.js';

export const [getToggleGroup, setToggleGroup] = createContext<{ readonly size: ToggleGroupSize }>();
