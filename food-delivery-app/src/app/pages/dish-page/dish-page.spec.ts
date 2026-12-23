import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DishPage } from './dish-page';

describe('DishPage', () => {
  let component: DishPage;
  let fixture: ComponentFixture<DishPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DishPage],
    }).compileComponents();

    fixture = TestBed.createComponent(DishPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
