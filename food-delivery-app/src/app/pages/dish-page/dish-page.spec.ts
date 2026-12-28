import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { DishPage } from './dish-page';

describe('DishPage', () => {
  let component: DishPage;
  let fixture: ComponentFixture<DishPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DishPage],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(DishPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it("should show the name of the dish's restaurant", async () => {
    const http = TestBed.inject(HttpTestingController);
    http
      .expectOne((req) => req.url.includes('/dishes/'))
      .flush({ id: 1, restaurantId: 7, name: 'Test Dish', price: 2 });
    http
      .expectOne((req) => req.url.endsWith('/restaurants/7'))
      .flush({ id: 7, name: 'Spice Hub' });
    await fixture.whenStable();

    expect(fixture.nativeElement.textContent).toContain('Spice Hub');
  });
});
