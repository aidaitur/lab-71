import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../hooks";
import { fetchOrders, completeOrder } from "../slices/ordersSlice";
import { fetchDishes } from "../slices/dishesSlice";
import type { Order } from "../types";

const AdminOrders = () => {
    const dispatch = useAppDispatch();
    const orders: Order[] = useAppSelector(state => state.orders.orders);
    const dishes = useAppSelector(state => state.dishes.items);

    useEffect(() => {
        dispatch(fetchDishes());
        dispatch(fetchOrders());
    }, [dispatch]);

    const calculateTotal = (items: Record<string, number>) =>
        Object.entries(items).reduce((sum, [id, qty]) => {
            const dish = dishes.find(d => d.id.toString() === id);
            return sum + (dish ? dish.price * qty : 0);
        }, 0) + 150; // доставка фиксированная

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">Админ — Заказы</h1>

            {orders.length === 0 && <p>Нет заказов</p>}

            <ul>
                {orders.map((order, index) => (
                    <li key={index} className="border p-4 mb-2 rounded">
                        <p><b>Имя:</b> {order.name}</p>
                        <p><b>Адрес:</b> {order.address}</p>
                        <p><b>Телефон:</b> {order.phone}</p>
                        <p><b>Сумма:</b> {calculateTotal(order.items)} сом</p>
                        <ul className="mt-2 mb-2">
                            {Object.entries(order.items).map(([id, qty]) => {
                                const dish = dishes.find(d => d.id.toString() === id);
                                if (!dish) return null;
                                return (
                                    <li key={id}>
                                        {dish.title} x {qty}
                                    </li>
                                );
                            })}
                        </ul>
                        <button
                            className="bg-red-500 text-white px-4 py-2 rounded"
                            onClick={() => dispatch(completeOrder(order.name))}
                        >
                            Complete Order
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default AdminOrders;
