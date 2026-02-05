import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface CartState {
    items: Record<string, number>;
}

const initialState: CartState = {
    items: {},
};

const slice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addToCart(state, action: PayloadAction<string>) {
            const id = action.payload;
            state.items[id] = (state.items[id] || 0) + 1;
        },
        removeFromCart(state, action: PayloadAction<string>) {
            delete state.items[action.payload];
        },
        clearCart(state) {
            state.items = {};
        },
    },
});

export const { addToCart, removeFromCart, clearCart } =
    slice.actions;

export default slice.reducer;
