import { Component, inject, signal } from '@angular/core';
import { RestaurantData } from '../../services/restaurant-data';
import { Dish } from '../../models/dish';
import { ActivatedRoute } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-dish-page',
  styleUrl: './dish-page.css',
  templateUrl: './dish-page.html',
})
export class DishPage {
  private dataService = inject(RestaurantData);

  id = 0;
  route = inject(ActivatedRoute);

  dish = signal<Dish | null>(null);

  constructor(){
    this.id = Number(this.route.snapshot.paramMap.get('dishId'));
    // console.log(this.id);
    this.dataService.getDish(this.id).subscribe((res: Dish) => {
      this.dish.set(res);
    });
  }
}
