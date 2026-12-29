import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DishDetailsCard } from './dish-details-card';

describe('DishDetailsCard', () => {
  let component: DishDetailsCard;
  let fixture: ComponentFixture<DishDetailsCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DishDetailsCard],
    }).compileComponents();

    fixture = TestBed.createComponent(DishDetailsCard);
    fixture.componentRef.setInput('dish', {
      id: 1,
      restaurantId: 1,
      img: '',
      name: 'Test Dish',
      description: '',
      category: '',
      price: 0,
      veg: true,
    });
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should update the quantity without allowing it to drop below one', () => {
    component.updateQuantity(2);
    expect(component.cartForm.controls.quantity.value).toBe(3);

    component.updateQuantity(-10);
    expect(component.cartForm.controls.quantity.value).toBe(1);
  });

  it('should recalculate the total cost when the quantity changes', () => {
    fixture.componentRef.setInput('dish', { ...component.dish(), price: 2.5 });
    expect(component.totalCost()).toBe(2.5);

    component.updateQuantity(2);
    expect(component.totalCost()).toBe(7.5);

    component.cartForm.controls.quantity.setValue(-2);
    expect(component.totalCost()).toBe(0);
  });

  it('should show the restaurant name in gray text', async () => {
    fixture.componentRef.setInput('restaurantName', 'Spice Hub');
    await fixture.whenStable();

    const name = fixture.nativeElement.querySelector('.text-body-secondary') as HTMLElement;
    expect(name?.textContent?.trim()).toBe('from Spice Hub');
  });

  it('should log the cart form value when adding to cart', () => {
    const consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {});

    component.cartForm.controls.quantity.setValue(2);
    component.addToCart();

    expect(consoleSpy).toHaveBeenCalledWith('Add to cart:', { quantity: 2 });
  });

  it('should not add to cart when the quantity is invalid', () => {
    const consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {});
    consoleSpy.mockClear();

    component.cartForm.controls.quantity.setValue(-2);
    component.addToCart();

    expect(consoleSpy).not.toHaveBeenCalled();
  });
});
