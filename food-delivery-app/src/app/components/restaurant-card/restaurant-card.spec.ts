import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RestaurantCard } from './restaurant-card';

describe('RestaurantCard', () => {
  let component: RestaurantCard;
  let fixture: ComponentFixture<RestaurantCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RestaurantCard],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(RestaurantCard);
    fixture.componentRef.setInput('restaurant', {
      id: 1,
      name: 'Test Restaurant',
      cuisine: '',
      rating: 0,
      description: '',
      address: '',
    });
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
