import React, { useState, useEffect } from 'react';
import { useGetBarangQuery, useDeleteBarangMutation } from '../store/api/barangApi';
import { useGetKategoriQuery } from '../store/api/kategoriApi';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { BarangForm } from '../components/forms/BarangForm';
import { env } from '../utils/env';
import { type Barang } from '../types';

export const DataBarang: React.FC = () => {
    const [showModal, setShowModal] = useState(false);
    const [editingBarang, setEditingBarang] = useState<Barang | null>(null);

    const {
        data: barang = [],
        isLoading,
        error,
        refetch
    } = useGetBarangQuery(undefined, {
         refetchOnMountOrArgChange: true,
    });

    const { data: kategori = [] } = useGetKategoriQuery();
    const [deleteBarang, { isLoading: isDeleting }] = useDeleteBarangMutation();

    // Auto refetch ketika component pertama kali load
    useEffect(() => {
        console.log('DataBarang mounted - refetching data');
        refetch();
    }, []);

    // Debug ketika data berubah
    useEffect(() => {
        console.log('Barang data updated:', barang.length, 'items');
    }, [barang]);

    const handleEdit = (barang: Barang) => {
        setEditingBarang(barang);
        setShowModal(true);
    };

    const handleDelete = async (id: string) => {
        if (window.confirm('Apakah Anda yakin ingin menghapus barang ini?')) {
            try {
                await deleteBarang(id).unwrap();
                // Data akan auto refetch karena invalidatesTags
            } catch (error) {
                console.error('Error deleting barang:', error);
                alert('Gagal menghapus barang');
            }
        }
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setEditingBarang(null);
    };

    const handleSuccess = () => {
        handleCloseModal();
        // Manual refetch untuk memastikan data terbaru
        refetch();
    };

    const handleManualRefresh = () => {
        refetch();
        alert('Data diperbarui!');
    };

    if (isLoading) {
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
                        onClick={() => refetch()}
                        variant="secondary"
                        className="mt-2"
                    >
                        Coba Lagi
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Data Barang</h1>
                <div className="flex space-x-2">
                    <Button
                        onClick={handleManualRefresh}
                        variant="secondary"
                    >
                        🔄 Refresh Data
                    </Button>
                    <Button onClick={() => setShowModal(true)}>
                        + Tambah Barang
                    </Button>
                </div>
            </div>

            {/* Tampilkan jumlah data dan last updated */}
            <div className="mb-4 flex justify-between items-center text-sm text-gray-600">
                <span>Total: {barang.length} barang</span>
                <span>Terakhir update: {new Date().toLocaleTimeString('id-ID')}</span>
            </div>

            {/* Table implementation tetap sama */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Gambar
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Nama Barang
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Kategori
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Harga
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Stok
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Aksi
                            </th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {barang.map((item) => (
                            <tr key={item.id_barang} className="hover:bg-gray-50">
                                <td className="px-6 py-4 whitespace-nowrap">
                                    {item.gambar ? (
                                        <img
                                            src={`${env.UPLOAD_URL}/${item.gambar}`}
                                            alt={item.nama_barang}
                                            className="w-12 h-12 rounded-lg object-cover"
                                        />
                                    ) : (
                                        <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                                            <span className="text-gray-500 text-xs">No Image</span>
                                        </div>
                                    )}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm font-medium text-gray-900">
                                        {item.nama_barang}
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    {item.nama_kategori || 'No Category'}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                    Rp {item.harga?.toLocaleString('id-ID') || '0'}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${item.stok > 10 ? 'bg-green-100 text-green-800' :
                                            item.stok > 0 ? 'bg-yellow-100 text-yellow-800' :
                                                'bg-red-100 text-red-800'
                                        }`}>
                                        {item.stok}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                                    <button
                                        onClick={() => handleEdit(item)}
                                        className="text-blue-600 hover:text-blue-900 px-2 py-1 rounded hover:bg-blue-50"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(item.id_barang)}
                                        disabled={isDeleting}
                                        className="text-red-600 hover:text-red-900 disabled:opacity-50 px-2 py-1 rounded hover:bg-red-50"
                                    >
                                        {isDeleting ? 'Menghapus...' : 'Hapus'}
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {barang.length === 0 && !isLoading && (
                    <div className="text-center py-8">
                        <p className="text-gray-500">Tidak ada data barang</p>
                    </div>
                )}
            </div>

            <Modal
                isOpen={showModal}
                onClose={handleCloseModal}
                title={editingBarang ? 'Edit Barang' : 'Tambah Barang'}
            >
                <BarangForm
                    barang={editingBarang}
                    kategori={kategori}
                    onSuccess={handleSuccess}
                />
            </Modal>
        </div>
    );
};