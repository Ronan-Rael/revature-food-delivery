import { HttpClient } from '@angular/common/http';
import { inject, Injectable, Service } from '@angular/core';
import { Dish } from '../models/dish';
import { Observable } from 'rxjs';
import { Restaurant } from '../models/restaurant';



@Injectable({ providedIn: 'root' })
export class RestaurantData {
    private http = inject(HttpClient);
    private apiUrl = "http://localhost:3000/api";

    getAllDishes(): Observable<Dish[]>{
        return this.http.get<Dish[]>(this.apiUrl + '/dishes/');
    }

    getDish(dishId: number): Observable<Dish>{
        return this.http.get<Dish>(this.apiUrl + '/dishes/' + dishId);
    }

    getDishesRestaurant(restaurantId: number): Observable<Dish[]>{
        return this.http.get<Dish[]>(this.apiUrl + '/restaurants/' + restaurantId +'/dishes');
    }

    getRestaurant(restaurantId: number): Observable<Restaurant>{
        return this.http.get<Restaurant>(this.apiUrl + '/restaurants/' + restaurantId);
    }

    getRestaurants(): Observable<Restaurant[]>{
        return this.http.get<Restaurant[]>(this.apiUrl + '/restaurants');
    }
}
