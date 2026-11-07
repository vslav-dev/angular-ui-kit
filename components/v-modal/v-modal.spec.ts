import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VModal } from './v-modal';

@Component({
  selector: 'v-modal-host',
  imports: [VModal],
  template: `
    <v-modal [isOpen]="isOpen$$()"
             [isBackdropDimmed]="isBackdropDimmed$$()"
             (closeOutput)="closeCount$$.set(closeCount$$() + 1)">
      <button id="inner"
              type="button">inner</button>
    </v-modal>
  `,
})
class VModalHost {
  public readonly isOpen$$ = signal(false);
  public readonly isBackdropDimmed$$ = signal(true);
  public readonly closeCount$$ = signal(0);
}

async function setup(isOpen = true) {
  const fixture = TestBed.createComponent(VModalHost);
  fixture.componentInstance.isOpen$$.set(isOpen);
  await fixture.whenStable();
  return fixture;
}

function getDialog(fixture: ComponentFixture<VModalHost>): HTMLDialogElement | null {
  return fixture.nativeElement.querySelector('dialog');
}

function press(target: Element, type: 'pointerdown' | 'click'): void {
  target.dispatchEvent(new MouseEvent(type, { bubbles: true }));
}

describe('VModal', () => {
  it('renders no dialog while closed', async () => {
    const fixture = await setup(false);

    expect(getDialog(fixture)).toBeNull();
  });

  it('opens the dialog as modal', async () => {
    const fixture = await setup();

    expect(getDialog(fixture)?.open).toBe(true);
  });

  it('removes the dialog when closed by the parent', async () => {
    const fixture = await setup();

    fixture.componentInstance.isOpen$$.set(false);
    await fixture.whenStable();

    expect(getDialog(fixture)).toBeNull();
  });

  it('turns Escape (cancel) into closeOutput and keeps the dialog for the parent to remove', async () => {
    const fixture = await setup();
    const cancel = new Event('cancel', { cancelable: true });

    getDialog(fixture)!.dispatchEvent(cancel);

    expect(cancel.defaultPrevented).toBe(true);
    expect(fixture.componentInstance.closeCount$$()).toBe(1);
    expect(getDialog(fixture)).not.toBeNull();
  });

  it('closes on a press and click that both land on the backdrop', async () => {
    const fixture = await setup();
    const dialog = getDialog(fixture)!;

    press(dialog, 'pointerdown');
    press(dialog, 'click');

    expect(fixture.componentInstance.closeCount$$()).toBe(1);
  });

  it('does not close when a press began inside the card and ended on the backdrop', async () => {
    const fixture = await setup();
    const dialog = getDialog(fixture)!;

    press(fixture.nativeElement.querySelector('#inner'), 'pointerdown');
    press(dialog, 'click');

    expect(fixture.componentInstance.closeCount$$()).toBe(0);
  });

  it('does not close on a click inside the card', async () => {
    const fixture = await setup();
    const inner = fixture.nativeElement.querySelector('#inner');

    press(inner, 'pointerdown');
    press(inner, 'click');

    expect(fixture.componentInstance.closeCount$$()).toBe(0);
  });

  it('reports a native close as closeOutput', async () => {
    const fixture = await setup();

    getDialog(fixture)!.dispatchEvent(new Event('close'));

    expect(fixture.componentInstance.closeCount$$()).toBe(1);
  });

  it('toggles the transparent backdrop on the fly without reopening', async () => {
    const fixture = await setup();
    const dialog = getDialog(fixture)!;

    fixture.componentInstance.isBackdropDimmed$$.set(false);
    await fixture.whenStable();

    expect(getDialog(fixture)).toBe(dialog);
    expect(dialog.classList.contains('undimmed')).toBe(true);
  });

  it('announces the opening so toasts can re-enter the top layer', async () => {
    const listener = vi.fn();
    document.addEventListener('v-modal-opened', listener);

    await setup();

    expect(listener).toHaveBeenCalledTimes(1);
    document.removeEventListener('v-modal-opened', listener);
  });
});
