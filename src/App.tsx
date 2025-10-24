import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAppSelector } from './hooks/redux';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { DataBarang } from './pages/DataBarang';
import { Pembayaran } from './pages/Pembayaran';
// import { DataKategori } from './pages/DataKategori';
// import { DataDiskon } from './pages/DataDiskon';
// import { Laporan } from './pages/Laporan';
// import { Profil } from './pages/Profil';

function App() {
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);

  if (!isAuthenticated) {
    return <Login />;
  }

  return (
    <Router>
      <div className="flex h-screen bg-gray-100">
        <Sidebar />

        <div className="flex-1 flex flex-col overflow-hidden">
          <Header user={user!} />

          <main className="flex-1 overflow-y-auto">
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/databarang" element={<DataBarang />} />
              <Route path="/pembayaran" element={<Pembayaran />} />
              {/* <Route path="/datakategori" element={<DataKategori />} />
              <Route path="/datadiskon" element={<DataDiskon />} />
              <Route path="/laporan" element={<Laporan />} />
              <Route path="/profil/:id" element={<Profil />} /> */}
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;