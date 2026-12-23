export interface Order{
    id: number,
    userId: number,
    restaurantId: number,
    items: [
        {
            dishId: number,
            quantity: number
        },
        {
            dishId: number,
            quantity: number
        }
    ],
    total: number,
    phone: string,
    status: string,
    createdAt: Date
}