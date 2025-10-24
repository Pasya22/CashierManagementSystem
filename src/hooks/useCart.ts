import { useAppDispatch, useAppSelector } from './redux';
import {
    addToCart as addToCartAction,
    updateQuantity as updateQuantityAction,
    removeFromCart as removeFromCartAction,
    clearCart as clearCartAction,
    selectCartItems,
    selectCartTotal,
    selectCartItemCount,
} from '../store/slices/cartSlice';

export const useCart = () => {
    const dispatch = useAppDispatch();
    const items = useAppSelector(selectCartItems);
    const total = useAppSelector(selectCartTotal);
    const itemCount = useAppSelector(selectCartItemCount);

    const addToCart = (barang: any, jumlah: number) => {
        dispatch(addToCartAction({ barang, jumlah }));``
    };

    const updateQuantity = (id_barang: string, jumlah: number) => {
        dispatch(updateQuantityAction({ id_barang, jumlah }));
    };

    const removeFromCart = (id_barang: string) => {
        dispatch(removeFromCartAction(id_barang));
    };

    const clearCart = () => {
        dispatch(clearCartAction());
    };

    return {
        cart: items,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        getTotal: () => total,
        getItemCount: () => itemCount,
    };
};