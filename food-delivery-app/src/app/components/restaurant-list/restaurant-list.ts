import { Component, computed, inject, input, signal } from '@angular/core';
import { Restaurant } from '../../models/restaurant';
import { RestaurantData } from '../../services/restaurant-data';
import { RestaurantCard } from '../restaurant-card/restaurant-card';

@Component({
  imports: [RestaurantCard],
  selector: 'app-restaurant-list',
  styleUrl: './restaurant-list.css',
  templateUrl: './restaurant-list.html',
})
export class RestaurantList {
  restaurants = signal<Restaurant[]>([]);
  private data = inject(RestaurantData);
  query = input<string>("");
  cuisine = input<string>("");
  minRating = input<number>(0);

  constructor(){
    this.data.getRestaurants().subscribe((res: Restaurant[]) => {
      this.restaurants.set(res);
    });
  }

  filteredRestaurants = computed(() => {
    const q = this.query().toLowerCase();
    const r = this.restaurants();
    const c = this.cuisine().toLowerCase();
    return r.filter(restaurant =>
      (restaurant.name.toLowerCase().includes(q) ||
      restaurant.cuisine.toLowerCase().includes(q) ||
      !q) &&
      restaurant.cuisine.toLowerCase().includes(c) &&
      restaurant.rating >= this.minRating()
      
    )
  });
}
