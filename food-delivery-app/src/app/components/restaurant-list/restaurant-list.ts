import { Component, inject, signal } from '@angular/core';
import { Restaurant } from '../../models/restaurant';
import { RestaurantData } from '../../services/restaurant-data';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-restaurant-list',
  styleUrl: './restaurant-list.css',
  templateUrl: './restaurant-list.html',
})
export class RestaurantList {
  restaurants = signal<Restaurant[]>([]);
  private data = inject(RestaurantData);

  constructor(){
    this.data.getRestaurants().subscribe((res: Restaurant[]) => {
      this.restaurants.set(res);
    });
  }
}
