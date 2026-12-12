import { VTexts } from '@ui-kit/texts';

// Text for a validation error that comes without its own message, by the error's kind.
export function getValidationErrorMessage(kind: string, texts: VTexts): string {
  return kind === 'required' ? texts.requiredField : texts.invalidValue;
}
