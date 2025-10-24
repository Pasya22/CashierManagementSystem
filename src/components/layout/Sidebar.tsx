import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAppSelector } from '../../hooks/redux';

export const Sidebar: React.FC = () => {
    const location = useLocation();
    const { user } = useAppSelector((state) => state.auth);

    const isAdmin = user?.id_role === true;

    // Menu untuk admin (semua akses)
    const adminMenu = [
        { path: '/dashboard', label: 'Dashboard', icon: '📊', roles: ['Admin', 'Customer'] },
        { path: '/databarang', label: 'Data Barang', icon: '📦', roles: ['Admin'] },
        { path: '/pembayaran', label: 'Pembayaran', icon: '💳', roles: ['Admin', 'Customer'] },
        { path: '/datakategori', label: 'Kategori', icon: '🏷️', roles: ['Admin'] },
        { path: '/datadiskon', label: 'Diskon', icon: '🎫', roles: ['Admin'] },
        { path: '/laporan', label: 'Laporan', icon: '📋', roles: ['Admin'] },
    ];

    // Menu untuk user (hanya transaksi)
    const userMenu = [
        { path: '/dashboard', label: 'Dashboard', icon: '📊', roles: ['Admin', 'Customer'] },
        { path: '/pembayaran', label: 'Pembayaran', icon: '💳', roles: ['Admin', 'Customer'] },
    ];

    // Pilih menu berdasarkan role
    const menuItems = isAdmin ? adminMenu : userMenu;

    // Filter menu berdasarkan role user
    const filteredMenu = menuItems.filter(item =>
        item.roles.includes(user?.id_role || '')
    );

    return (
        <div className="w-64 bg-gray-800 text-white min-h-screen">
            <div className="p-4">
                <h1 className="text-xl font-bold">POS System</h1>
                <div className="text-sm text-gray-300 mt-1">
                    {user?.nama_lengkap}
                    <span className="ml-2 px-2 py-1 bg-blue-600 rounded-full text-xs">
                        {user?.id_role?.toString()}
                    </span>
                </div>
            </div>

            <nav className="mt-8">
                {filteredMenu.map(item => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`
              flex items-center px-4 py-3 text-gray-300 hover:bg-gray-700 hover:text-white transition-colors
              ${location.pathname === item.path ? 'bg-gray-900 text-white' : ''}
            `}
                    >
                        <span className="mr-3">{item.icon}</span>
                        {item.label}
                    </Link>
                ))}
            </nav>
        </div>
    );
};