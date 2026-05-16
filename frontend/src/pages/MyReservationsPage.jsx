import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ReservationCard from '../components/ReservationCard';
import LoadingSpinner from '../components/LoadingSpinner';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { FiCalendar } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const MyReservationsPage = () => {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  const fetchReservations = async () => {
    setLoading(true);
    try {
      const res = await api.get('/reservations/my');
      setReservations(res.data.reservations);
    } catch (err) {
      toast.error('Failed to load reservations');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  const handleCancel = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this reservation?')) return;
    try {
      await api.delete(`/reservations/${id}`);
      toast.success('Reservation cancelled');
      fetchReservations();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to cancel');
    }
  };

  const filtered =
    filter === 'all'
      ? reservations
      : reservations.filter((r) => r.status === filter);

  const statusCounts = {
    all: reservations.length,
    pending: reservations.filter((r) => r.status === 'pending').length,
    confirmed: reservations.filter((r) => r.status === 'confirmed').length,
    completed: reservations.filter((r) => r.status === 'completed').length,
    cancelled: reservations.filter((r) => r.status === 'cancelled').length,
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-1">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-primary-700 font-serif">My Reservations</h1>
          <div className="flex gap-3">
            <Link to="/rooms" className="btn-outline text-sm py-2">
              Book Room
            </Link>
            <Link to="/tables" className="btn-primary text-sm py-2">
              Reserve Table
            </Link>
          </div>
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {Object.entries(statusCounts).map(([status, count]) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                filter === status
                  ? 'bg-primary-700 text-white'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-primary-300'
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)} ({count})
            </button>
          ))}
        </div>

        {loading ? (
          <LoadingSpinner fullScreen={false} />
        ) : filtered.length > 0 ? (
          <div className="space-y-4">
            {filtered.map((reservation) => (
              <ReservationCard
                key={reservation._id}
                reservation={reservation}
                onCancel={handleCancel}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <FiCalendar className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-xl text-gray-500 mb-2">No reservations found</p>
            <p className="text-gray-400 mb-6">
              {filter === 'all'
                ? "You haven't made any reservations yet."
                : `No ${filter} reservations.`}
            </p>
            <Link to="/rooms" className="btn-primary inline-block">
              Browse Rooms
            </Link>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default MyReservationsPage;
