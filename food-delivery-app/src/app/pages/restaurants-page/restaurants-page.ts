import { Component, inject, signal } from '@angular/core';
import { Restaurant } from '../../models/restaurant';
import { Dish } from '../../models/dish';
import { RestaurantData } from '../../services/restaurant-data';
import { RestaurantList } from '../../components/restaurant-list/restaurant-list';
import { Searchbar } from '../../components/searchbar/searchbar';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [RestaurantList, Searchbar, CommonModule, FormsModule],
  selector: 'app-restaurants-page',
  styleUrl: './restaurants-page.css',
  templateUrl: './restaurants-page.html',
})
export class RestaurantsPage {
  items = signal<Restaurant[] | Dish[]>([]);
  private data = inject(RestaurantData);
  private query: string = "";

  cuisines = [
    "All",
    "Chinese",
    "Italian",
    "Indian",
    "Japanese",
    "Mexican",
    "American",
    "Other"
  ];

  minimumRating: number = 0;
  selectedCuisine: string | null = "All";

  onSearch(data: string){
    
    this.query = data;
  }
  
}
