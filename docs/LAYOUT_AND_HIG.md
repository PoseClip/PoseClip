# POSECLIP · Layout, safe areas and Apple HIG

## Screen and safe areas
- The design canvas is 390 × 844 pt (iPhone 15/16). Build with flexible layout so 375-pt (SE/mini) and 430-pt (Pro Max) widths work. Nothing is pinned to 390.
- **Top:** content starts at the top safe-area inset (59 pt on Dynamic Island phones, 47 on notch phones, 20 on SE). Headers in the design use `padding-top: 59px`; in code, use `insets.top`.
- **Bottom:** the home indicator needs 34 pt (`insets.bottom`). No button, field or text may sit in the last 34 pt.
- The tab bar (Feed, Runway, +, Editorial, Me) sits on the bottom inset: its height includes 34 pt of padding under the icons. Screens with a fixed bottom action bar (Buy, Post, Continue) pad that bar the same way.
- The feed is a full-screen magazine: photos run under the status bar and the home indicator on purpose, but every label and button stays inside the safe area.
- Comment and message composers keep 34 pt of padding under the field.
- Inline text links inside legal paragraphs were turned into 44 pt rows. Keep it that way: no tiny links in long text.
- Use `react-native-safe-area-context` (`useSafeAreaInsets`). Don't hard-code the numbers.
- The keyboard must never cover the focused field or the primary button: use `KeyboardAvoidingView` or `react-native-keyboard-controller`.

## Tap targets (Apple HIG)
- Every tappable thing is at least **44 × 44 pt** where it can be tapped. A smaller visual (a 28-pt chip, a 24-pt icon, a 31-pt switch) gets `hitSlop` up to 44.
- Neighboring targets must not overlap. Keep at least 8 pt between 44-pt hit areas in chip rows and grids. The design gives wrapped chip rows a 10-pt row gap for this.
- Text fields are 44 pt tall or more, and the whole field row focuses the input.
- Switches use the native `Switch` (51 × 31) inside a 44-pt row.

## Spacing and hierarchy
- Side margin is 16 pt on every screen. Cards and rows line up on it.
- Use the spacing values in `DESIGN_TOKENS.md`. Related items sit 4–8 pt apart, groups 12–16, sections 24 or more.
- One primary action per screen: the filled button. Secondary actions are outlined or text.
- Text: **11 pt minimum**. Body 15–16, secondary 13, labels 11–12. Support Dynamic Type: test at Accessibility XL and let rows grow instead of clipping text.
- Color contrast: 4.5:1 for body text, 3:1 for large text and icons. The `sub` gray on white passes; don't go lighter for text.

## Accessibility
- Every icon button has an accessibility label. The design's `aria-label`s are the labels to use.
- Roles: chip groups are radio groups, tab strips are tabs, toggles are switches, matching the design.
- Respect Reduce Motion (see the motion tokens) and Reduce Transparency (solid backgrounds instead of the glass blur).
- VoiceOver order follows the visual order, top to bottom.
