import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { Restaurant } from '../../models/restaurant';
import { RestaurantData } from '../../services/restaurant-data';
import { HomePage } from './home-page';

const restaurant = (id: number, rating: number): Restaurant => ({
  id,
  name: `Restaurant ${id}`,
  cuisine: '',
  rating,
  description: '',
  address: '',
});

describe('HomePage', () => {
  let component: HomePage;
  let fixture: ComponentFixture<HomePage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomePage],
      providers: [
        provideRouter([]),
        {
          provide: RestaurantData,
          useValue: {
            getRestaurants: () =>
              of([
                restaurant(1, 3.1),
                restaurant(2, 4.8),
                restaurant(3, 4.2),
                restaurant(4, 2.5),
                restaurant(5, 4.5),
              ]),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(HomePage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show the three highest-rated restaurants, best first', () => {
    expect(component.restaurants().map((r) => r.id)).toEqual([2, 5, 3]);
  });
});
