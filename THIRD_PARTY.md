# Third-party source in @ui-kit/core

## Baby UI

Some components here are adapted from Baby UI's Svelte registry (https://baby-ui.nexonauts.com, source
https://github.com/kanakkholwal/baby-ui, fetched 2026-11-18; `file-tree`, `command` and `combobox`, and `alert`,
`empty`, `spinner`, `field`, `diff-table`, `breadcrumb`, `code-block` and `toast`, fetched from
https://baby-ui.pages.dev/svelte/r/ on 2026-12-13; `toggle-group`, `search-input` and `data-table` from the same
registry on 2026-12-21, `color-picker` on 2026-12-22, `number-input` and
`middle-truncation` on 2026-12-23, and `dropdown-menu`, `popover`, `checkbox` and `switch` on 2026-12-30),
licensed under the Apache License, Version 2.0, whose text follows. Copyright 2026 Baby UI contributors.

| Here                                          | From Baby UI                                                                                                                                                                                                                                                                | Changes                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/lib/components/tabs/`                    | `tabs` (`tabs.svelte`, `tabs-list.svelte`, `tabs-trigger.svelte`, `context.ts`, `variants.ts`)                                                                                                                                                                              | Variants cut to `line` and `segment`, re-skinned to this package's tokens, keeps this package's `Root`/`List`/`Trigger`/`Content` API and `ref` binding, re-measures when a trigger's text changes, Lucide chevrons for the scroll arrows                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `src/lib/components/hold-to-confirm/`         | `hold-to-confirm` (`hold-to-confirm.svelte`, `hold.ts`, `variants.ts`) and the shared `lib/morph.ts`                                                                                                                                                                        | Re-skinned to the tokens (a button's corners and label, the destructive fill), sizes `xs`/`sm`/`default`, the `secondary` variant dropped; behaviour unchanged                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `src/lib/components/rolling-digits/`          | `rolling-digits`                                                                                                                                                                                                                                                            | Only the `odometer` variant, the formatter reduced to padding or a caller's format, `live` to keep a counted button from announcing twice, re-skinned to the tokens                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `src/lib/components/file-tree/`               | `file-tree` (`file-tree.svelte`, `types.ts`, `variants.ts`)                                                                                                                                                                                                                 | Re-skinned to the tokens (square rows, the selected row the accent's row surface with its inset edge, the motion tokens and the row's enter animation under reduced motion); a node keys by its own `id` (falling back to the path of names) and Left goes to its real parent; a node's `href` makes its row an anchor in the treeitem role that a click or Enter follows, opening a folder without closing one, while a modified click leaves the tree alone and the chevron toggles without following; a `folder` with no `children` yet opens to a loading line until they arrive; an `icon` snippet, a `message` line, a `label` prop; `aria-owns`, `aria-posinset`, `aria-setsize`, `aria-current` and `aria-busy` |
| `src/lib/components/command/`                 | `command` (`command.svelte`, `command-dialog.svelte`, `command-empty.svelte`, `command-group.svelte`, `command-input.svelte`, `command-item.svelte`, `command-list.svelte`, `command-separator.svelte`, `command-shortcut.svelte`, `context.ts`, `score.ts`, `variants.ts`) | Only the `default` variant, re-skinned to the tokens; the `framed`, `launcher` and `spotlight` variants, the sliding marker, the filters, hint, header, footer and bar are not taken; the dialog is this package's `dialog`, not Baby UI's; a `LinkItem` and a `Loading` part added from Bits UI; the live region's words take a `noun` and are a tested function; `Empty` and `Loading` sit beside the list, never in its listbox                                                                                                                                                                                                                                                                                      |
| `src/lib/components/combobox/`                | `combobox` (`combobox.svelte`, `combobox-content.svelte`, `combobox-trigger.svelte`, `variants.ts`)                                                                                                                                                                         | Built on this package's `popover` and `command` rather than Baby UI's; the trigger is a field like this package's select, with its own chevron, and sizes `sm`/`default`; the content passes `shouldFilter` and `noun` to its command, and the trigger names the command in `aria-controls` while open; the command's rows are exported under the combobox's names                                                                                                                                                                                                                                                                                                                                                      |
| `src/lib/components/alert/`                   | `alert` (`alert.svelte`, `alert-title.svelte`, `alert-description.svelte`, `variants.ts`)                                                                                                                                                                                   | Re-skinned to the tokens (a tinted block with an edge of its tone, the text the foreground in every tone), a `sm` size for one line in a card or a cell, `role` overridable, `dismissLabel` for the close button's name, a Lucide close icon, the fold on the motion tokens; `ALERT_ICON` not taken                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `src/lib/components/empty/`                   | `empty` (`empty.svelte`, `empty-header.svelte`, `empty-media.svelte`, `empty-title.svelte`, `empty-description.svelte`, `empty-content.svelte`, `variants.ts`)                                                                                                              | `EmptyIllustration` and its scene and morph code not taken (pointer-driven decoration); re-skinned to the tokens (the `info` tone dropped, the destructive tone `--destructive-ink`), an `align` variant for a left-aligned empty list, the media `aria-hidden`, the rise-in on the motion tokens with no blur                                                                                                                                                                                                                                                                                                                                                                                                          |
| `src/lib/components/spinner/`                 | `spinner` (`spinner.svelte`, `variants.ts`)                                                                                                                                                                                                                                 | The variants moved into the component's module script; the turn is a Tailwind `animate-[spin_…]` rather than the registry's `spinner` class (no keyframes of its own), still slowed rather than stopped under reduced motion; `showLabel` shows the announced words beside the ring                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `src/lib/components/field/`                   | `field` (`field.svelte`, `field-error.svelte`, `field-set.svelte`, `field-legend.svelte`, `field-group.svelte`, `variants.ts`)                                                                                                                                              | Kept this package's one-element `Field` (label, control, description, inline) and gave it the error part and id wiring Baby UI's lacks: the control is rendered from a snippet given `id`, `aria-describedby` and `aria-invalid`; the error is `role="alert"`; `fieldErrorMessages` also takes plain strings; `FieldContent`, `FieldLabel`, `FieldTitle`, `FieldSeparator` and the orientations not taken; `FieldSet`, `FieldLegend` and `FieldGroup` re-skinned to the tokens                                                                                                                                                                                                                                          |
| `src/lib/components/diff-table/`              | `diff-table` (`diff-table*.svelte`, `diff.ts`, `context.ts`, `variants.ts`)                                                                                                                                                                                                 | Read-only by default, with `selectable` bringing back the checkboxes and Apply; a third kind of row, `changed`, drawn as before and after; the column heads are props (`columns`) and the kind column is drawn only when a row has a kind; each row's field is its row header; counts for all three kinds; context through `createContext`; re-skinned to the tokens (the quiet band, square, the text the foreground on every tint)                                                                                                                                                                                                                                                                                    |
| `src/lib/components/breadcrumb/`              | `breadcrumb` (`breadcrumb*.svelte`, `variants.ts`)                                                                                                                                                                                                                          | No variants or style context; a `Text` part for a level that is no page; `Ellipsis` is a named button to put in a menu trigger (Baby UI's is a hidden glyph); the landmark's name is a prop; the folding rule (`foldTrail`) added as a tested function; Lucide chevron and ellipsis; re-skinned to the tokens                                                                                                                                                                                                                                                                                                                                                                                                           |
| `src/lib/components/code-block/`              | `code-block` (`code-block*.svelte`, `lines.ts`, `context.ts`, `variants.ts`)                                                                                                                                                                                                | Plain text only: the `html` input and highlighted tokens not taken, so nothing is rendered as markup; the content is a named `region`; the copy button is this package's; re-skinned to the tokens (the quiet band, square, the destructive variant a tint with foreground text, diff lines in the status tints)                                                                                                                                                                                                                                                                                                                                                                                                        |
| `src/lib/components/toast/`                   | `toast` (`toaster.svelte`, `lib/toast-classes.ts`)                                                                                                                                                                                                                          | `svelte-sonner` is an optional peer of this package; the classes re-skinned to the tokens (the popover surface and the one shadow, square, uppercase action labels, the type's tone on its icon), Lucide glyphs in place of inline paths, and `toast` re-exported so a page writes to the queue this toaster reads                                                                                                                                                                                                                                                                                                                                                                                                      |
| `src/lib/components/toggle-group/`            | `toggle-group` (`toggle-group.svelte`, `toggle-group-item.svelte`, `context.ts`, `segment.ts`, `variants.ts`) and the shared `lib/pill.ts`                                                                                                                                  | Only the segmented variant and a single choice, square and on the tokens (the segment tabs' strip, the chosen option raised with an edge of the accent); a radio group to assistive technology, and a press on the chosen option keeps it, so one is always chosen; the block follows a renamed option too, and its observers are let go with it                                                                                                                                                                                                                                                                                                                                                                        |
| `src/lib/components/search-input/`            | `search-input` (`search-input.svelte`, `variants.ts`)                                                                                                                                                                                                                       | Built on this package's `Input` rather than Baby UI's input group; no `pill` variant and no shortcut badge; Lucide glyphs; the clear button is there only while there is something to clear; Escape is taken only while it clears                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `src/lib/components/data-table/`              | `data-table` (the refetch state of `data-table-content.svelte`)                                                                                                                                                                                                             | Only the idea and its look: rows kept under a moving line while they are read again (`refreshing`); the table itself is this package's, from shadcn-svelte                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `src/lib/components/color-picker/`            | `color-picker` (`color-picker.svelte`, `variants.ts`) and the shared `lib/color.ts`                                                                                                                                                                                         | Two parts in place of seven variants: the panel (ready colours, the area, the hue track, the hex, the eyedropper) and a square that opens it in this package's popover; an optional opacity track, not in Baby UI's; the HSV, HSL and RGB fields, the recent colours and the keys that step a hex not taken; the tracks are this package's slider and the hex its input; the colour is derived from the value rather than mirrored by an effect, unrounded, and a grey keeps the hue it was chosen with; the ready colours are named; re-skinned to the tokens                                                                                                                                                          |
| `src/lib/components/number-input/`            | `number-input` (`number-input.svelte`, `variants.ts`)                                                                                                                                                                                                                       | Built on this package's input, a number field of the browser's own, which reads, steps, limits and checks the number where Baby UI's parses a text itself; its scrubbing label, large step, note at a limit, prefix, suffix, formats and layouts not taken; the two buttons stand at the field's end, turn off at its limits and go on while held, one change told when they are let go; re-skinned to the tokens                                                                                                                                                                                                                                                                                                       |
| `src/lib/components/middle-truncation/`       | `middle-truncation` (`middle-truncation.svelte`)                                                                                                                                                                                                                            | The idea alone: CSS cuts the beginning and keeps the end, where Baby UI's measures the text on a canvas and watches its width; the end kept is the last whole words or the last letters of one long word; the text stays whole and in order for a screen reader and for copying                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `src/lib/styles/unfolds.css`                  | `dropdown-menu`, `popover` and the shared `lib/anchor.ts`                                                                                                                                                                                                                   | Only the unfolding from the near edge, as keyframes for Bits UI's `data-state` and `data-side`, with the tokens' durations                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `src/lib/components/checkbox/checkbox.svelte` | `checkbox`                                                                                                                                                                                                                                                                  | Only the drawn mark: a tick and a dash that are drawn, and gone at once                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `src/lib/components/switch/switch.svelte`     | `switch`                                                                                                                                                                                                                                                                    | Only the thumb that gives under the press                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |

## shadcn-svelte

The Bits UI wrappers (alert-dialog, avatar, badge, button, card, checkbox, collapsible, data-table, dialog,
dropdown-menu, input, navigation-menu, popover, select, separator, sheet, sidebar, skeleton, table, tooltip, and the
`cn` helper and `WithElementRef`-style types in `src/lib/utils/`) began as shadcn-svelte's registry components
(https://github.com/huntabyte/shadcn-svelte), licensed under the MIT License, whose text follows. They have since been
re-skinned to this package's tokens and changed in behaviour where their own comments say so.

```text
MIT License

Copyright (c) 2023 Hunter Johnston <https://github.com/huntabyte>
Copyright (c) 2023 CokaKoala <https://github.com/adriangonz97>
Copyright (c) 2023 shadcn

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Not here

Svelte Bits (https://sveltebits.xyz) was read for ideas only: its licence (MIT with the Commons Clause,
https://github.com/DavidHDev/svelte-bits/blob/main/LICENSE.md) forbids redistributing its components, so none of its
source is here.

The fonts, IBM Plex Sans and IBM Plex Mono, come from the `@fontsource/ibm-plex-sans` and `@fontsource/ibm-plex-mono`
packages under the SIL Open Font License 1.1 (the licence ships in each package).

## Apache License 2.0 (Baby UI)

```text
                                 Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      "Legal Entity" shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      "control" means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      "You" (or "Your") shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      "Source" form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      "Object" form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      "Work" shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      "Derivative Works" shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      "Contribution" shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to Licensor for inclusion in the Work by the copyright owner
      or by an individual or Legal Entity authorized to submit on behalf of
      the copyright owner. For the purposes of this definition, "submitted"
      means any form of electronic, verbal, or written communication sent
      to the Licensor or its representatives, including but not limited to
      communication on electronic mailing lists, source code control systems,
      and issue tracking systems that are managed by, or on behalf of, the
      Licensor for the purpose of discussing and improving the Work, but
      excluding communication that is conspicuously marked or otherwise
      designated in writing by the copyright owner as "Not a Contribution."

      "Contributor" shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a "NOTICE" text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing
      the origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an "AS IS" BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

   END OF TERMS AND CONDITIONS

   APPENDIX: How to apply the Apache License to your work.

      To apply the Apache License to your work, attach the following
      boilerplate notice, with the fields enclosed by brackets "[]"
      replaced with your own identifying information. (Don't include
      the brackets!)  The text should be enclosed in the appropriate
      comment syntax for the file format. We also recommend that a
      file or class name and description of purpose be included on the
      same "printed page" as the copyright notice for easier
      identification within third-party archives.

   Copyright 2026 Baby UI contributors

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
```
