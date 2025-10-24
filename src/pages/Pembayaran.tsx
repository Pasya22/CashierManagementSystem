import React, { useState, useEffect } from 'react';
import { type Barang } from '../types';
import { useGetBarangQuery } from '../store/api/barangApi';
import { useCreatePembayaranMutation } from '../store/api/pembayaranApi';
import { useCart } from '../hooks/useCart';
import { Button } from '../components/ui/Button';
import { env } from '../utils/env';

export const Pembayaran: React.FC = () => {
    const [barang, setBarang] = useState<Barang[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);

    const { cart, addToCart, updateQuantity, removeFromCart, clearCart, getTotal } = useCart();
    const { data: barangData, isLoading, error , refetch: refecthBarang} = useGetBarangQuery();
    const [createPembayaran, { isLoading: isCheckoutLoading }] = useCreatePembayaranMutation();

    useEffect(() => {
        if (barangData) {
            setBarang(barangData);
            setLoading(false);

            // Debug: cek struktur data
            console.log('Barang data loaded:', barangData);
            if (barangData.length > 0) {
                console.log('First item structure:', barangData[0]);
            }
        }
    }, [barangData]);

    const filteredBarang = barang.filter(item =>
        item.nama_barang?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleAddToCart = (item: Barang) => {
        // Pastikan item memiliki harga sebelum ditambahkan ke cart
        if (!item.harga) {
            console.error('Item has no price:', item);
            alert('Error: Barang tidak memiliki harga');
            return;
        }
        addToCart(item, 1);
    };

    const handleCheckout = async () => {
        if (cart.length === 0) {
            alert('Keranjang kosong!');
            return;
        }

        try {
            const payload = {
                items: cart.map(item => ({
                    id_barang: item.id_barang,
                    jumlah_barang: item.jumlah,
                }))
            };

            console.log('Checkout payload:', payload);
        await createPembayaran(payload).unwrap();
            clearCart();
            alert('Transaksi berhasil!');
            refecthBarang();
        } catch (error: any) {
            console.error('Error during checkout:', error);
            alert(error.data?.message || 'Terjadi kesalahan saat checkout');
        }
    };

    if (loading || isLoading) {
        return (
            <div className="p-6">
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                </div>
            </div>
        );
    }

    if (error) {
        console.error('Error loading barang:', error);
        return (
            <div className="p-6">
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <p className="text-red-700">Error loading data barang</p>
                    <Button
                        onClick={() => window.location.reload()}
                        variant="secondary"
                        className="mt-2"
                    >
                        Refresh Page
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-800 mb-6">Pembayaran</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Product List */}
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-lg shadow p-4 mb-4">
                        <input
                            type="text"
                            placeholder="Cari barang..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {filteredBarang.map(item => (
                            <div
                                key={item.id_barang}
                                className="bg-white rounded-lg shadow p-4 hover:shadow-md transition-shadow cursor-pointer"
                                onClick={() => handleAddToCart(item)} 
                            >
                                {item.gambar && (
                                    <img
                                        src={`${env.UPLOAD_URL}/${item.gambar}`}
                                        alt={item.nama_barang}
                                        className="w-full h-32 object-cover rounded-lg mb-2"
                                        onError={(e) => {
                                            (e.target as HTMLImageElement).style.display = 'none';
                                        }}
                                    />
                                )}
                                <h3 className="font-semibold text-sm mb-1">
                                    {item.nama_barang || 'No Name'}
                                </h3>
                                <p className="text-green-600 font-bold text-sm">
                                    Rp {item.harga ? item.harga.toLocaleString('id-ID') : '0'}
                                </p>
                                <p className="text-gray-500 text-xs">
                                    Stok: {item.stok || 0}
                                </p>
                                {!item.harga && (
                                    <p className="text-red-500 text-xs">Harga tidak tersedia</p>
                                )}
                            </div>
                        ))}
                    </div>

                    {filteredBarang.length === 0 && (
                        <div className="text-center py-8">
                            <p className="text-gray-500">Tidak ada barang yang ditemukan</p>
                        </div>
                    )}
                </div>

                {/* Cart */}
                <div className="bg-white rounded-lg shadow p-4">
                    <h2 className="text-lg font-semibold mb-4">Keranjang</h2>

                    <div className="space-y-3 max-h-96 overflow-y-auto">
                        {cart.map(item => (
                            <div key={item.id_barang} className="flex items-center justify-between border-b pb-2">
                                <div className="flex-1">
                                    <h4 className="font-medium text-sm">{item.nama_barang}</h4>
                                    <p className="text-gray-600 text-sm">
                                        {/* PERBAIKAN: Null safety untuk harga di cart */}
                                        Rp {(item.harga || 0).toLocaleString('id-ID')} x {item.jumlah}
                                    </p>
                                    {item.diskon && (
                                        <p className="text-orange-500 text-xs">Diskon: {item.diskon}%</p>
                                    )}
                                </div>

                                <div className="flex items-center space-x-2">
                                    <button
                                        onClick={() => updateQuantity(item.id_barang, item.jumlah - 1)}
                                        className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300"
                                        disabled={item.jumlah <= 1}
                                    >
                                        -
                                    </button>
                                    <span className="w-8 text-center">{item.jumlah}</span>
                                    <button
                                        onClick={() => updateQuantity(item.id_barang, item.jumlah + 1)}
                                        className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300"
                                    >
                                        +
                                    </button>
                                    <button
                                        onClick={() => removeFromCart(item.id_barang)}
                                        className="text-red-500 ml-2 hover:text-red-700"
                                    >
                                        🗑️
                                    </button>
                                </div>  
                            </div>
                        ))}
                    </div>

                    {cart.length === 0 && (
                        <div className="text-center py-8">
                            <p className="text-gray-500">Keranjang kosong</p>
                            <p className="text-gray-400 text-sm mt-2">Klik pada barang untuk menambah ke keranjang</p>
                        </div>
                    )}

                    {cart.length > 0 && (
                        <div className="mt-4 border-t pt-4">
                            <div className="flex justify-between items-center mb-4">
                                <span className="font-semibold">Total:</span>
                                <span className="text-xl font-bold text-green-600">
                                    Rp {getTotal().toLocaleString('id-ID')}
                                </span>
                            </div>

                            <div className="space-y-2">
                                <Button
                                    onClick={handleCheckout}
                                    loading={isCheckoutLoading}
                                    className="w-full bg-green-600 hover:bg-green-700"
                                >
                                    Bayar Sekarang
                                </Button>
                                <Button
                                    onClick={clearCart}
                                    variant="secondary"
                                    className="w-full"
                                >
                                    Kosongkan Keranjang
                                </Button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};