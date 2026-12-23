import { Routes } from '@angular/router';
// import { authGuard } from './core/guards/auth';
// ^ For authentication features, use t

export const routes: Routes = [
  // Home
  {
    path: '',
    pathMatch: 'full',
    title: 'Home | Food Delivery',
    loadComponent: () =>
      import('./pages/home-page/home-page').then((m) => m.HomePage),
  },

  // Restaurant list (search and filters can live in query params,
  // e.g. /restaurants?search=pizza&cuisine=Italian&rating=4)
  {
    path: 'restaurants',
    title: 'Restaurants | Food Delivery',
    loadComponent: () =>
      import('./pages/restaurants-page/restaurants-page').then(
        (m) => m.RestaurantsPage,
      ),
  },

  // Menu of one restaurant (filters: category, price, veg/non-veg)
  {
    path: 'restaurants/:restaurantId',
    title: 'Menu | Food Delivery',
    loadComponent: () =>
      import('./pages/menu-page/menu-page').then(
        (m) => m.MenuPage,
      ),
  },

  // Details of one dish, with Add to Cart
  {
    path: 'dishes/:dishId',
    title: 'Dish Details | Food Delivery',
    loadComponent: () =>
      import('./pages/dish-page/dish-page').then(
        (m) => m.DishPage,
      ),
  },

  // Login
  {
    path: 'login',
    title: 'Login | Food Delivery',
    loadComponent: () =>
      import('./pages/login-page/login-page').then((m) => m.LoginPage),
  },

  // Protected features: logged-in users only
  {
    path: 'cart',
    title: 'Cart | Food Delivery',
    // canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/cart-page/cart-page').then((m) => m.CartPage),
  },
  {
    path: 'checkout',
    title: 'Checkout | Food Delivery',
    // canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/checkout-page/checkout-page').then((m) => m.CheckoutPage),
  },

  // Not Found: the wildcard must stay last
  {
    path: '**',
    title: 'Page Not Found | Food Delivery',
    loadComponent: () =>
      import('./pages/not-found-page/not-found-page').then((m) => m.NotFoundPage),
  },
];