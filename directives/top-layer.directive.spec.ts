import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { VTopLayerDirective } from './top-layer.directive';

@Component({
  selector: 'top-layer-host',
  imports: [VTopLayerDirective],
  template: `
    @if (isShown$$()) {
      <div vTopLayer></div>
    }
  `,
})
class TopLayerHost {
  public readonly isShown$$ = signal(true);
}

describe('VTopLayerDirective', () => {
  it('shows its host as a manual popover once rendered', async () => {
    const fixture = TestBed.createComponent(TopLayerHost);
    await fixture.whenStable();

    const host: HTMLElement = fixture.nativeElement.querySelector('div');
    expect(host.getAttribute('popover')).toBe('manual');
    expect(host.hasAttribute('data-popover-open')).toBe(true);
  });

  it('shows a popover that appears later in the template', async () => {
    const fixture = TestBed.createComponent(TopLayerHost);
    fixture.componentInstance.isShown$$.set(false);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('div')).toBeNull();

    fixture.componentInstance.isShown$$.set(true);
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('div').hasAttribute('data-popover-open')).toBe(true);
  });

  it('re-enters the top layer on bringToFront', async () => {
    const fixture = TestBed.createComponent(TopLayerHost);
    await fixture.whenStable();
    const directive = fixture.debugElement.query(By.directive(VTopLayerDirective)).injector.get(VTopLayerDirective);
    const hide = vi.spyOn(HTMLElement.prototype, 'hidePopover');

    directive.bringToFront();

    expect(hide).toHaveBeenCalledTimes(1);
    expect(fixture.nativeElement.querySelector('div').hasAttribute('data-popover-open')).toBe(true);
    hide.mockRestore();
  });
});
