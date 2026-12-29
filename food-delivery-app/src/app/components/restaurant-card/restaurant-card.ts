import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Restaurant } from '../../models/restaurant';
import { Tag } from '../tag/tag';

@Component({
  imports: [RouterLink, Tag],
  selector: 'app-restaurant-card',
  styleUrl: './restaurant-card.css',
  templateUrl: './restaurant-card.html',
})
export class RestaurantCard {
  // Card is instantiated with its restaurant information
  restaurant = input.required<Restaurant>();
}
