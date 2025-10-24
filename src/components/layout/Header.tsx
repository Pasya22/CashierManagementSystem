import { Link } from 'react-router-dom';
import { type User } from '../../types';
import { useAuth } from '../../hooks/useAuth';
import { env } from '../../utils/env';

interface HeaderProps {
  user: User;
}

export const Header: React.FC<HeaderProps> = ({ user }) => {
  const { logout } = useAuth();

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center">
          <h2 className="text-xl font-semibold text-gray-800">
            Welcome, {user.nama_lengkap}
          </h2>
        </div>
        
        <div className="flex items-center space-x-4">
          <Link
            to={`/profil/${user.id_user}`}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-800"
          >
            {user.foto ? (
              <img
                src={`${env.PROFIL_URL}/${user.foto}`}
                alt="Profile"
                className="w-8 h-8 rounded-full"
              />
            ) : (
              <div className="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center">
                <span className="text-white text-sm">
                  {user.nama_lengkap.charAt(0).toUpperCase()}
                </span>
              </div>
            )}
            <span>Profile</span>
          </Link>
          
          <button
            onClick={logout}
            className="px-4 py-2 text-sm text-red-600 hover:text-red-800 border border-red-600 rounded-lg hover:bg-red-50 transition-colors"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};