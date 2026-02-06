import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../hooks";
import { fetchDishes } from "../slices/dishesSlice";
import { addToCart } from "../slices/cartSlice";
import { useNavigate } from "react-router-dom";

const Home = () => {
    const dispatch = useAppDispatch();
    const dishes = useAppSelector((state) => state.dishes.items);
    const cart = useAppSelector((state) => state.cart.items);
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(fetchDishes());
    }, [dispatch]);

    const handleAddToCart = (id: string) => {
        dispatch(addToCart(id));
    };

    const cartQuantity = Object.values(cart).reduce((a, b) => a + b, 0);

    return (
        <div className="container py-4">
            <h1 className="mb-4 text-center">Пиццерия 1</h1>

            <div className="row g-4">
                {dishes.map((d) => (
                    <div key={d.id} className="col-12 col-sm-6 col-md-4">
                        <div className="card h-100">
                            <img
                                src={d.image}
                                className="card-img-top"
                                alt={d.title}
                                style={{ height: "200px", objectFit: "cover" }}
                            />
                            <div className="card-body d-flex flex-column">
                                <h5 className="card-title">{d.title}</h5>
                                <p className="card-text">{d.price} сом</p>
                                <button
                                    className="btn btn-success mt-auto"
                                    onClick={() => handleAddToCart(d.id.toString())}
                                >
                                    Добавить в корзину
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {cartQuantity > 0 && (
                <button
                    className="btn btn-primary position-fixed"
                    style={{ bottom: "20px", right: "20px" }}
                    onClick={() => navigate("/cart")}
                >
                    Корзина ({cartQuantity})
                </button>
            )}
        </div>
    );
};

export default Home;
