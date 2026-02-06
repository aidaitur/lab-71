import { useAppDispatch, useAppSelector } from "../hooks";
import { removeFromCart, clearCart } from "../slices/cartSlice";
import { useNavigate } from "react-router-dom";

interface CartItem {
    id: string;
    title: string;
    qty: number;
    price: number;
}

const CartPageSimple: React.FC = () => {
    const cartRecord = useAppSelector((state) => state.cart.items);
    const dishes = useAppSelector((state) => state.dishes.items);
    const dispatch = useAppDispatch();
    const navigate = useNavigate();


    const cart: CartItem[] = Object.entries(cartRecord).map(([id, qty]) => {
        const dish = dishes.find((d) => d.id.toString() === id);
        return {
            id,
            title: dish ? dish.title : "Неизвестное блюдо",
            qty,
            price: dish ? dish.price : 0,
        };
    });

    const orderPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const delivery = cart.length > 0 ? 150 : 0;
    const total = orderPrice + delivery;

    return (
        <div className="container py-5" style={{ maxWidth: "500px" }}>
            <h1 className="mb-4 text-center text-black">Корзина</h1>

            {cart.length === 0 ? (
                <p className="text-center text-muted mb-4">Ваша корзина пуста</p>
            ) : (
                <ul className="list-group mb-4">
                    {cart.map((item: CartItem) => (
                        <li
                            key={item.id}
                            className="list-group-item d-flex justify-content-between align-items-center"
                        >
                            <div>
                                {item.title} x {item.qty} = {item.price * item.qty} сом
                            </div>
                            <button
                                className="btn btn-sm btn-outline-danger"
                                onClick={() => dispatch(removeFromCart(item.id))}
                            >
                                Удалить
                            </button>
                        </li>
                    ))}
                </ul>
            )}

            {cart.length > 0 && (
                <div className="mb-4 p-3 bg-light rounded shadow-sm">
                    <p>
                        Цена заказа: <strong>{orderPrice} сом</strong>
                    </p>
                    <p>
                        Доставка: <strong>{delivery} сом</strong>
                    </p>
                    <p className="fw-bold fs-5">Итого: {total} сом</p>
                </div>
            )}

            <div className="d-flex gap-2">
                <button
                    className="btn btn-secondary flex-grow-1"
                    onClick={() => navigate("/")}
                >
                    Вернуться в меню
                </button>
                {cart.length > 0 && (
                    <button
                        className="btn btn-danger flex-grow-1"
                        onClick={() => dispatch(clearCart())}
                    >
                        Очистить корзину
                    </button>
                )}
            </div>
        </div>
    );
};

export default CartPageSimple;
