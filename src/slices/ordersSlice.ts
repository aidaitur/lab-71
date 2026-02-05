import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosApi from "../axiosApi";
import type {Order} from "../types";

interface State {
    orders: Order[];
}

const initialState: State = {
    orders: [],
};

export const fetchOrders = createAsyncThunk(
    "orders/fetch",
    async () => {
        const res = await axiosApi.get("orders.json");
        const data = res.data || {};

        return Object.keys(data).map(id => ({
            id,
            ...data[id],
        })) as Order[];
    }
);

export const sendOrder = createAsyncThunk(
    "orders/send",
    async (order: Order) => {
        await axiosApi.post("orders.json", order);
    }
);

export const completeOrder = createAsyncThunk(
    "orders/delete",
    async (id: string, { dispatch }) => {
        await axiosApi.delete(`orders/${id}.json`);
        dispatch(fetchOrders());
    }
);

const slice = createSlice({
    name: "orders",
    initialState,
    reducers: {},
    extraReducers: builder => {
        builder.addCase(fetchOrders.fulfilled, (state, action) => {
            state.orders = action.payload;
        });
    },
});

export default slice.reducer;
