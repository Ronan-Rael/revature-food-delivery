import { Component, inject, signal } from '@angular/core';
import { Dish } from '../../models/dish';
import { RestaurantData } from '../../services/restaurant-data';
import { ActivatedRoute } from '@angular/router';
import { DishList } from '../../components/dish-list/dish-list';

@Component({
  imports: [DishList],
  selector: 'app-menu-page',
  styleUrl: './menu-page.css',
  templateUrl: './menu-page.html',
})
export class MenuPage {
}
