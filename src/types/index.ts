export interface User {
    id_user: string;
    username: string;
    nama_lengkap: string;
    telephone: string;
    email: string;
    foto?: string; 
    id_role: string;
}

export interface Roles {
    id_role: string,
    role: string
};

export interface Kategori {
    id_kategori: string;
    nama_kategori: string;
}

export interface Barang {
    id_barang: string;
    nama_barang: string;
    harga: number;
    stok: number;
    gambar?: string;
    id_kategori: string;
    nama_kategori: string
    diskon?: Diskon;
}

export interface Diskon {
    id_diskon: string;
    id_barang: string;
    diskon: number;
    barang?: Barang;
}

export interface Pembayaran {
    id_pembayaran: string;
    id_barang: string;
    id_user: string;
    jumlah_barang: number;
    total_harga: number;
    created_at: string;
    barang?: Barang;
    user?: User;
}

export interface CartItem {
    id_barang: string;
    nama_barang: string;
    harga: number;
    jumlah: number;
    total: number;
    diskon?: number;
}