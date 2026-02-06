import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../hooks";
import { fetchDishes } from "../slices/dishesSlice";
import { addToCart } from "../slices/cartSlice";
import { useNavigate } from "react-router-dom";

const Home = () => {
    const dispatch = useAppDispatch();
    const dishes = useAppSelector(state => state.dishes.items);
    const cart = useAppSelector(state => state.cart.items);
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(fetchDishes());
    }, [dispatch]);

    const handleAddToCart = (id: string) => {
        dispatch(addToCart(id));
    };

    const cartQuantity = Object.values(cart).reduce((a, b) => a + b, 0);

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">Пиццерия 1</h1>

            <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 ">
                {dishes.map(d => (
                    <li key={d.id} className="border p-4 rounded flex flex-col mt-2">
                        <img
                            src={d.image}
                            alt={d.title}
                            className="mb-2 rounded h-40 object-cover"
                        />
                        <h2 className="font-bold mb-1">{d.title}</h2>
                        <p className="mb-2">{d.price} сом</p>
                        <button
                            className="bg-green-500 text-black px-2 py-1 rounded mt-auto"
                            onClick={() => handleAddToCart(d.id.toString())}
                        >
                            Добавить в корзину
                        </button>
                    </li>
                ))}
            </ul>

            {cartQuantity > 0 && (
                <button
                    className="fixed bottom-4 right-4 bg-blue-500 text-black px-4 py-2 rounded"
                    onClick={() => navigate("/cart")}
                >
                    Корзина ({cartQuantity})
                </button>
            )}
        </div>
    );
};

export default Home;
