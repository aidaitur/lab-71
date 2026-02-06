import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../hooks";
import { fetchOrders, completeOrder } from "../slices/ordersSlice";
import { fetchDishes } from "../slices/dishesSlice";
import type { Order, CartItems } from "../types";

const AdminOrders = () => {
    const dispatch = useAppDispatch();
    const orders: Order[] = useAppSelector((state) => state.orders.orders);
    const dishes = useAppSelector((state) => state.dishes.items);

    useEffect(() => {
        dispatch(fetchDishes());
        dispatch(fetchOrders());
    }, [dispatch]);

    const calculateTotal = (items?: CartItems) =>
        Object.entries(items ?? {}).reduce((sum, [id, qty]) => {
            const dish = dishes.find((d) => d.id.toString() === id);
            return sum + (dish ? dish.price * qty : 0);
        }, 0) + (items && Object.keys(items).length > 0 ? 150 : 0);

    return (
        <div className="container py-4">
            <h1 className="mb-4 text-center">Заказы</h1>

            {orders.length === 0 && <p className="text-center text-muted">Нет заказов</p>}

            <ul className="list-group">
                {orders.map((order, index) => (
                    <li key={index} className="list-group-item mb-3">
                        <p>
                            <strong>Имя:</strong> {order.name}
                        </p>
                        <p>
                            <strong>Адрес:</strong> {order.address}
                        </p>
                        <p>
                            <strong>Телефон:</strong> {order.phone}
                        </p>
                        <p>
                            <strong>Сумма:</strong> {calculateTotal(order.items)} сом
                        </p>

                        {order.items && Object.keys(order.items).length > 0 ? (
                            <ul className="list-group list-group-flush mb-2">
                                {Object.entries(order.items).map(([id, qty]) => {
                                    const dish = dishes.find((d) => d.id.toString() === id);
                                    if (!dish) return null;
                                    return (
                                        <li key={id} className="list-group-item p-1">
                                            {dish.title} x {qty}
                                        </li>
                                    );
                                })}
                            </ul>
                        ) : (
                            <p>Нет блюд в заказе</p>
                        )}

                        <button
                            className="btn btn-danger"
                            onClick={() => {
                                if (order.name) dispatch(completeOrder(order.name));
                            }}
                        >
                            Изменить заказ
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default AdminOrders;
