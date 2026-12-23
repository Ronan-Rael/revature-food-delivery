import { TestBed } from '@angular/core/testing';
import { ResterauntData } from './resteraunt-data';

describe('ResterauntData', () => {
  let service: ResterauntData;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ResterauntData);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
