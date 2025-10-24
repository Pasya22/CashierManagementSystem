import { createSlice, type  PayloadAction } from '@reduxjs/toolkit';
import { type CartItem } from '../../types';

interface CartState {
    items: CartItem[];
}

const initialState: CartState = {
    items: JSON.parse(localStorage.getItem('cart') || '[]'),
};

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart: (state, action: PayloadAction<{ barang: any; jumlah: number }>) => {
            const { barang, jumlah } = action.payload;
            const existingItem = state.items.find(item => item.id_barang === barang.id_barang);

            if (existingItem) {
                existingItem.jumlah += jumlah;
                existingItem.total = existingItem.jumlah * existingItem.harga;
            } else {
                state.items.push({
                    id_barang: barang.id_barang,
                    nama_barang: barang.nama_barang,
                    harga: barang.harga,
                    jumlah,
                    total: jumlah * barang.harga,
                    diskon: barang.diskon?.diskon,
                });
            }

            localStorage.setItem('cart', JSON.stringify(state.items));
        },
        updateQuantity: (state, action: PayloadAction<{ id_barang: string; jumlah: number }>) => { // Ubah ke string
            const { id_barang, jumlah } = action.payload;
            const item = state.items.find(item => item.id_barang === id_barang);

            if (item) {
                if (jumlah <= 0) {
                    state.items = state.items.filter(item => item.id_barang !== id_barang);
                } else {
                    item.jumlah = jumlah;
                    item.total = jumlah * item.harga;
                }
            }

            localStorage.setItem('cart', JSON.stringify(state.items));
        },
        removeFromCart: (state, action: PayloadAction<string>) => { // Ubah ke string
            state.items = state.items.filter(item => item.id_barang !== action.payload);
            localStorage.setItem('cart', JSON.stringify(state.items));
        },
        clearCart: (state) => {
            state.items = [];
            localStorage.removeItem('cart');
        },
    },
});

export const { addToCart, updateQuantity, removeFromCart, clearCart } = cartSlice.actions;

export const selectCartItems = (state: { cart: CartState }) => state.cart.items;
export const selectCartTotal = (state: { cart: CartState }) =>
    state.cart.items.reduce((total, item) => total + item.total, 0);
export const selectCartItemCount = (state: { cart: CartState }) =>
    state.cart.items.reduce((count, item) => count + item.jumlah, 0);

export default cartSlice.reducer;