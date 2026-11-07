import { afterNextRender, Directive, ElementRef, inject } from '@angular/core';

// Dispatched on `document` right after a modal dialog enters the top layer.
// The top layer stacks by order of entry, so anything that must stay above modals re-enters it on this event.
export const MODAL_OPENED_EVENT = 'v-modal-opened';

// Puts the host into the browser's top layer for as long as it exists: above everything on the page,
// never clipped by ancestors' overflow or moved by their transform, with no z-index involved.
// The host's own CSS resets the UA popover box (inset, margin, padding, border, background).
@Directive({
  selector: '[vTopLayer]',
  host: { popover: 'manual' },
})
export class VTopLayerDirective {
  private readonly hostElem = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  public constructor() {
    afterNextRender(() => this.hostElem.showPopover());
  }

  public bringToFront(): void {
    this.hostElem.hidePopover();
    this.hostElem.showPopover();
  }
}
