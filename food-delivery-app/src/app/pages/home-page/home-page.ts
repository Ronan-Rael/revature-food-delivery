import { Component, inject, signal } from '@angular/core';
import { RestaurantCard } from '../../components/restaurant-card/restaurant-card';
import { RestaurantData } from '../../services/restaurant-data';
import { Restaurant } from '../../models/restaurant';
import { RouterLink } from '@angular/router';


@Component({
  imports: [RestaurantCard, RouterLink],
  selector: 'app-home-page',
  styleUrl: './home-page.css',
  templateUrl: './home-page.html',
})
export class HomePage {
  private dataService = inject(RestaurantData);

  // Do I need a signal here?
  restaurants = signal<Restaurant[]>([]);

  constructor() {
    // Subscribe to restaurants
    this.dataService.getRestaurants().subscribe((res) => {
      
      // Set this.restaurants to the top 3 by rating
      this.restaurants.set(res
        .sort(
          (a, b) => {
            // Will return -1 if their rating is equal
            return a.rating > b.rating ? 1 : -1;
          }
        ).splice(0, 3)
      )
    })
  }
}
