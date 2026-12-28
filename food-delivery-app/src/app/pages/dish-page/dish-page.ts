import { Component, inject, signal } from '@angular/core';
import { RestaurantData } from '../../services/restaurant-data';
import { Dish } from '../../models/dish';
import { ActivatedRoute } from '@angular/router';
import { DishDetailsCard } from '../../components/dish-details-card/dish-details-card';

@Component({
  imports: [DishDetailsCard],
  selector: 'app-dish-page',
  styleUrl: './dish-page.css',
  templateUrl: './dish-page.html',
})
export class DishPage {
  private dataService = inject(RestaurantData);

  id = 0;
  route = inject(ActivatedRoute);

  dish = signal<Dish | null>(null);
  restaurantName = signal('');

  constructor(){
    // Extract dish id from route parameter
    this.id = Number(this.route.snapshot.paramMap.get('dishId'));

    this.dataService.getDish(this.id).subscribe((res: Dish) => {
      this.dish.set(res);
      this.dataService.getRestaurant(res.restaurantId).subscribe((restaurant) => {
        this.restaurantName.set(restaurant.name);
      });
    });
  }
}
