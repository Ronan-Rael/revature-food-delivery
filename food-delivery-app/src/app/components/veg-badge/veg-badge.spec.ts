import { TestBed } from '@angular/core/testing';
import { VegBadge } from './veg-badge';

describe('VegBadge', () => {
  it('should show a green V', async () => {
    const fixture = TestBed.createComponent(VegBadge);
    await fixture.whenStable();

    const badge = fixture.nativeElement.querySelector('.badge') as HTMLElement;
    expect(badge.textContent?.trim()).toBe('V');
    expect(badge.classList).toContain('text-bg-success');
  });
});
