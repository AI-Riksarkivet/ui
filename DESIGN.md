# Design

This is the design system in words: what it looks like, what each token is for, and the rules a change to it must keep.
It is written from `src/lib/styles/tokens.css`, `src/lib/styles/themes.css` and the components as they are. Where this
document and the CSS disagree, the CSS is what ships and this document is wrong: fix one of them in the same change.

## Principles

- **Quiet surfaces, one loud colour.** Pages are near-neutral; the accent marks what can be acted on and what is
  selected. Status colours appear only where there is a status.
- **Hierarchy from size and colour, never from weight.** One weight of one family is loaded.
- **Sharp geometry.** Corners are square or nearly so. Round is kept for what is round by nature (an avatar, a dot).
- **Flat until it floats.** Containers are told apart by their background step, not by borders or shadows. Only what
  floats over the page (a dialog, a popover, a menu, a floating panel) casts a shadow, and there is one shadow.
- **Colour is the person's.** Five themes ship, and a person may pick an accent of their own. Every colour on the page
  derives from a few seeds, so a choice restyles everything, the shadow and the mark included.
- **Readable first.** Every text and control pair meets WCAG 2.2 AA in every theme and mode, and a chosen accent is
  corrected until it does.
- **Motion is short and optional.** It explains a change; it never decorates. Reduced motion turns it off.

## Geometry

`--radius` is `0px`. Tailwind's radius steps are remapped so a screen that writes `rounded-lg` still gets the
geometry:

| Utility                                     | Radius                                    |
| ------------------------------------------- | ----------------------------------------- |
| `rounded-xs`, `rounded-sm`                  | 0px                                       |
| `rounded-md`                                | 1px                                       |
| `rounded-lg`, `rounded-xl`                  | 2px                                       |
| `rounded-2xl`, `rounded-3xl`, `rounded-4xl` | 3px                                       |
| `rounded-full`                              | round (avatars, dots, the switch's thumb) |

Components write `rounded-none` where a corner must be square whatever the scale says.

## Type

- **Families.** IBM Plex Sans for text (`font-sans`), IBM Plex Mono for code, ids and figures that must align
  (`font-mono`), both self-hosted from `@fontsource` and imported by `@ui-kit/core/styles.css`. Fallbacks are the
  system's sans and monospace.
- **One weight, 400.** `font-medium`, `font-semibold`, `font-bold`, `font-extrabold` and `font-black` all resolve to
  400, so nothing synthesises a bold from the one face. `<strong>` and `<b>` carry emphasis by colour (the foreground),
  not weight.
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
  inputs (a `Field`'s label, which the accent dialog's and the date-range picker's fields share: `text-xs` in the
  foreground) and every column head of a table are sentence case, never transformed, at the text step, `text-sm`
  (0.875rem). Something compact follows its own text rather than the step: a compact control's label (a button's or a
  hold-to-confirm's `xs`) takes `text-xs`, the one compact exception among buttons, and a compact table's column heads
  follow its cells (a diff table's, whose cells are `text-xs`, are `text-xs`). A state strip's toggle names its state
  in `text-xs`, muted, a caption over its count.
- **Every column head of a table is one case**, a sortable one included: its button inherits the head's size and sets
  no case of its own. A head's words stay muted whether its column is sorted or not, so a head never reads as a cell;
  the sorted column is told by its chevron alone, in the foreground.
- **A ghost button rests muted.** It has no fill and no edge, so at rest its label is `--muted-foreground`, which tells
  it from body text; hovered, focused or open (`aria-expanded`, `data-state="open"`) it takes the foreground on the
  `--accent` tint, pressed (`aria-pressed`) the secondary tint and its text, and disabled the quiet band like every
  variant. An icon-only ghost's icon follows the same colours. A toast's cancel is drawn the same way.
- **Small uppercase is for a few named things, and nothing else.** A group heading (a field set's legend, a menu's
  label, a command group's heading, a sidebar's group label, a code block's title), a calendar's weekday heads (the
  date-range picker's, which head the days' columns of a calendar grid, not a table's data), a badge (a tag), and a
  product's wordmark beside the block mark are small uppercase (0.6875rem to 0.75rem). A diff table's row head (each
  row's field name) is neither: it is the row's own text, in the cells' mono. Anything set `uppercase` tracks at 0.07em
  unless a utility says otherwise. Uppercase is CSS only (`text-transform`): the text in the markup, and so the
  accessible name, is written in sentence case.
- Headings (`h1` to `h4`) balance their lines.

## Colour

### Seeds

A theme sets only seeds, on `[data-theme]` on `<html>`:

| Seed                                      | What it sets                                                                                    |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `--tone-h`, `--tone-c`                    | The hue and chroma the neutrals are tinted with                                                 |
| `--accent-h`                              | The accent's hue                                                                                |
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
  band), `--sidebar`, `--input` (a field's fill), each a fixed lightness tinted by `--tone-c`.
- **Text**: `--foreground`, `--muted-foreground` (secondary text, at L 0.46 in light and 0.74 in dark unless the theme
  sets `--muted-fg-l-*`, so it clears 4.5:1 on every surface it is drawn on, a hovered row and a tint included).
- **The accent family**: `--primary` (the accent itself), `--primary-foreground` (`--on-accent`), `--primary-hover`
  (one step away from the page), `--secondary` and `--secondary-foreground` (a soft tint of the accent and the text on
  it), `--secondary-hover`, `--accent` (the hover and selected surface of a row or item, a faint tint), `--ring` (the
  focus ring, the accent), `--sidebar-accent`.
- **Lines**: `--border` (a hairline between things, 10% of the foreground), `--border-strong`, and `--field-line`, the
  3:1 edge a control needs to be found (WCAG 2.2 § 1.4.11).
- **Status**, fixed hues, not derived from the accent: `--destructive` (and `--destructive-ink`, the destructive colour
  as text on the page and on its own tint), `--success`, `--warning`, each with its foreground. Each pair is 4.5:1 or
  better, and each colour is 3:1 or better as a mark on the page.
- **The block ramp**: `--block-1` to `--block-5`, five steps of the accent walking from the page toward it (lighter
  steps in light mode, darker in dark), each with a small hue shift; `--block-4` is `--primary`.
- **The shadow tint**: `--shadow-tint`, a dark colour in the accent's hue, which the elevated shadow and the scrim are
  made from.

Every token is exposed to Tailwind as a colour (`bg-card`, `text-muted-foreground`, `border-field-line`,
`bg-block-3`, `bg-scrim`, …).

### The shipped themes

| Theme           | Surfaces             | Accent                                                                                         |
| --------------- | -------------------- | ---------------------------------------------------------------------------------------------- |
| `ink` (default) | Neutral greys        | Blue-violet                                                                                    |
| `fjord`         | Cool blue-grey       | Sea-glass teal                                                                                 |
| `paper`         | Warm paper           | Sealing-wax red; secondary text further from the page (L 0.40 light, 0.80 dark)                |
| `moss`          | Green-grey           | Forest green                                                                                   |
| `contrast`      | Pure black and white | Saturated blue; also sets the surfaces, secondary text and lines a hue cannot reach (7:1 text) |

Every shipped accent is in the sRGB gamut at both lightnesses. Measured in Chromium on 2026-12-04, each token resolved by
the browser and composited on an sRGB canvas, every pair below passes in every theme and mode (the least value across the
five themes is given; `paper` is given apart where the walk found it faint):

| Pair                                                                 | Light | Dark  | Floor |
| -------------------------------------------------------------------- | ----- | ----- | ----- |
| Text on the page                                                     | 16.64 | 16.90 | 4.5   |
| Muted text on the page                                               | 6.48  | 8.39  | 4.5   |
| Muted text on a hovered row (`--accent`)                             | 5.73  | 6.07  | 4.5   |
| Muted text on a tint (`--secondary`, `--sidebar-accent`, accent 10%) | 5.34  | 5.65  | 4.5   |
| Muted text on a tint, `paper`                                        | 6.87  | 7.15  | 4.5   |
| Muted text in a field (`--input`)                                    | 6.08  | 7.41  | 4.5   |
| Text on the primary button                                           | 6.87  | 8.94  | 4.5   |
| Text on the secondary button                                         | 10.79 | 10.61 | 4.5   |
| A disabled button's text (any variant)                               | 5.97  | 7.25  | 4.5   |
| Accent as text on the page                                           | 6.51  | 8.87  | 4.5   |
| Destructive text on the page                                         | 6.96  | 8.84  | 4.5   |
| A field's edge on the page                                           | 5.06  | 4.89  | 3     |
| The focus ring on the page                                           | 6.51  | 8.87  | 3     |
| A destructive hold-to-confirm's edge on the page                     | 5.61  | 7.18  | 3     |
| A split handle's line and grip at rest, on the page and either pane  | 4.64  | 4.23  | 3     |
| A split handle with the keyboard, against either pane                | 5.95  | 7.67  | 3     |
| A split handle's line and grip on its focus fill                     | 6.87  | 8.94  | 3     |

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

Measured across the five themes with deliberately hard picks (`#ff00ff`, `#ffe94d`, `#888888`, `#0000ff`, `#000000`,
`#ffffff`), the corrected accent's least contrast as text was 4.59 in light (on `--sidebar-accent`, or `--secondary` in
`contrast`, under a 10% tint) and 4.58 in dark (on `--secondary` under a 10% tint); the text on the accent was at least 6.77 in light and 7.58 in dark.
Black as the accent, in dark mode, is lifted until it reads (4.60); white in light mode is darkened (4.63).

## Surfaces and borders

Containers are told apart by their background step: page (`bg-background`), raised (`bg-card`), quiet band
(`bg-muted`), field (`bg-input` with a bottom `border-field-line`). `* { border-color: var(--border) }` is the default,
so a bare `border` is the hairline. A control that must be found by its edge (an outline button, a checkbox, a field)
uses `--field-line` or `--border-strong`, never the hairline.

## Elevation

One shadow, `--shadow-elevated`: a 1px edge and three layers cast to the lower left, tinted with the theme's accent hue
rather than grey, stronger in dark. `shadow-sm` and below are `none`; `shadow`, `shadow-md` to `shadow-2xl` and
`shadow-float` are all the one shadow. A modal dims the page with `--scrim`, the shadow's tint at 42% (light) or 62%
(dark). A card is a surface, not a raised box.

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
  given a `label`, which makes it an image. A product's name beside it is the consumer's text, a wordmark, set small
  and uppercase (§ Type).
- **`Progress`** is the block meter: a row of `segments` squares (16 by default), filled from the start along the
  ramp so a full meter shows the whole ramp; unfilled blocks are `--field-line` at 22%. Bits UI keeps the
  `progressbar` role and its values; the blocks are decoration on it.

## The state strip

`StateStrip` is a row of counts, one per state, each a toggle button (`aria-pressed`) that filters by its state. Each
state has a block in the ramp, spread from `--block-1` to `--block-5` across the states, and a bar under the row gives
each its share of the whole in the same blocks. A toggle's visible label names its state in sentence case, `text-xs`
and muted (the pressed one's in the secondary text), a caption over the count. A count rolls to its new value with `RollingDigits` and stands still
under reduced motion. `bar={false}` leaves the bar out where the counts alone are the point (a single-choice filter
row over a log).

At `size="sm"` it is one line of a toolbar: each toggle its mark, its name and its count on the control height, and no
bar. There an item may carry a `tone`, the status its rows are marked with, so the strip and the rows it filters say a
state with one mark.

## The class mark and the status mark

- **`ClassMark`** is a small square in a class's own colour, the one colour in the package that is not a token: only
  the caller knows it, so it is given as `#rgb` or `#rrggbb` (anything else is a `TypeError`). With a `number` (a
  track's, say) it widens to carry it in tabular figures, in black or white, whichever has the higher contrast with
  the colour (`inkOn`); the better of the two is never under √21 ≈ 4.58:1, so the number reads at AA on any colour.
  Without a colour it is the mark of no class, an empty square with a dashed edge in `--muted-foreground`. It is
  decoration (`aria-hidden`) unless it is given a `label`, which makes it an image of that name.
- **`StatusMark`** is the badge's tone square standing alone: `neutral` (`--muted-foreground`), `accent`
  (`--primary`), `success`, `warning`, `destructive`, in `sm`, `md` or `lg`, each 3:1 or better as a mark on the page.
  A colour says nothing to a person who cannot see it, so its `label` is a visually hidden word beside it; without one
  it is decoration (`aria-hidden`), for a caller that says the status in words elsewhere.
- Both are square, as every mark here is.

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
- **Variants and sizes.** Buttons: `default`, `secondary`, `outline`, `ghost`, `destructive`, `link`; sizes `xs`,
  `sm`, `default`, `lg` and the square `icon`, `icon-xs`, `icon-sm`, `icon-lg`. Badges: `default`, `secondary`,
  `outline`, `destructive`, `success`, `warning`, each with a small square in its tone. New components reuse these
  names before inventing others.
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
  without putting the ring in its place.
- **Keyboard**: everything a pointer can do, a keyboard can. Menus, selects, tabs, dialogs, sheets, tooltips and the
  date-range picker get their keys from Bits UI.
- **A date range** (`DateRangePicker`) is two dates typed in segments (arrows step a segment and move between them,
  digits fill it) or picked from a calendar its button opens (arrows move by day, PageUp and PageDown by month, Enter
  picks, Escape closes); it takes and gives ISO dates, either end may stand alone, and its clear button empties both.
- **Motion follows what Bits UI marks**: an overlay's enter and exit are written against the `data-state` it sets
  (`open`, `closed`, and a tooltip's `delayed-open` and `instant-open`), never a `data-open` or `data-closed` it does not.
- **An app controls a sidebar row's tooltip** through `tooltipOpen` (bindable) and `tooltipProps` (`disabled`,
  `onOpenChange`, `delayDuration`) on `Sidebar.MenuButton`.
- **A table row that opens stays a table row.** It never takes a role of its own (a `button` role would make its
  cells, and any link or field in them, one flat name, and take the row out of the table). It opens from a real
  button in its first cell, visually hidden and named `Open <the first column's value>` (`rowLabel` names it
  otherwise); when that button has the keyboard, a 2px `--ring` outline is drawn inside the whole row. A pointer click
  anywhere on the row opens it too, as a convenience.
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
  the name holds the visible text (WCAG 2.5.3); given an `id` and no `ariaLabel`, a `Field`'s label names it instead, and a disabled option carries `aria-disabled="true"` (Bits UI marks it
  only with `data-disabled`).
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
  focus and its accessible description.
- **A split's handle** (`ResizableSplit`) is a button found by a 1px line and a short grip in `--field-line`, the
  control edge, on the page between the panes; hovered or dragged they turn to the foreground, and with the keyboard the
  whole bar is filled with `--ring`, the line and grip on it in `--primary-foreground`. Arrows move it, a double-click
  resets it.
- **A tree** (`FileTree`) is one tab stop (the selected row, else the first): Up and Down move, Right opens a folder
  or moves into it, Left closes it or goes to its parent, Home and End jump, Enter and Space activate. A row with an
  `href` is a link in the treeitem role (the navigation treeview): it is followed as any link is, and the page it is
  marks the row `aria-current="page"`. A folder whose children are still loading says so on a line of its own and is
  `aria-busy`. Rows ease in as they mount and folders open by their height, both stopped under reduced motion.
- **A toggle group** (`ToggleGroup`) is one choice of a few, all on show (gallery or list, whose items): a radio group,
  one option always chosen, the chosen one a raised block with an edge of the accent that slides to the next. A choice
  that shows a panel of its own is `Tabs`; one of many, or one whose options are not known when the page is made, is a
  `Select`.
- **A search field** (`SearchInput`) narrows what is on the page as it is typed. Its clear button is there while there
  is something to clear and gives the focus back to the field; Escape clears it, and in an empty field Escape is left to
  what holds the field.
- **A table that is reading** says which reading it is: `loading` (nothing read yet) is skeleton rows of uneven
  lengths; `refreshing` (the rows on screen are read again) keeps the rows under a moving line that appears only when
  the read is slow enough to notice. Both set `aria-busy`.
- **A combobox** (`Combobox`) is a field-like button in the combobox role, named by the app (`aria-label`), whose popup
  holds a search field over a listbox of rows. **A command palette** (`Command.Dialog`) is the same command in a
  dialog, named and described for a screen reader by visually hidden text. A command's search says how many rows
  match once typing settles. `Empty` and `Loading` sit beside the listbox, since a listbox may hold only rows.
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
  reader just did, a refusal above all, is `assertive` (`role="alert"`). The tone is a 2px edge and a tint, and the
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
- **A toast** (`Toaster`, on the optional peer `svelte-sonner`) is styled from the tokens; sonner keeps its live region,
  its keyboard focus (Alt+T) and its timing.
- **Decoration is hidden**: the block mark, a class mark and a status mark without a label, the meter's blocks, a theme
  swatch are `aria-hidden`.
- **Uppercase is CSS**, so screen readers read the words as written.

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
  (`bg-blue-500`); it uses a token.

## Adding a component

1. Create `src/lib/components/<name>/` with the component, its parts and an `index.ts`.
2. Add the subpath `./<name>` to `exports` in `package.json` (`types` and `svelte` both naming the `index.ts`).
3. Write `<name>.stories.svelte` covering every variant, size and state; check it in every theme, light and dark, from
   the Storybook toolbar.
4. Add a test under `tests/` for any logic that is not markup (a state machine, a formatter, a reducer).
5. Run the Svelte autofixer on every `.svelte` and `.svelte.ts` file you wrote or changed, and fix what it reports.
6. Use tokens only for colour, the radius scale for corners, the type scale and one weight for text, and the motion
   tokens for any transition.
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
