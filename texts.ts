import { InjectionToken, Signal, signal } from '@angular/core';

// The kit's own interface texts. An app in another language provides V_TEXTS with its own, as a
// signal, so that a language switch reaches components that are already open.
export interface VTexts {
  noItemsFound: string;
  invalidOption: string;
  requiredField: string;
  invalidValue: string;
  customColor: string;
  clearSelection: string;
  monthsShort: readonly string[];
}

export const V_TEXTS_EN: VTexts = {
  noItemsFound: 'No items found',
  invalidOption: 'Please select a valid option from the list',
  requiredField: 'Required field',
  invalidValue: 'Error',
  customColor: 'Custom color',
  clearSelection: 'Clear',
  monthsShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
};

export const V_TEXTS = new InjectionToken<Signal<VTexts>>('V_TEXTS', {
  providedIn: 'root',
  factory: () => signal(V_TEXTS_EN),
});
