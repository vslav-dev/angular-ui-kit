import { Component, computed, effect, ElementRef, input, output, viewChild } from '@angular/core';
import { VButton } from '@ui-kit/components/v-button/v-button';
import { MODAL_OPENED_EVENT } from '@ui-kit/directives/top-layer.directive';
import { CssUnitOrRawValue, resolveCssUnitOrRawValue } from '@ui-kit/types';

export const ModalDeviceType = {
  Mobile: 'mobile',
  Desktop: 'desktop',
} as const;

export type ModalDeviceType = (typeof ModalDeviceType)[keyof typeof ModalDeviceType];

@Component({
  selector: 'v-modal',
  templateUrl: './v-modal.html',
  styleUrl: './v-modal.css',
  host: {
    '[style.--v-modal-width]': 'width$$()',
    '[style.--v-modal-border-radius]': 'borderRadiusString$$()',
    '[style.--v-modal-padding-x]': 'paddingXString$$()',
    '[style.--v-modal-padding-y]': 'paddingYString$$()',
  },
  imports: [VButton],
})
export class VModal {
  public readonly deviceType = input<ModalDeviceType>();
  public readonly isOpen = input<boolean>(false);
  public readonly isCloseButtonVisible = input<boolean>(false);
  // false: the page behind stays visible (transparent backdrop); clicking outside the modal still closes it.
  public readonly isBackdropDimmed = input<boolean>(true);
  public readonly width = input<string>('min(100vw, 400px)');
  public readonly mobileWidth = input<string>();
  public readonly desktopWidth = input<string>();
  public readonly borderRadius = input<CssUnitOrRawValue>(2);
  public readonly padding = input<CssUnitOrRawValue>();
  public readonly paddingX = input<CssUnitOrRawValue>();
  public readonly paddingY = input<CssUnitOrRawValue>();

  public readonly closeOutput = output<void>();

  protected readonly width$$ = computed(() => this.getFinalWidth());
  protected readonly paddingX$$ = computed(() => this.paddingX() ?? this.padding() ?? 2);
  protected readonly paddingY$$ = computed(() => this.paddingY() ?? this.padding() ?? 2);

  protected readonly paddingXString$$ = computed(() => resolveCssUnitOrRawValue(this.paddingX$$()));
  protected readonly paddingYString$$ = computed(() => resolveCssUnitOrRawValue(this.paddingY$$()));
  protected readonly borderRadiusString$$ = computed(() => resolveCssUnitOrRawValue(this.borderRadius()));

  protected readonly dialogElem = viewChild<ElementRef<HTMLDialogElement>>('dialogElem');

  // A click closes the modal only when the press began on the backdrop too: dragging a text selection
  // out of the card ends with a click on the backdrop, which must not close it.
  private isPressStartedOnBackdrop = false;

  // The dialog exists only while open. Entering the top layer makes the browser stack nested modals,
  // dim and inert everything below the topmost one, and return focus on close.
  private readonly showDialogEffect = effect(() => {
    const dialog = this.dialogElem()?.nativeElement;
    if (!dialog || dialog.open) return;

    dialog.showModal();
    document.dispatchEvent(new Event(MODAL_OPENED_EVENT));
  });

  protected onCancel(event: Event): void {
    event.preventDefault();
    this.closeModal();
  }

  protected onPointerDown(event: PointerEvent): void {
    this.isPressStartedOnBackdrop = event.target === this.dialogElem()?.nativeElement;
  }

  protected onClick(event: MouseEvent): void {
    event.stopPropagation();
    if (this.isPressStartedOnBackdrop && event.target === this.dialogElem()?.nativeElement) {
      this.closeModal();
    }
    this.isPressStartedOnBackdrop = false;
  }

  protected closeModal(): void {
    this.closeOutput.emit();
  }

  private getFinalWidth(): string {
    const deviceType = this.deviceType();

    if (deviceType === ModalDeviceType.Mobile && this.mobileWidth()) {
      return this.mobileWidth()!;
    }
    if (deviceType === ModalDeviceType.Desktop && this.desktopWidth()) {
      return this.desktopWidth()!;
    }
    return this.width();
  }
}
