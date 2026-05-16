import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import RoomCard from '../components/RoomCard';
import LoadingSpinner from '../components/LoadingSpinner';
import api from '../utils/api';
import { FiFilter, FiSearch } from 'react-icons/fi';

const ROOM_TYPES = ['all', 'single', 'double', 'suite', 'deluxe'];

const RoomsPage = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    type: 'all',
    minPrice: '',
    maxPrice: '',
    isAvailable: '',
  });

  const fetchRooms = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.type !== 'all') params.append('type', filters.type);
      if (filters.minPrice) params.append('minPrice', filters.minPrice);
      if (filters.maxPrice) params.append('maxPrice', filters.maxPrice);
      if (filters.isAvailable) params.append('isAvailable', filters.isAvailable);

      const res = await api.get(`/rooms?${params.toString()}`);
      setRooms(res.data.rooms);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  const handleFilter = (e) => {
    e.preventDefault();
    fetchRooms();
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero */}
      <div
        className="relative h-64 flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage:
            'linear-gradient(rgba(30,58,95,0.75), rgba(30,58,95,0.75)), url(https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80)',
        }}
      >
        <div className="text-center text-white">
          <h1 className="text-4xl font-bold font-serif mb-2">Rooms & Suites</h1>
          <p className="text-gray-300">Find your perfect accommodation</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-1">
        {/* Filters */}
        <form
          onSubmit={handleFilter}
          className="bg-white rounded-xl shadow-md p-6 mb-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end"
        >
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Room Type</label>
            <select
              value={filters.type}
              onChange={(e) => setFilters({ ...filters, type: e.target.value })}
              className="input-field"
            >
              {ROOM_TYPES.map((t) => (
                <option key={t} value={t} className="capitalize">
                  {t === 'all' ? 'All Types' : t.charAt(0).toUpperCase() + t.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Min Price ($)</label>
            <input
              type="number"
              placeholder="0"
              value={filters.minPrice}
              onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
              className="input-field"
              min="0"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Max Price ($)</label>
            <input
              type="number"
              placeholder="Any"
              value={filters.maxPrice}
              onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
              className="input-field"
              min="0"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Availability</label>
            <select
              value={filters.isAvailable}
              onChange={(e) => setFilters({ ...filters, isAvailable: e.target.value })}
              className="input-field"
            >
              <option value="">All</option>
              <option value="true">Available</option>
              <option value="false">Not Available</option>
            </select>
          </div>

          <button type="submit" className="btn-primary flex items-center justify-center gap-2">
            <FiFilter className="w-4 h-4" /> Filter
          </button>
        </form>

        {/* Results */}
        {loading ? (
          <LoadingSpinner fullScreen={false} />
        ) : rooms.length > 0 ? (
          <>
            <p className="text-gray-500 mb-6">{rooms.length} room{rooms.length !== 1 ? 's' : ''} found</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {rooms.map((room) => (
                <RoomCard key={room._id} room={room} />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-20">
            <FiSearch className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-xl text-gray-500">No rooms found matching your criteria.</p>
            <button
              onClick={() => {
                setFilters({ type: 'all', minPrice: '', maxPrice: '', isAvailable: '' });
                setTimeout(fetchRooms, 0);
              }}
              className="mt-4 btn-outline"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default RoomsPage;
