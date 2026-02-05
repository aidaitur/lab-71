// types.ts
export interface Dish {
    id: number;
    title: string;
    price: number;
    image: string;
}

export interface CartItems {
    [id: string]: number;
}

export interface Order {
    items: CartItems;
    name: string;
    address: string;
    phone: string;
}
