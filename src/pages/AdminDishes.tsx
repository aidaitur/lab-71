import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../hooks";
import { fetchDishes, addDish, deleteDish } from "../slices/dishesSlice";
import type { Dish } from "../types";

const AdminDishes = () => {
    const dispatch = useAppDispatch();
    const dishes = useAppSelector(state => state.dishes.items);

    const [title, setTitle] = useState("");
    const [price, setPrice] = useState("");
    const [image, setImage] = useState("");

    useEffect(() => {
        dispatch(fetchDishes());
    }, [dispatch]);

    const handleAdd = () => {
        if (!title || !price || !image) return;

        const newDish: Dish = {
            id: Date.now(), // временный id, Firebase даст свой после поста
            title,
            price: +price,
            image,
        };
        dispatch(addDish(newDish));
        setTitle("");
        setPrice("");
        setImage("");
    };

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">Админ — Блюда</h1>

            <div className="flex gap-2 mb-4">
                <input
                    type="text"
                    placeholder="Название"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    className="border p-2 flex-1"
                />
                <input
                    type="number"
                    placeholder="Цена"
                    value={price}
                    onChange={e => setPrice(e.target.value)}
                    className="border p-2 w-32"
                />
                <input
                    type="text"
                    placeholder="Ссылка на изображение"
                    value={image}
                    onChange={e => setImage(e.target.value)}
                    className="border p-2 flex-1"
                />
                <button
                    className="bg-blue-500 text-white px-4 py-2 rounded"
                    onClick={handleAdd}
                >
                    Добавить
                </button>
            </div>

            <ul>
                {dishes.map(d => (
                    <li key={d.id} className="flex justify-between items-center mb-2 border p-2 rounded">
                        <div>
                            <span className="font-bold">{d.title}</span> — {d.price} сом
                        </div>
                        <button
                            className="text-red-500"
                            onClick={() => dispatch(deleteDish(d.id.toString()))}
                        >
                            Удалить
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default AdminDishes;
