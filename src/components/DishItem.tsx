import { useDispatch } from "react-redux";
import { addToCart } from "../slices/cartSlice";
import type {Dish} from "../types";


interface DishItemProps {
    dish: Dish;
}

const DishItem = ({ dish }: DishItemProps) => {
    const dispatch = useDispatch();

    return (
        <div
            style={{
                border: "1px solid gray",
                padding: "10px",
                width: "150px",
                cursor: "pointer",
            }}
            onClick={() => dispatch(addToCart(String(dish.id)))}
        >
            <img src={dish.image} width="100%" alt={dish.title} />
            <h3>{dish.title}</h3>
            <p>{dish.price} som</p>
        </div>
    );
};

export default DishItem;
