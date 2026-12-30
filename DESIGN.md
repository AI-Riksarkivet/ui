# Design

This is the design system in words: what it looks like, what each token is for, and the rules a change to it must keep.
It is written from `src/lib/styles/tokens.css`, `src/lib/styles/themes.css` and the components as they are. Where this
document and the CSS disagree, the CSS is what ships and this document is wrong: fix one of them in the same change.

## Principles

- **Quiet surfaces, one loud colour.** Pages are near-neutral; the accent marks the one primary action and what is
  chosen, and every other control is a tint of the text. Status colours appear only where there is a status.
- **Hierarchy from size and colour, then one step of weight.** Text is regular; what names or acts (a title, a button,
  a tab, a label, a column head) is medium. Nothing here is bolder.
- **Soft corners that grow with the thing.** A mark 2px, a checkbox 3px, a small control 4px, a control 6px, a panel
  8px. Fully round is for badges, dots, avatars and switches, never for a button.
- **Flat until it floats.** Containers are told apart by their background step and a hairline, not by shadows. Only what
  floats over the page (a dialog, a popover, a menu, a floating panel) casts a shadow, and there is one shadow.
- **Colour is the person's.** Six themes ship, and a person may pick an accent of their own. Every colour on the page
  derives from a few seeds, so a choice restyles everything, the mark included.
- **Readable first.** Every text and control pair meets WCAG 2.2 AA in every theme and mode, and a chosen accent is
  corrected until it does.
- **Motion is short and optional.** It explains a change; it never decorates. Reduced motion turns it off.

## Geometry

`--radius` is `6px`, the corner of a control. Every step of the scale is a multiple of it, so one value rounds or
squares the whole system:

| Utility                                     | Radius | For                                                                            |
| ------------------------------------------- | ------ | ------------------------------------------------------------------------------ |
| `rounded-2xs`                               | 2px    | A class mark, a tooltip's arrow                                                |
| `rounded-xs`                                | 3px    | A checkbox, a chip, a key, a class mark's number, a button in a field          |
| `rounded-sm`                                | 4px    | A small control (`xs`, `sm`), a menu's row, a tab, a tooltip, a toast's button |
| `rounded-md`                                | 6px    | A button, a field, a message, a code block                                     |
| `rounded-lg`                                | 8px    | A card, a table's frame, a dialog, a popover, a menu, a toast, a dock's panel  |
| `rounded-xl`                                | 10px   | A larger panel a screen draws                                                  |
| `rounded-2xl`, `rounded-3xl`, `rounded-4xl` | 12px   | The largest                                                                    |
| `rounded-full`                              | round  | Badges, dots, avatars, a switch, a slider, the line under a tab                |

What lies inside a rounded thing takes the outer corner less the gap between them: a menu's 4px rows stand 4px inside
its 8px corner, a chosen segment's 4px block 2px inside its 6px track. What fills its container from edge to edge (a
table's row, a list row, a tree's row) and a sheet, which lies against the window, have no corners of their own. A small
picture in a row takes 3px, one on a card the card's corners. A dock's panels are cards of 8px, 6px apart.

What a panel shows stands out from what is round it. No line runs under a dock's tabs: the one in front stands over a
line of the accent as wide as its name, and only where its group holds others to tell it from. Tabs that do not fit are
scrolled, and the strip fades at the edge they lie past. A panel's own controls (each tab's close, and those at the
strip's end) keep their place and are reached by Tab, and are seen with the pointer over the panel or the keyboard's
focus in it, while a menu one of them opened is open, and always where nothing can hover.

## Type

- **Families.** IBM Plex Sans for text (`font-sans`), IBM Plex Mono for code, ids and figures that must align
  (`font-mono`), both self-hosted from `@fontsource` and imported by `@ui-kit/core/styles.css`. Fallbacks are the
  system's sans and monospace.
- **Three weights.** Text is 400. What names or acts is 500 (`font-medium`): the label of a button, a tab, a field or a
  badge, a column head, a title. `font-semibold` and every heavier utility resolve to 600, the heaviest face loaded, and
  `font-synthesis-weight: none` keeps the browser from inventing one. `<strong>` and `<b>` are 500 in the foreground
  colour. The mono face is loaded at 400 alone.
- **The scale.** Data sizes stay dense; headings take a few large steps with tight leading and negative tracking.

| Token       | Size      | Line height | Tracking |
| ----------- | --------- | ----------- | -------- |
| `text-xs`   | 0.75rem   | 1rem        |          |
| `text-sm`   | 0.875rem  | 1.25rem     |          |
| `text-base` | 1rem      | 1.5rem      |          |
| `text-lg`   | 1.1875rem | 1.3         | -0.01em  |
| `text-xl`   | 1.5rem    | 1.15        | -0.018em |
| `text-2xl`  | 2rem      | 1.05        | -0.028em |
| `text-3xl`  | 2.75rem   | 1           | -0.034em |
| `text-4xl`  | 3.5rem    | 0.98        | -0.04em  |

- **Controls speak in sentence case.** The labels of buttons (a hold-to-confirm, a toast's action and cancel, a file
  field's button, a state strip's toggles and the rainbow button included), of tabs (a dock's tabs included), of
  inputs (a `Field`'s label, which the date-range picker's fields share: `text-xs`, medium, in the foreground) and every
  column head of a table are sentence case, never transformed, at the text step, `text-sm`
  (0.875rem). Something compact follows its own text rather than the step: a compact control's label (a button's or a
  hold-to-confirm's `xs`) takes `text-xs`, the one compact exception among buttons, and a compact table's column heads
  follow its cells (a diff table's, whose cells are `text-xs`, are `text-xs`). A state strip's toggle names its state
  in `text-xs`, muted, a caption over its count.
- **Every column head of a table is one case**, a sortable one included: its button inherits the head's size and sets
  no case of its own. A head's words stay muted whether its column is sorted or not, so a head never reads as a cell;
  the sorted column is told by its chevron alone, in the foreground.
- **A ghost button rests muted.** It has no fill and no edge, so at rest its label is `--muted-foreground`, which tells
  it from body text; hovered, focused or open (`aria-expanded`) it takes the foreground on the `--control` tint. Disabled,
  its words fade to 70% and it has no band, the one variant without: beside ghosts at rest a band would make the button
  that cannot be pressed the most visible of its row. An icon-only ghost's icon follows the same colours. A toast's
  cancel is drawn the same way.
- **Nothing is set in capitals.** What heads a group (a field set's legend, a menu's label, a command group's heading, a
  sidebar's group label, a code block's title) is told from what it heads by its size and colour: `text-xs`, medium and
  muted, in sentence case. A calendar's weekday heads are the same, regular. A badge's words are written as they are, at
  `text-xs`, and a diff table's row head is the row's own text, in the cells' mono.
- **Headings** (`h1` to `h4`) are medium and balance their lines.

## Colour

### Seeds

A theme sets only seeds, on `[data-theme]` on `<html>`:

| Seed                                      | What it sets                                                                                    |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `--tone-h`, `--tone-c`                    | The hue and chroma the neutrals are tinted with                                                 |
| `--accent-h`                              | The accent's hue                                                                                |
| `--tint-h`                                | The hue of the quiet tints: a chosen toggle, a hovered row (optional; the accent's otherwise)   |
| `--accent-c-light`, `--accent-c-dark`     | The accent's chroma in each mode                                                                |
| `--accent-l-light`, `--accent-l-dark`     | The accent's lightness in each mode                                                             |
| `--on-accent-light`, `--on-accent-dark`   | The text drawn on the accent (optional; near-white or near-black in the accent's hue otherwise) |
| `--muted-fg-l-light`, `--muted-fg-l-dark` | The secondary text's lightness in each mode (optional; 0.46 and 0.74 otherwise)                 |

The mode (`.dark` on `<html>`, light otherwise) picks one of each pair (`--accent-l`, `--accent-c`, `--on-accent`) and
sets `--ramp-dir` (1 in light, -1 in dark), the direction "one step away from the page" moves. An element carrying
`.dark` (or `.light`) and a `data-theme` inside a page of another mode or theme derives every token again from its own
seeds, so a panel in another appearance paints whole.

### What is derived

Every other colour token is computed from the seeds in OKLCH:

- **Surfaces**: `--background` (the page), `--card` (a raised surface), `--popover` (what floats), `--muted` (a quiet
  band), `--sidebar`, each a fixed lightness tinted by `--tone-c`, and `--input` (a field's fill, the card's).
- **Text**: `--foreground`, `--muted-foreground` (secondary text, at L 0.46 in light and 0.74 in dark unless the theme
  sets `--muted-fg-l-*`, so it clears 4.5:1 on every surface it is drawn on, a hovered row and a tint included).
- **The accent family**: `--primary` (the accent itself), `--primary-foreground` (`--on-accent`), `--primary-hover`
  (one step away from the page), `--secondary` and `--secondary-foreground` (what is chosen: a soft tint of the accent
  and the text on it), `--secondary-hover`, `--accent` (the hover surface of a row or item, a faint tint), `--ring` (the
  focus ring, the accent), `--sidebar-accent` (an open row of the sidebar).
- **The control's tint**: `--control` and `--control-hover`, the text's own colour at 7% and 12% (9% and 15% in dark), so
  a second button reads as one on any surface it stands on.
- **Lines**: `--border` (a hairline between things, 10% of the foreground), `--border-strong` (an outline button's and a
  disabled field's), and `--field-line`, the 3:1 edge a field needs to be found (WCAG 2.2 § 1.4.11).
- **Status**, fixed hues, not derived from the accent: `--destructive` (and `--destructive-ink`, the destructive colour
  as text on the page and on its own tint), `--success`, `--warning` (and `--warning-ink`, likewise), each with its
  foreground. Each pair is 4.5:1 or better, and each colour is 3:1 or better as a mark on every surface. `--warning` is a
  mark's colour and a tint's, never a word's: a warning's words are in `--warning-ink`.
- **The block ramp**: `--block-1` to `--block-5`, five steps of the accent walking from the page toward it (lighter
  steps in light mode, darker in dark), each with a small hue shift; `--block-4` is `--primary`.
- **The shadow tint**: `--shadow-tint`, a dark neutral in the surfaces' hue, which the shadows and the scrim are made
  from.

Every token is exposed to Tailwind as a colour (`bg-card`, `text-muted-foreground`, `border-field-line`,
`bg-block-3`, `bg-scrim`, …).

### The shipped themes

| Theme           | Surfaces                         | Accent                                                                                         |
| --------------- | -------------------------------- | ---------------------------------------------------------------------------------------------- |
| `ink` (default) | Neutral greys                    | Blue-violet                                                                                    |
| `fjord`         | Cool blue-grey                   | Sea-glass teal                                                                                 |
| `paper`         | Warm paper                       | Sealing-wax red; secondary text further from the page (L 0.40 light, 0.80 dark)                |
| `ember`         | Cream; a warm near-black in dark | Burnt orange; its quiet tints are cream, since an orange's tint is a pink                      |
| `moss`          | Green-grey                       | Forest green                                                                                   |
| `contrast`      | Pure black and white             | Saturated blue; also sets the surfaces, secondary text and lines a hue cannot reach (7:1 text) |

Every shipped accent is in the sRGB gamut at both lightnesses. Measured in Chromium on 2026-12-22, each token resolved by
the browser and composited on an sRGB canvas, every pair below passes in every theme and mode (the least value across the
six themes is given; "every surface" is the page, a card, what floats, a quiet band and the sidebar):

| Pair                                                                 | Light | Dark  | Floor |
| -------------------------------------------------------------------- | ----- | ----- | ----- |
| Text on the page                                                     | 16.64 | 16.90 | 4.5   |
| Muted text on the page                                               | 6.48  | 8.39  | 4.5   |
| Muted text on every surface, a disabled button's included            | 5.97  | 7.24  | 4.5   |
| A disabled ghost button's text on every surface                      | 3.13  | 4.24  | none  |
| Muted text on a hovered row (`--accent`)                             | 5.72  | 6.06  | 4.5   |
| Muted text on a tint (`--secondary`, `--sidebar-accent`, accent 10%) | 5.16  | 5.64  | 4.5   |
| Muted text in a field (`--input`)                                    | 6.90  | 7.86  | 4.5   |
| Text on the primary button                                           | 6.78  | 8.02  | 4.5   |
| Text on a second button, hovered, on every surface                   | 11.85 | 9.52  | 4.5   |
| Muted text on a second button, hovered, on every surface             | 4.66  | 4.72  | 4.5   |
| Text on what is chosen (`--secondary`)                               | 10.78 | 10.61 | 4.5   |
| Text on a badge's or a message's tint                                | 11.01 | 10.02 | 4.5   |
| Accent as text on the page                                           | 6.43  | 7.95  | 4.5   |
| Accent as text on its own 10% tint over any surface or tint          | 4.54  | 4.58  | 4.5   |
| Destructive text on the page                                         | 6.95  | 8.84  | 4.5   |
| Destructive text on its own tint                                     | 5.22  | 6.38  | 4.5   |
| Warning text on every surface                                        | 5.88  | 9.77  | 4.5   |
| Warning text on its own tint                                         | 5.30  | 8.00  | 4.5   |
| A field's edge on every surface                                      | 3.18  | 3.27  | 3     |
| A status mark on every surface                                       | 3.12  | 6.20  | 3     |
| The focus ring on every surface                                      | 5.88  | 6.86  | 3     |
| A chosen segment's edge, on its tint and on the strip                | 3.38  | 3.77  | 3     |
| An armed destructive hold-to-confirm's edge, on its tint             | 4.21  | 5.18  | 3     |
| A split handle's grip at rest, on the page and either pane           | 3.18  | 3.27  | 3     |
| A split handle's line and grip on its focus fill                     | 6.78  | 8.02  | 3     |

### A custom accent

A person may pick any colour as the accent (`AccentDialog`). It is kept as one strict `#rrggbb` and never as CSS; the
seeds it amounts to are derived on the page (`appearance.ts`) and set inline on `<html>`:

1. The hue is the chosen hue. A grey keeps a trace of chroma (0.02) so its tints still read as tints.
2. The surfaces it must read on are **measured** from the tokens of the active theme, in light and in dark, by a hidden
   probe: `--background`, `--card`, `--popover`, `--muted`, `--accent`, `--secondary`, `--sidebar`, `--sidebar-accent`,
   `--input`, plus the accent's own 10% tint over each (a selected chip is the accent at a tenth over its surface).
3. In each mode the chosen lightness is kept when every pair reads. Otherwise it is clamped, darker in light mode and
   lighter in dark, in steps of 0.0025, until the accent reads at 4.58:1 (AA's 4.5 plus room for the browser rounding a
   channel the other way) as text on the worst surface and tint, and the text on it (near-white or near-black,
   whichever reads better at rest and hovered) reads at 4.58:1 too. Chroma follows the sRGB gamut at each lightness.
4. The surfaces are measured again with the derived chroma until nothing moves.

Measured across the six themes with deliberately hard picks (`#ff00ff`, `#ffe94d`, `#888888`, `#0000ff`, `#000000`,
`#ffffff`, `#ff7000`), the corrected accent's least contrast as text was 4.58 in light (on `--sidebar-accent` under a 10%
tint) and 4.58 in dark (on `--secondary` under a 10% tint); the text on the accent was at least 6.75 in light and 7.57 in
dark. Black as the accent, in dark mode, is lifted until it reads (4.60); white in light mode is darkened (4.58).

## Surfaces and borders

Containers are told apart by their background step: page (`bg-background`), raised (`bg-card`, with a hairline round
it), quiet band (`bg-muted`). `* { border-color: var(--border) }` is the default, so a bare `border` is the hairline. A
control says by its surface what may be done with it:

- **An edge says write here.** A field that is typed in (an input, a text area, a date range), a checkbox and a radio are
  filled as a card is with `--field-line` all round, since an empty one has nothing else to be found by: darker under the
  pointer, two pixels of the accent with the focus, the destructive colour where the value is refused.
- **A tint of the text says press here.** A second button and what opens a list (a `Select`'s or a `Combobox`'s trigger)
  are `--control` with no edge: WCAG asks 3:1 of what identifies a control, which is its label or its value and chevron.
  A list's trigger takes the field's accent edge with the focus and while its list is open.
- **A tint of the accent says chosen.** A pressed toggle, an open row, a chosen segment and a chosen card are
  `--secondary`. Where the choice lies among its neighbours an accent mark of 3:1 or better says so too: a chosen segment
  and a chosen card have an edge of the accent, an open row a 2px bar at its start, and a sidebar's open row, which has an
  icon, that icon in the accent. A row with corners of its own draws the bar with `active-mark`, inside them; a row that
  fills its container from edge to edge draws it as an inset shadow.
- **A hairline says one of several.** An outline button is an option of a set (`--border-strong`), until it is chosen.

What fields share is written once, in `src/lib/utils/field.ts` (`fieldSurface`, `listSurface`, `fieldSize`,
`fieldFocus`, `fieldOpen`), and a card's look in `cardVariants` (`interactive`, `selected`), so a link or a button that is
a card takes it.

## Elevation

One shadow for what floats, `--shadow-elevated`: a 1px edge, a small close layer and a wide soft one straight below, in
the surfaces' own dark neutral, stronger in dark. `shadow`, `shadow-md` to `shadow-2xl` and `shadow-float` are all that
one. `shadow-xs` and `shadow-sm` are `--shadow-raised`, a pixel down, for the thumb of a switch or a slider;
`shadow-2xs` is `none`. A modal dims the page with `--scrim`, the shadow's tint at 42% (light) or 62%
(dark). A card is a surface, not a raised box. What floats keeps 8px from the window's edge, so no corner of it is cut.

## Motion

| Token              | Value                                |
| ------------------ | ------------------------------------ |
| `--duration-fast`  | 120ms (hover, press, colour changes) |
| `--duration-base`  | 180ms                                |
| `--duration-slow`  | 260ms (sheets, the odometer)         |
| `--ease-ui-out`    | `cubic-bezier(0.16, 1, 0.3, 1)`      |
| `--ease-ui-in-out` | `cubic-bezier(0.77, 0, 0.175, 1)`    |
| `--ease-drawer`    | `cubic-bezier(0.32, 0.72, 0, 1)`     |

Under `prefers-reduced-motion: reduce` the three durations are 0ms, so anything that reads the tokens stops moving;
components also write `motion-reduce:` utilities where a transition is not token-driven. A theme or mode switch
repaints at once: `.appearance-switching` suppresses every transition for two frames. The GSAP attachments in
`@ui-kit/core/motion` check reduced motion themselves. `enter` and `stagger` fade with `autoAlpha`, which holds `visibility: hidden` until
the tween ends; `keepVisible` fades opacity alone, for a region that must stay in the accessibility tree while it
settles (a page's main content).

## The block mark and the block meter

The block motif is a row of small squares stepping through the accent's ramp (`--block-1` … `--block-5`), so it takes
whatever colour the person chose.

- **`BlockMark`** is a product's mark: up to five blocks, `sm`/`md`/`lg`. It is decoration (`aria-hidden`) unless it is
  given a `label`, which makes it an image. A product's name beside it is the consumer's text, `text-sm` and medium.
- **`Progress`** is the block meter: a row of `segments` squares (16 by default), filled from the start along the
  ramp so a full meter shows the whole ramp; unfilled blocks are `--field-line` at 22%. Bits UI keeps the
  `progressbar` role and its values; the blocks are decoration on it.

## The state strip

`StateStrip` is a row of counts, one per state, each a toggle button (`aria-pressed`) that filters by its state. Each
state has a block in the ramp, spread from `--block-1` to `--block-5` across the states, and a bar under the row gives
each its share of the whole in the same blocks. A pressed toggle is a tint with an edge of the accent. A toggle's visible label names its state in sentence case, `text-xs`
and muted (the pressed one's in the secondary text), a caption over the count. A count rolls to its new value with `RollingDigits` and stands still
under reduced motion. `bar={false}` leaves the bar out where the counts alone are the point (a single-choice filter
row over a log).

At `size="sm"` it is one line of a toolbar: each toggle its mark, its name and its count on the control height, and no
bar. There an item may carry a `tone`, the status its rows are marked with, so the strip and the rows it filters say a
state with one mark.

## The class mark and the status mark

- **`ClassMark`** is a small square, its corners softened, in a class's own colour, the one colour in the package that is not a token: only
  the caller knows it, so it is given as `#rgb` or `#rrggbb` (anything else is a `TypeError`). With a `number` (a
  track's, say) it widens to carry it in tabular figures, in black or white, whichever has the higher contrast with
  the colour (`inkOn`); the better of the two is never under √21 ≈ 4.58:1, so the number reads at AA on any colour.
  Without a colour it is the mark of no class, an empty square with a dashed edge in `--muted-foreground`. It is
  decoration (`aria-hidden`) unless it is given a `label`, which makes it an image of that name.
- **`StatusMark`** is the badge's dot standing alone: `neutral` (`--muted-foreground`), `accent`
  (`--primary`), `success`, `warning`, `destructive`, in `sm`, `md` or `lg`, each 3:1 or better on every surface.
  A colour says nothing to a person who cannot see it, so its `label` is a visually hidden word beside it; without one
  it is decoration (`aria-hidden`), for a caller that says the status in words elsewhere.
- A class is a square and a status is a dot, so neither is taken for the other.

## Component conventions

- **One directory per component** under `src/lib/components/<name>/`, its parts in their own `.svelte` files, an
  `index.ts` that exports them (both as `Root`/`Trigger`/… and as prefixed names), and a subpath export
  `@ui-kit/core/<name>` in `package.json`. Subpaths are the canonical import; the root barrel is a short
  convenience list.
- **`data-slot`.** Every rendered part carries `data-slot="<component>-<part>"`, so a consumer can target a part
  without a class of its own and tests can find it.
- **`tv()` and `cn()`.** Variants are declared with `tailwind-variants` (`tv({ base, variants, defaultVariants })`)
  and exported (`buttonVariants`), so a link or a Bits UI trigger can take a button's look. A caller's `class` is
  merged last with `cn()` (`clsx` + `tailwind-merge`), so it wins over the component's own utilities.
- **Variants and sizes.** Buttons: `default` (the one primary action of a view), `secondary` (every other button),
  `ghost` (a toolbar's, an icon's), `outline` (an option of a set), `destructive`, `link`; sizes `xs`, `sm`, `default`,
  `lg` and the square `icon`, `icon-xs`, `icon-sm`, `icon-lg`. A pressed toggle (`aria-pressed`) takes the chosen look
  whatever its variant, so a caller never swaps variants to say it is on. Badges: `default`, `secondary`, `outline`,
  `destructive`, `success`, `warning`, each with a dot of its tone. New components reuse these names before inventing
  others.
- **One size word to a line.** A field's heights are the buttons': `xs` (24px) in a panel's toolbar or a table's head,
  `sm` (28px) in a popover or a side pane, the default (32px) on a page. What stands on one line takes one of them.
- **Bits UI for behaviour.** Anything with focus management, a portal, a roving tabindex or a dismissable layer is
  built on a Bits UI primitive, which owns its keyboard and ARIA behaviour.
- **Props, not mirrors.** A control whose truth may live in the caller's prop offers a change callback
  (`onValueChange`, `onCheckedChange`) beside its bindable value, so the caller never mirrors a prop into state.
- **No app state.** A component never fetches, never imports an API client, and never reads a route. What it needs
  comes in as props, snippets and callbacks.

## Accessibility

- **Contrast floors**: 4.5:1 for text and for text on a filled control; 3:1 for a control's edge, the focus ring and a
  status mark. Every shipped theme meets them in both modes, `contrast` meets 7:1 for text, and a custom accent is
  corrected to meet them (see Colour).
- **Disabled** is a quiet band with muted text (`bg-muted`, `text-muted-foreground`), never the control faded: a faded
  control at 45% opacity measures as low as 2.1:1. It is not exempted from the floors here, though WCAG exempts it, because a
  person still reads what they cannot press.
- **Focus** is always visible: a 2px ring in `--ring` (the accent) with a 1px offset in the page colour
  (`focus-visible:ring-2 ring-offset-1`), or the destructive colour on a destructive control. Never remove an outline
  without putting the ring in its place. A menu or a popover opened by the pointer holds the focus itself until a key
  reaches one of its rows or controls, and is not framed for it: the row's highlight or the control's ring says it then.
  A popover closed by a press outside leaves the focus to what was pressed; closed any other way, its trigger has it.
- **Keyboard**: everything a pointer can do, a keyboard can. Menus, selects, tabs, dialogs, sheets, tooltips and the
  date-range picker get their keys from Bits UI.
- **A date range** (`DateRangePicker`) is two dates typed in segments (arrows step a segment and move between them,
  digits fill it) or picked from a calendar its button opens (arrows move by day, PageUp and PageDown by month, Enter
  picks, Escape closes); it takes and gives ISO dates, either end may stand alone, and its clear button empties both.
- **What hangs from a control unfolds from it**: a menu and a popover open from the edge nearest to their trigger
  (`unfolds`, `src/lib/styles/unfolds.css`) in `--duration-slow`, and fold back in `--duration-fast`. A checkbox's tick is
  drawn, a switch's thumb gives while it is pressed, and a meter's blocks fill one after the other.
- **Motion follows what Bits UI marks**: an overlay's enter and exit are written against the `data-state` it sets
  (`open`, `closed`, and a tooltip's `delayed-open` and `instant-open`), never a `data-open` or `data-closed` it does not.
- **A sidebar row's icon** is what the row leads with (its first child): 20px drawn with a 1.5 stroke, which puts a 24px
  grid's straight lines on whole pixels where 16px puts them between two. It is muted at rest, so the names are read
  first, takes the row's own colour under the pointer and the accent when the row is open. A small row (`sm`) keeps 16px,
  and an icon further in keeps its own colour.
- **An app controls a sidebar row's tooltip** through `tooltipOpen` (bindable) and `tooltipProps` (`disabled`,
  `onOpenChange`, `delayDuration`) on `Sidebar.MenuButton`.
- **A table row that opens stays a table row.** It never takes a role of its own (a `button` role would make its
  cells, and any link or field in them, one flat name, and take the row out of the table). It opens from a real
  button in its first cell, visually hidden and named `Open <the first column's value>` (`rowLabel` names it
  otherwise); when that button has the keyboard, a 2px `--ring` outline is drawn inside the whole row. A pointer click
  anywhere on the row opens it too, as a convenience, but for one that ends the selecting of its text or carries a
  modifier key, which is the browser's (`isPlainClick`): what a row says can be copied.
- **A row's activation never fires from an inner control.** A click on a link, a button, a field or a label inside a
  clickable row is that control's alone, and the control never stops its own click to get there (a client-side router
  reads a link's click where it bubbles to).
- **The sidebar at phone width** is a sheet with a title row on screen and its own close button, so it closes without
  the scrim or a key. It opens with focus on its first row (the close button is one Shift+Tab back, and stays first in
  the reading order, as on screen) and gives focus back to its trigger when it closes. Its rows carry no tooltip there
  (it would never show, and its Escape handler would take the key the sheet closes on), and its title, description and
  close label are the app's (`mobileTitle`, `mobileDescription`, `mobileCloseLabel` on `Sidebar.Root`). It folds at
  `SHELL_COLLAPSE_BREAKPOINT` (1024px), which `IsMobile` asks about by default, so an app's top bar folds with it.
- **A select says what it holds**: its trigger is named by its label and the value it shows ("Sort by Created"), so
  the name holds the visible text (WCAG 2.5.3); given an `id` and no `ariaLabel`, a `Field`'s label names it instead, and
  a disabled option carries `aria-disabled="true"` (Bits UI marks it only with `data-disabled`). An option may stand for
  none of them under an empty value ("Any class"): it shows as any chosen one does, and the placeholder, muted, stands
  only where no option holds the value.
- **Hold to confirm** (`HoldToConfirm`) fires a destructive action only after a press held for its duration (pointer,
  Space or Enter) **or two presses**, the first of which arms it for a few seconds: the second path is what a screen
  reader in browse mode, voice control or a switch can send. Its accessible name says both ("Clear — hold, or press
  twice"), and arming and the outcome are announced. The app's words are used as written and never translated: while
  armed the name is "<armedLabel> — <label>", or the app's own `armedName`, and `howTo` replaces "hold, or press twice".
- **Destroying by name** (`ConfirmByName`) asks for the name of what goes, typed into a labelled field; its action is
  armed only while the field holds the name exactly and is disarmed by any edit after, Enter confirms once armed, and
  a refusal is shown beside the field (`role="alert"`) with the dialog left open. Used where a hold or two presses is
  too cheap for what cannot come back.
- **Gated actions** (`GatedAction`) are shown disabled with their reason, never hidden: the control stays
  focusable with `aria-disabled` and its click and Enter or Space blocked, and the reason is its tooltip on hover and
  focus and its accessible description. A button inside draws its own disabled look; anything else is faded, once.
- **A split's handle** (`ResizableSplit`) is a button found by a short grip in `--field-line`, the control edge, on the
  hairline between the panes, so a consumer draws no edge of its own there; hovered or dragged both turn to the
  foreground, and with the keyboard the whole bar is filled with `--ring`, the line and grip on it in
  `--primary-foreground`. Arrows move it, a double-click resets it.
- **A tree** (`FileTree`) is one tab stop (the selected row, else the first): Up and Down move, Right opens a folder
  or moves into it, Left closes it or goes to its parent, Home and End jump, Enter and Space activate. A row with an
  `href` is a link in the treeitem role (the navigation treeview): it is followed as any link is, and the page it is
  marks the row `aria-current="page"`. A folder whose children are still loading says so on a line of its own and is
  `aria-busy`. Rows ease in as they mount and folders open by their height, both stopped under reduced motion.
- **A colour** (`ColorPicker`, a square of the colour that opens the panel; `ColorPanel`, the panel alone) is chosen five
  ways, each named and each reached by the keyboard: from ready colours, a set of radios named by what they stand for
  rather than by their hex; in an area of saturation across and brightness up, a slider of two directions whose value
  text says both (the arrows move by 1, with Shift by 10); along a track of hues; as a hex typed or pasted, taken once it
  is whole, and said to be invalid while it is not a colour; and off the screen where the browser has an eyedropper. It
  applies as it moves, so what holds it offers the way back. An opacity is there only where the caller gives one. A
  square that stands for things of several colours shows them side by side, and its panel marks none of them as chosen. A
  square that is disabled keeps its colour whole.
- **A toggle group** (`ToggleGroup`) is one choice of a few, all on show (gallery or list, whose items): a radio group,
  one option always chosen, the chosen one a block of the accent's tint and edge that slides to the next. A choice
  that shows a panel of its own is `Tabs`; one of many, or one whose options are not known when the page is made, is a
  `Select`.
- **A search field** (`SearchInput`) narrows what is on the page as it is typed. Its clear button is there while there
  is something to clear and gives the focus back to the field; Escape clears it, and in an empty field Escape is left to
  what holds the field.
- **A number field** (`NumberInput`) is typed in, moved by a step with the arrow keys, or with the two buttons at its end,
  which go on while held and turn off at its limits. It is as wide as its longest number and the buttons, never the form.
  The wheel scrolls the page and never changes it.
- **A name cut in its middle** (`MiddleTruncation`) keeps its end where it does not fit, for names of one kind that differ
  there: a year, a page, a number. Its whole text is its tooltip. A name that starts with what tells it apart is cut at
  its end, as text is (`truncate`).
- **A table that is reading** says which reading it is: `loading` (nothing read yet) is skeleton rows of uneven
  lengths; `refreshing` (the rows on screen are read again) keeps the rows under a moving line that appears only when
  the read is slow enough to notice. Both set `aria-busy`.
- **A combobox** (`Combobox`) is a field-like button in the combobox role, named by the app (`aria-label`), whose popup
  holds a search field over a listbox of rows. **A command palette** (`Command.Dialog`) is the same command in a
  dialog, named and described for a screen reader by visually hidden text. A command's search says how many rows
  match once typing settles, or, where none does, the words shown in their place: what was searched for, or the app's
  own (`Empty`). `Empty` and `Loading` sit beside the listbox, since a listbox may hold only rows.
- **A chip that is pressed** (`ChipButton`) is a button named by its whole label, which is cut with an ellipsis at its
  max width only on screen. Selected it takes the accent's solid fill and `aria-current`. Its fills are opaque (the
  accent tone is the accent mixed into the page colour), so it reads the same over a picture or a canvas. Its height
  and font size are the caller's; its horizontal padding is `CHIP_PADDING_X` pixels a side, so a caller can measure a
  chip before it is drawn. `focusable={false}` is for a pointer-only overlay whose keyboard route is elsewhere: a
  press never moves focus and Tab never stops on it.
- **A list row** (`ListRow`) is a button that owns no scrolling and no keys, so a virtualized list places and sizes
  it. Selected it takes the table's selected row and a 2px accent bar at its start. With the keyboard its ring is drawn
  inside it. It says it is selected in one of three ways (`selection`): as an `option` of the caller's listbox
  (`aria-selected`), as the `current` row of a plain list (`aria-current`), or as one of many `pressed`
  (`aria-pressed`). Its secondary text is a line given as a string, or several lines as a snippet whose every top-level
  element is a line, each cut with an ellipsis on its own and keeping the caller's attributes. A row whose item has no
  name of its own is `unnamed`: the label says what stands in for the name in the secondary text's colour (never
  italic: only the upright face is loaded, and a synthesised slant is as false as a synthesised bold).
- **A message in the page** (`Alert`) is announced by its occasion, not its tone (`live`): a state that stands on the
  page once a read lands is `polite` (`role="status"`, the default), whatever its tone; the outcome of something the
  reader just did, a refusal above all, is `assertive` (`role="alert"`). The tone is an edge all round and a tint, and the
  text stays the foreground, so every tone reads at AA. Dismissed, it folds its row shut.
- **Nothing here** (`Empty`) is plain markup: its media is `aria-hidden`, its title and description carry the meaning,
  and a page that needs the title as a heading puts one inside it.
- **A key** (`Kbd`) is a cap beside what it does, one key or chord a cap; a control says its key in its tooltip, never
  in its label.
- **A wait** (`Spinner`) is a `status` region that mounts empty and is given its words a frame later ("Loading
  members"), visible with `showLabel` and visually hidden otherwise: a screen reader announces text that changes in a
  live region it already knows, and reads neither a region inserted already full nor its `aria-label` reliably. Under
  reduced motion it turns slowly rather than stopping, which would read as a hang.
- **A field** (`Field`) wires its label, description and error to the control by id: the control is drawn from a
  snippet given `id`, `aria-describedby` and `aria-invalid`, so the label names it, the description and the error
  describe it, and the error (`role="alert"`) is read as it appears. The description and the error are body text
  (13 px). A placeholder is never the label.
- **A diff** (`DiffTable`) is a table whose rows are headed by their field, each row's kind said in words as well as by
  its sign and tint (added, removed, changed, a change read as "before, now after"). Read-only unless `selectable`,
  which gives each row a named checkbox and the table an Apply.
- **A breadcrumb** (`Breadcrumb`) is a named `nav` landmark over a list; the current page is text with
  `aria-current="page"`, a level that is no page is plain text, and a folded middle is a named button opening a menu of
  the hidden levels (`foldTrail` keeps the first level and the current page).
- **Code** (`CodeBlock`) is plain text in a focusable, named `region`, so a keyboard can scroll a long line; line
  numbers are a CSS counter, so a copied selection carries none. No highlighter is bundled.
- **A dock** (`Dock`, on the optional peer `horizon-layout`) keeps the reader where they are: a panel closed, maximized,
  restored or brought back from its own window leaves the focus and the scroll of every other as they were, and the
  focus of one that went away goes to the app's main panel. Its menu lists every panel, each with what it is for, or,
  disabled, why it cannot be opened now. An empty dock offers the same panels in its middle.
- **What a person did** (`ActivityCenter`) is a bell in the app's bar whose name says how many entries are new, over a
  list by day, newest first: what was done, the time at its right, whom or what it was about under it. One that succeeded
  has its mark alone (a screen reader is told the word); one that failed or is not confirmed says so and why. Opened, the
  list itself holds the focus, never the button that empties it.
- **A toast** (`Toaster`, on the optional peer `svelte-sonner`) is styled from the tokens; sonner keeps its live region,
  its keyboard focus (Alt+T) and its timing.
- **Decoration is hidden**: the block mark, a class mark and a status mark without a label, the meter's blocks, a theme
  swatch are `aria-hidden`.

## Minimum browsers

The theme CSS has no fallback: it uses relative colour syntax (`oklch(from …)`) and `clamp()` inside `oklch()`. That
sets the floor at **Chromium 119, Firefox 128 and Safari 16.4** (Safari 18 recommended), as the browsers' release notes
give them. Only Chromium is exercised in this repository.

## What does not belong here

- **App code**: routes, navigation, an app's frame or shell, data fetching, API clients, anything that knows a URL.
- **A consumer's name** anywhere in the package: identifiers, class names, storage keys, copy, comments, stories. A
  value only a consumer knows (a storage key, a product name) is a prop or an option.
- **Domain views**: a component that renders one app's records (an access list, a catalog hierarchy, a search over
  one kind of item) lives in that app.
- **Decoration on working surfaces**: gradients, glows, textures and ornamental animation. `RainbowButton` is the one
  deliberate exception, for an entry point that summons a model; its hues are fixed, and it
  respects reduced motion.
- **WebGL or WebGPU**, and any runtime dependency that evaluates code (`eval`, `new Function`): consumers run a
  strict CSP without `unsafe-eval`.
- **Colours outside the tokens**: a component never writes a hex, `rgb()` or a Tailwind palette colour
  (`bg-blue-500`); it uses a token. A colour picker is the one exception, since what it draws is colour itself: its area,
  its track of hues, the colours it is given, and the white ring and dark edge that find its thumb over any of them.

## Adding a component

1. Create `src/lib/components/<name>/` with the component, its parts and an `index.ts`.
2. Add the subpath `./<name>` to `exports` in `package.json` (`types` and `svelte` both naming the `index.ts`).
3. Write `<name>.stories.svelte` covering every variant, size and state; check it in every theme, light and dark, from
   the Storybook toolbar.
4. Add a test under `tests/` for any logic that is not markup (a state machine, a formatter, a reducer).
5. Run the Svelte autofixer on every `.svelte` and `.svelte.ts` file you wrote or changed, and fix what it reports.
6. Use tokens only for colour, the radius scale for corners, the type scale with 400 for text and 500 for what names or
   acts, and the motion tokens for any transition.
7. Run `make check` and `make axe` (no serious or critical violation in any story, light and dark).

## Third-party code

- **Baby UI** (Apache-2.0) may be copied in, adapted to the tokens. Each adapted component is listed in
  `THIRD_PARTY.md` with what was taken and what was changed, and the licence text stays there in full.
- **shadcn-svelte** (MIT) is where the Bits UI wrappers started; its notice stays in `THIRD_PARTY.md`.
- **Svelte Bits may never be copied into this repository**, not one component and not a port of one. Its licence (MIT
  with the Commons Clause) forbids redistributing its components alone or in a bundle, and a shared library is a
  bundle.
- Anything else is copied in only under a licence that permits redistribution, with its notice added to
  `THIRD_PARTY.md` in the same change.
