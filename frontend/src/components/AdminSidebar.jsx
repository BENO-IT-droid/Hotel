import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  FiGrid,
  FiHome,
  FiCalendar,
  FiUsers,
  FiLogOut,
} from 'react-icons/fi';
import { MdTableRestaurant, MdHotel } from 'react-icons/md';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const navItems = [
  { to: '/admin', label: 'Dashboard', icon: FiGrid, exact: true },
  { to: '/admin/rooms', label: 'Rooms', icon: MdHotel },
  { to: '/admin/tables', label: 'Tables', icon: MdTableRestaurant },
  { to: '/admin/reservations', label: 'Reservations', icon: FiCalendar },
  { to: '/admin/users', label: 'Users', icon: FiUsers },
];

const AdminSidebar = () => {
  const location = useLocation();
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (item) => {
    if (item.exact) return location.pathname === item.to;
    return location.pathname.startsWith(item.to);
  };

  return (
    <aside className="w-64 min-h-screen bg-primary-700 text-white flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-primary-600">
        <Link to="/" className="flex items-center gap-2">
          <MdHotel className="w-7 h-7 text-gold-400" />
          <div>
            <p className="font-bold text-gold-400 font-serif">Grand Luxe</p>
            <p className="text-xs text-gray-400">Admin Panel</p>
          </div>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-sm font-medium ${
                isActive(item)
                  ? 'bg-gold-500 text-white'
                  : 'text-gray-300 hover:bg-primary-600 hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="p-4 border-t border-primary-600 space-y-1">
        <Link
          to="/"
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-primary-600 hover:text-white transition-colors text-sm font-medium"
        >
          <FiHome className="w-5 h-5" />
          Back to Site
        </Link>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-red-400 hover:bg-red-900 hover:text-red-300 transition-colors text-sm font-medium"
        >
          <FiLogOut className="w-5 h-5" />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;
