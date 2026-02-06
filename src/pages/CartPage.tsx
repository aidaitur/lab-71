import { useState } from "react";
import { useAppDispatch, useAppSelector } from "../hooks";
import { removeFromCart, clearCart } from "../slices/cartSlice";
import { sendOrder } from "../slices/ordersSlice";
import { useNavigate } from "react-router-dom";

const CartPage = () => {
    const cart = useAppSelector(state => state.cart.items);
    const dishes = useAppSelector(state => state.dishes.items);
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [address, setAddress] = useState("");
    const [phone, setPhone] = useState("");

    const orderPrice = Object.entries(cart).reduce((sum, [id, qty]) => {
        const dish = dishes.find(d => d.id.toString() === id);
        return sum + (dish ? dish.price * qty : 0);
    }, 0);

    const delivery = Object.keys(cart).length > 0 ? 150 : 0;
    const total = orderPrice + delivery;

    const handleOrder = () => {
        dispatch(sendOrder({ items: cart, name, address, phone }));
        dispatch(clearCart());
        alert("Ваш заказ оформлен!");
        navigate("/");
    };

    const isDisabled = !name || !address || !phone || Object.keys(cart).length === 0;

    return (
        <div className="p-6 max-w-md mx-auto">
            <h1 className="text-2xl font-bold mb-6 text-center text-orange-600">
                Ваши заказы
            </h1>

            {Object.keys(cart).length === 0 ? (
                <p className="text-center text-gray-500 mb-6">Ваша корзина пуста</p>
            ) : (
                <ul className="mb-4">
                    {Object.entries(cart).map(([id, qty]) => {
                        const dish = dishes.find(d => d.id.toString() === id);
                        if (!dish) return null;
                        return (
                            <li key={id} className="flex justify-between items-center mb-2">
                                <span>{dish.title} x {qty}</span>
                                <button
                                    className="text-red-500 hover:underline"
                                    onClick={() => dispatch(removeFromCart(id))}
                                >
                                    Удалить
                                </button>
                            </li>
                        );
                    })}
                </ul>
            )}


            <div className="mb-4 ms-3">
                <p>Цена заказа: <span className="font-bold">{orderPrice} сом</span></p>
                <p>Доставка: <span className="font-bold">{delivery} сом</span></p>
                <p className="mt-2 text-lg font-bold">Итого: {total} сом</p>
            </div>


            <div className="mb-4">
                <input
                    type="text"
                    placeholder="Имя"
                    className="border p-2 w-full mb-2 rounded ms-3"
                    value={name}
                    onChange={e => setName(e.target.value)}
                />
                <input
                    type="text"
                    placeholder="Адрес"
                    className="border p-2 w-full mb-2 rounded ms-1"
                    value={address}
                    onChange={e => setAddress(e.target.value)}
                />
                <input
                    type="text"
                    placeholder="Телефон"
                    className="border p-2 w-full mb-2 rounded ms-1"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                />
            </div>

            <div className="flex gap-4 mx-3">
                <button
                    className={`flex-1 py-2 rounded text-black ${isDisabled ? "bg-gray-400 cursor-not-allowed" : "bg-green-500 hover:bg-green-600"}`}
                    disabled={isDisabled}
                    onClick={handleOrder}
                >
                    Оформить заказ
                </button>

                <button
                    className="flex-1 ms-3 py-2 rounded bg-gray-300 hover:bg-gray-400"
                    onClick={() => navigate("/")}
                >
                    Вернуться в меню
                </button>
            </div>
        </div>
    );
};

export default CartPage;
