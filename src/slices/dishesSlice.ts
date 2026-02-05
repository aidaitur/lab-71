import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosApi from "../axiosApi";
import type {Dish} from "../types";

interface State {
    items: Dish[];
}

const initialState: State = {
    items: [],
};

export const fetchDishes = createAsyncThunk(
    "dishes/fetch",
    async () => {
        const res = await axiosApi.get("dishes.json");
        const data = res.data || {};

        return Object.keys(data).map(id => ({
            id,
            ...data[id],
        })) as Dish[];
    }
);

export const addDish = createAsyncThunk(
    "dishes/add",
    async (dish: Dish, { dispatch }) => {
        await axiosApi.post("dishes.json", dish);
        dispatch(fetchDishes());
    }
);

export const deleteDish = createAsyncThunk(
    "dishes/delete",
    async (id: string, { dispatch }) => {
        await axiosApi.delete(`dishes/${id}.json`);
        dispatch(fetchDishes());
    }
);

const slice = createSlice({
    name: "dishes",
    initialState,
    reducers: {},
    extraReducers: builder => {
        builder.addCase(fetchDishes.fulfilled, (state, action) => {
            state.items = action.payload;
        });
    },
});

export default slice.reducer;
