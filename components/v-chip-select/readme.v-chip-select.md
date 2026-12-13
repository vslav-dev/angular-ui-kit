# V-Chip-Select

Choice without a text field: a tap never opens the on-screen keyboard. Options lie as one horizontally scrolling row of chips, or wrap onto several rows with `isWrapping`. A tap on a chip hides the row and shows the chosen item as a single pill with a clear button; clearing brings the row back. Both states have the same height as a `v-input` field, so it lines up with inputs in a form.

## Basic Usage

```html
<v-chip-select
  label="Account"
  [items]="items"
  [(value)]="accountId"
/>
```

## Data Format

```typescript
interface ChipSelectItem {
  value: string;  // model value
  label: string;  // display text
}
```

## Properties

```ts
value: string | null = null  // model: the chosen item's value; null while nothing is chosen
label: string = ''
labelRight: string = ''
placeholder: string = ''  // shown when items is empty
items: ChipSelectItem[] = []
isDisabled: boolean = false  // a chosen item stays shown, without the clear button
isWrapping: boolean = false  // chips that do not fit wrap onto new rows instead of scrolling sideways
```
