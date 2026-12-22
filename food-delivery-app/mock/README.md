# Mock data model

The structure of the data in `db.json`. Update this file when the data changes. 

## Endpoints

`server.js` serves the same paths as the Spring Boot API will. Other paths and methods return `404`. Restart the mock after editing `server.js` or `db.json`.

| Method | Endpoint | Used for | Access | Request | Response |
|---|---|---|---|---|---|
| `POST` | `/api/auth/login` | Log in | Public | `username`, `password` | `token`, `user` |
| `GET` | `/api/auth/me` | Restore the logged-in user | USER | | User |
| `GET` | `/api/restaurants` | Search and filter | Public | `q`, `cuisine`, `minRating` | Restaurant[] |
| `GET` | `/api/restaurants/{id}` | One restaurant | Public | | Restaurant |
| `GET` | `/api/restaurants/{id}/dishes` | Dishes of one restaurant | Public | | Dish[] |
| `GET` | `/api/dishes` | Search and filter | Public | `category`, `minPrice`, `maxPrice`, `veg` | Dish[] |
| `GET` | `/api/dishes/{id}` | One dish | Public | | Dish |
| `GET` | `/api/cart` | Cart items and total | USER | | Cart |
| `POST` | `/api/cart/items` | Add to cart | USER | `dishId`, `quantity` | Cart |
| `PUT` | `/api/cart/items/{id}` | Change quantity | USER | `quantity` | Cart |
| `DELETE` | `/api/cart/items/{id}` | Remove item | USER | | Cart |
| `POST` | `/api/orders` | Place an order from the cart | USER | `paymentMethod`, `cardNumber`, `phone` | Order |

USER endpoints need the header `Authorization: Bearer <token>` and return `401` without it. The mock token is not a real JWT.

Request and response fields that the project spec does not name, such as `token`, are our choice.

## Errors

Failed requests return the status code and this body:

```json
{ "message": "Missing or invalid token" }
```

| Status | When |
|---|---|
| `400` | Invalid `dishId`, `quantity` or `paymentMethod`, a `CARD` order without `cardNumber`, or ordering with an empty cart |
| `401` | Wrong username or password, or a missing or invalid token |
| `404` | Unknown path or method, or no such restaurant, dish or cart item |
| `409` | Adding a dish from a different restaurant than those in the cart |

A `404` for a missing restaurant or dish comes from json-server and has an empty body, `{}`. `/api/restaurants/{id}/dishes` returns `200` with `[]` for a restaurant that does not exist.

## Restaurant (`/api/restaurants`) - `GET`

| Field | Type | Notes |
|---|---|---|
| `id` | number | Unique |
| `name` | string | |
| `cuisine` | string | `American`, `Chinese`, `Indian`, `Italian`, `Japanese` or `Mexican` |
| `rating` | number | Out of 5, one decimal place |
| `description` | string | |
| `address` | string | |

## Dish (`/api/dishes`) - `GET`

| Field | Type | Notes |
|---|---|---|
| `id` | number | Unique |
| `restaurantId` | number | `id` of the restaurant that serves the dish |
| `name` | string | |
| `description` | string | |
| `category` | string | `Starter`, `Main` or `Dessert` |
| `price` | number | |
| `veg` | boolean | `true` if vegetarian |

## User (`/api/auth/login` - `POST`, `/api/auth/me` - `GET`)

The API has no `/users` endpoint. The `users` list in `db.json` is what login checks against. Fake accounts for local testing only.

| Field | Type | Notes |
|---|---|---|
| `id` | number | Unique |
| `username` | string | |
| `password` | string | Plain text, mock only. The real API never returns it |
| `name` | string | Display name |
| `phone` | string | Optional |
| `street` | string | Orders are delivered to this address |
| `city` | string | |
| `state` | string | |
| `zip` | string | |

## Order (`/api/orders`) - `POST`

An order holds dishes from one restaurant only. It is delivered to the address of its user.

| Field | Type | Notes |
|---|---|---|
| `id` | number | Assigned by json-server |
| `userId` | number | `id` of the user who ordered |
| `restaurantId` | number | `id` of the restaurant |
| `items` | array | The cart's items at time of order, without their `id` (`dishId`, `quantity`) |
| `total` | number | Sum of each dish's `price` x `quantity` for each item in order |
| `phone` | string | Defaults to the user's phone |
| `paymentMethod` | string | `CASH` or `CARD` |
| `cardNumber` | string | Only for `CARD`. Fake numbers only, such as `1111222233334444` |
| `status` | string | `PLACED`, `CANCELLED` or `DELIVERED`. New orders start as `PLACED` |
| `createdAt` | string | ISO 8601 date and time |

## Cart (`/api/cart`) - `GET`

The mock keeps carts until it restarts. A cart holds dishes from one restaurant only, and adding a dish from another returns `409`.

| Field | Type | Notes |
|---|---|---|
| `items` | CartItem[] | |
| `total` | number | Sum of each dish's `price` x `quantity` |

### CartItem (`/api/cart/items` - `POST`, `/api/cart/items/{id}` - `PUT`, `DELETE`)

| Field | Type | Notes |
|---|---|---|
| `id` | number | Used in `/api/cart/items/{id}` |
| `dishId` | number | `id` of the dish |
| `quantity` | number | |