export interface Dish {
    id?: string;
    title: string;
    price: number;
    image: string;
}

export interface Order {
    id?: string;
    items: Record<string, number>;
    name: string;
    address: string;
    phone: string;
}
