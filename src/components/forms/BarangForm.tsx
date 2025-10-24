import React, { useState } from 'react';
import { useCreateBarangMutation, useUpdateBarangMutation } from '../../store/api/barangApi';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { type Barang, type Kategori } from '../../types';

interface BarangFormProps {
    barang?: Barang | null;
    kategori: Kategori[];
    onSuccess: () => void;
}

export const BarangForm: React.FC<BarangFormProps> = ({
    barang,
    kategori,
    onSuccess,
}) => {
    const [formData, setFormData] = useState({
        nama_barang: barang?.nama_barang || '',
        id_kategori: barang?.id_kategori || '',
        harga: barang?.harga || '',
        stok: barang?.stok || '',
    });
    const [gambar, setGambar] = useState<File | null>(null);
    const [errors, setErrors] = useState<{ [key: string]: string }>({});

    const [createBarang, { isLoading: creating }] = useCreateBarangMutation();
    const [updateBarang, { isLoading: updating }] = useUpdateBarangMutation();

    const isLoading = creating || updating;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrors({});

        const formDataToSend = new FormData();
        formDataToSend.append('nama_barang', formData.nama_barang);
        formDataToSend.append('id_kategori', formData.id_kategori.toString());
        formDataToSend.append('harga', formData.harga.toString());
        formDataToSend.append('stok', formData.stok.toString());

        if (gambar) {
            formDataToSend.append('gambar', gambar);
        }

        try {
            if (barang) {
                // Update barang
                await updateBarang({ id: barang.id_barang, data: formDataToSend }).unwrap();
            } else {
                // Create new barang
                await createBarang(formDataToSend).unwrap();
            }

            // Success - RTK Query akan auto refetch data
            onSuccess();
        } catch (error: any) {
            console.error('Form error:', error);
            setErrors(error.data?.errors || { general: 'Terjadi kesalahan' });
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setGambar(e.target.files[0]);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <Input
                label="Nama Barang"
                name="nama_barang"
                value={formData.nama_barang}
                onChange={handleChange}
                error={errors.nama_barang}
                required
            />

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Kategori
                </label>
                <select
                    name="id_kategori"
                    value={formData.id_kategori}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                >
                    <option value="">Pilih Kategori</option>
                    {kategori.map((kat) => (
                        <option key={kat.id_kategori} value={kat.id_kategori}>
                            {kat.nama_kategori}
                        </option>
                    ))}
                </select>
                {errors.id_kategori && (
                    <p className="mt-1 text-sm text-red-600">{errors.id_kategori}</p>
                )}
            </div>

            <Input
                label="Harga"
                name="harga"
                type="number"
                value={formData.harga}
                onChange={handleChange}
                error={errors.harga}
                required
            />

            <Input
                label="Stok"
                name="stok"
                type="number"
                value={formData.stok}
                onChange={handleChange}
                error={errors.stok}
                required
            />

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Gambar {barang ? '(Opsional)' : ''}
                </label>
                <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                {errors.gambar && (
                    <p className="mt-1 text-sm text-red-600">{errors.gambar}</p>
                )}
            </div>

            {errors.general && (
                <div className="p-3 bg-red-50 text-red-700 rounded-lg">
                    {errors.general}
                </div>
            )}

            <div className="flex justify-end space-x-3 pt-4">
                <Button
                    type="button"
                    variant="secondary"
                    onClick={onSuccess}
                    disabled={isLoading}
                >
                    Batal
                </Button>
                <Button
                    type="submit"
                    loading={isLoading}
                >
                    {barang ? 'Update' : 'Simpan'}
                </Button>
            </div>
        </form>
    );
};