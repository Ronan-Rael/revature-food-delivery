import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Tag } from './tag';

describe('Tag', () => {
  let fixture: ComponentFixture<Tag>;

  const badge = () => fixture.nativeElement.querySelector('.badge') as HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Tag],
    }).compileComponents();

    fixture = TestBed.createComponent(Tag);
    fixture.componentRef.setInput('label', 'Dessert');
    await fixture.whenStable();
  });

  it('should show the label in a gray badge by default', () => {
    expect(badge().textContent?.trim()).toBe('Dessert');
    expect(badge().classList).toContain('text-bg-secondary');
  });

  it('should use the given color', async () => {
    fixture.componentRef.setInput('color', 'success');
    await fixture.whenStable();

    expect(badge().classList).toContain('text-bg-success');
    expect(badge().classList).not.toContain('text-bg-secondary');
  });
});
