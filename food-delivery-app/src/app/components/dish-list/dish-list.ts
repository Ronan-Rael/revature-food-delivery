import { Component, inject, signal } from '@angular/core';
import { Dish } from '../../models/dish';
import { RestaurantData } from '../../services/restaurant-data';
import { ActivatedRoute } from '@angular/router';
import { VegBadge } from '../veg-badge/veg-badge';

@Component({
  imports: [VegBadge],
  selector: 'app-dish-list',
  styleUrl: './dish-list.css',
  templateUrl: './dish-list.html',
})
export class DishList {
  dishes = signal<Dish[]>([]);

  private data = inject(RestaurantData);

  id = 0;
  route = inject(ActivatedRoute);

  constructor(){
    this.id = Number(this.route.snapshot.paramMap.get('restaurantId'));
    this.data.getDishesRestaurant(this.id).subscribe((dishes: Dish[]) => {
      this.dishes.set(dishes);
    });
  }
}
