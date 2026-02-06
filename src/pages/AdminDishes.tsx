import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../hooks";
import { fetchDishes, addDish, deleteDish } from "../slices/dishesSlice";
import type { Dish } from "../types";

const AdminDishes = () => {
    const dispatch = useAppDispatch();
    const dishes = useAppSelector((state) => state.dishes.items);

    const [title, setTitle] = useState("");
    const [price, setPrice] = useState("");
    const [image, setImage] = useState("");

    useEffect(() => {
        dispatch(fetchDishes());
    }, [dispatch]);

    const handleAdd = () => {
        const newDish: Dish = {
            id: Date.now(),
            title,
            price: +price,
            image,
        };
        dispatch(addDish(newDish));
        setTitle("");
        setPrice("");
        setImage("");
    };

    const handleEdit = (dish: Dish) => {

        alert(`Редактировать: ${dish.title}`);
    };

    return (
        <div className="container py-4">
            <h1 className="mb-4 text-center">Блюда</h1>

            <div className="mb-4 d-flex flex-wrap gap-2">
                <input
                    type="text"
                    placeholder="Название"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="form-control"
                    style={{ maxWidth: "200px" }}
                />
                <input
                    type="number"
                    placeholder="Цена"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="form-control"
                    style={{ maxWidth: "120px" }}
                />
                <input
                    type="text"
                    placeholder="Ссылка на изображение"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    className="form-control"
                    style={{ maxWidth: "250px" }}
                />
                <button className="btn btn-primary" onClick={handleAdd}>
                    Добавить
                </button>
            </div>

            <ul className="list-group">
                {dishes.map((d) => (
                    <li
                        key={d.id}
                        className="list-group-item d-flex justify-content-between align-items-center"
                    >
            <span>
              {d.title} — {d.price} сом
            </span>
                        <div className="d-flex gap-2">
                            <button
                                className="btn btn-outline-warning btn-sm"
                                onClick={() => handleEdit(d)}
                            >
                                Редактировать
                            </button>
                            <button
                                className="btn btn-outline-danger btn-sm"
                                onClick={() => dispatch(deleteDish(d.id.toString()))}
                            >
                                Удалить
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default AdminDishes;
