import { Component, inject, signal } from '@angular/core';
import { Restaurant } from '../../models/restaurant';
import { Dish } from '../../models/dish';
import { RestaurantData } from '../../services/restaurant-data';
import { RestaurantList } from '../../components/restaurant-list/restaurant-list';

@Component({
  imports: [RestaurantList],
  selector: 'app-restaurants-page',
  styleUrl: './restaurants-page.css',
  templateUrl: './restaurants-page.html',
})
export class RestaurantsPage {
  items = signal<Restaurant[] | Dish[]>([]);
  private data = inject(RestaurantData);

  
}
