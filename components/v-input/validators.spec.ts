import { V_TEXTS_EN } from '@ui-kit/texts';
import { getValidationErrorMessage } from './validators';

describe('getValidationErrorMessage', () => {
  it('has a text for a missing required value', () => {
    expect(getValidationErrorMessage('required', V_TEXTS_EN)).toBe('Required field');
  });

  it('falls back to a generic text for any other kind', () => {
    expect(getValidationErrorMessage('pattern', V_TEXTS_EN)).toBe('Error');
    expect(getValidationErrorMessage('weightExpression', V_TEXTS_EN)).toBe('Error');
  });
});
