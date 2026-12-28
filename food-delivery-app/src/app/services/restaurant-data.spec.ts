import { TestBed } from '@angular/core/testing';
import { RestaurantData } from './restaurant-data';

describe('RestaurantData', () => {
  let service: RestaurantData;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RestaurantData);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
