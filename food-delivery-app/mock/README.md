# Mock data model

The structure of the data in `db.json`. Update this file when the data changes.

## Restaurant (`/api/restaurants`)

| Field | Type | Notes |
|---|---|---|
| `id` | number | Unique |
| `name` | string | |
| `cuisine` | string | `American`, `Chinese`, `Indian`, `Italian`, `Japanese` or `Mexican` |
| `rating` | number | Out of 5, one decimal place |
| `description` | string | |
| `address` | string | |

## Dish (`/api/dishes`)

| Field | Type | Notes |
|---|---|---|
| `id` | number | Unique |
| `restaurantId` | number | `id` of the restaurant that serves the dish |
| `name` | string | |
| `description` | string | |
| `category` | string | `Starter`, `Main` or `Dessert` |
| `price` | number | |
| `veg` | boolean | `true` if vegetarian |

## User (`/api/users`)

Fake accounts for local testing only.

| Field | Type | Notes |
|---|---|---|
| `id` | number | Unique |
| `username` | string | |
| `password` | string | Plain text, mock only |
| `name` | string | Display name |

## Order (`/api/orders`)

The `orders` list starts empty and no order structure is defined yet. json-server assigns an `id` to each new order and stores whatever other fields are sent. Document them here once checkout is built.

## Relationships

A restaurant has many dishes, linked by `Dish.restaurantId`. `/api/restaurants/{id}/dishes` returns one restaurant's dishes.
