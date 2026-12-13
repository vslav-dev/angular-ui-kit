import { Component, computed, inject, input, model } from '@angular/core';
import { IconName, VIcon } from '@ui-kit/components/v-icon/v-icon';
import { V_TEXTS } from '@ui-kit/texts';

export interface ChipSelectItem {
  value: string;
  label: string;
}

// A choice without a text field, so a tap never opens the on-screen keyboard: the options lie as a scrolling row of
// chips, and the chosen one replaces them as a single pill with a clear button. Both states keep v-input's height.
@Component({
  selector: 'v-chip-select',
  templateUrl: './v-chip-select.html',
  styleUrl: './v-chip-select.css',
  host: {
    '[class.disabled]': 'isDisabled()',
    '[class.wrapping]': 'isWrapping()',
  },
  imports: [VIcon],
})
export class VChipSelect {
  public readonly label = input<string>('');
  public readonly labelRight = input<string>('');
  public readonly placeholder = input<string>('');
  public readonly items = input<ChipSelectItem[]>([]);
  public readonly isDisabled = input<boolean>(false);
  // Chips that do not fit wrap onto new rows instead of scrolling sideways; the field grows in height.
  public readonly isWrapping = input<boolean>(false);

  // The chosen item's value; null while nothing is chosen.
  public readonly value = model<string | null>(null);

  protected readonly Icon = IconName;
  protected readonly texts$$ = inject(V_TEXTS);
  protected readonly selectedItem$$ = computed(() => {
    const value = this.value();
    return value ? (this.items().find((item) => item.value === value) ?? null) : null;
  });
}
