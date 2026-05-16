import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import LoadingSpinner from '../components/LoadingSpinner';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { FiUsers, FiArrowLeft, FiCalendar, FiClock } from 'react-icons/fi';

const locationImages = {
  indoor: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
  outdoor: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80',
  rooftop: 'https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?w=800&q=80',
  bar: 'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=800&q=80',
};

const TIME_SLOTS = ['breakfast', 'lunch', 'dinner'];

const TableDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [table, setTable] = useState(null);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState({
    date: '',
    timeSlot: 'lunch',
    guests: 1,
    specialRequests: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    const fetchTable = async () => {
      try {
        const res = await api.get(`/tables/${id}`);
        setTable(res.data.table);
      } catch (err) {
        toast.error('Table not found');
        navigate('/tables');
      } finally {
        setLoading(false);
      }
    };
    fetchTable();
  }, [id]);

  const handleBook = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please login to make a reservation');
      navigate('/login');
      return;
    }

    if (!booking.date) {
      toast.error('Please select a date');
      return;
    }

    if (new Date(booking.date) < new Date(today)) {
      toast.error('Reservation date cannot be in the past');
      return;
    }

    setSubmitting(true);
    try {
      await api.post('/reservations', {
        type: 'table',
        table: id,
        date: booking.date,
        timeSlot: booking.timeSlot,
        guests: booking.guests,
        specialRequests: booking.specialRequests,
      });
      toast.success('Table reserved successfully!');
      navigate('/my-reservations');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Booking failed');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!table) return null;

  const imgSrc = locationImages[table.location] || locationImages.indoor;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-1">
        <button
          onClick={() => navigate('/tables')}
          className="flex items-center gap-2 text-primary-700 hover:text-gold-500 mb-6 transition-colors"
        >
          <FiArrowLeft /> Back to Tables
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Table Info */}
          <div className="lg:col-span-2">
            <div className="card overflow-hidden mb-6">
              <img
                src={imgSrc}
                alt={`Table ${table.tableNumber}`}
                className="w-full h-72 object-cover"
                onError={(e) => { e.target.src = locationImages.indoor; }}
              />
            </div>

            <div className="card p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-primary-700 font-serif">
                    Table {table.tableNumber}
                  </h1>
                  <p className="text-gray-500 capitalize mt-1">{table.location} seating</p>
                </div>
                <div className={`flex items-center gap-2 font-semibold ${table.isAvailable ? 'text-green-600' : 'text-red-500'}`}>
                  <span className={`w-2 h-2 rounded-full ${table.isAvailable ? 'bg-green-500' : 'bg-red-500'}`}></span>
                  {table.isAvailable ? 'Available' : 'Not Available'}
                </div>
              </div>

              <div className="flex items-center gap-6 mb-6 text-gray-600">
                <div className="flex items-center gap-2">
                  <FiUsers className="w-5 h-5 text-primary-500" />
                  <span>Seats {table.capacity} guests</span>
                </div>
              </div>

              {table.description && (
                <div>
                  <h3 className="font-bold text-primary-700 mb-2">Description</h3>
                  <p className="text-gray-600">{table.description}</p>
                </div>
              )}

              <div className="mt-6 bg-primary-50 rounded-lg p-4">
                <h3 className="font-bold text-primary-700 mb-3">Available Time Slots</h3>
                <div className="grid grid-cols-3 gap-3">
                  {TIME_SLOTS.map((slot) => (
                    <div key={slot} className="text-center bg-white rounded-lg p-3 shadow-sm">
                      <FiClock className="w-5 h-5 text-gold-500 mx-auto mb-1" />
                      <p className="text-sm font-semibold text-primary-700 capitalize">{slot}</p>
                      <p className="text-xs text-gray-500">
                        {slot === 'breakfast' ? '7:00 - 10:00' : slot === 'lunch' ? '12:00 - 15:00' : '18:00 - 22:00'}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Booking Form */}
          <div className="lg:col-span-1">
            <div className="card p-6 sticky top-24">
              <h2 className="text-xl font-bold text-primary-700 mb-6 flex items-center gap-2">
                <FiCalendar /> Reserve This Table
              </h2>

              {!table.isAvailable ? (
                <div className="text-center py-8">
                  <p className="text-red-500 font-semibold">This table is currently not available.</p>
                </div>
              ) : (
                <form onSubmit={handleBook} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                    <input
                      type="date"
                      value={booking.date}
                      min={today}
                      onChange={(e) => setBooking({ ...booking, date: e.target.value })}
                      className="input-field"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Time Slot</label>
                    <select
                      value={booking.timeSlot}
                      onChange={(e) => setBooking({ ...booking, timeSlot: e.target.value })}
                      className="input-field"
                      required
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot} className="capitalize">
                          {slot.charAt(0).toUpperCase() + slot.slice(1)}
                          {slot === 'breakfast' ? ' (7:00 - 10:00)' : slot === 'lunch' ? ' (12:00 - 15:00)' : ' (18:00 - 22:00)'}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Guests</label>
                    <input
                      type="number"
                      value={booking.guests}
                      min={1}
                      max={table.capacity}
                      onChange={(e) => setBooking({ ...booking, guests: Number(e.target.value) })}
                      className="input-field"
                      required
                    />
                    <p className="text-xs text-gray-400 mt-1">Max {table.capacity} guests</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Special Requests</label>
                    <textarea
                      value={booking.specialRequests}
                      onChange={(e) => setBooking({ ...booking, specialRequests: e.target.value })}
                      className="input-field resize-none"
                      rows={3}
                      placeholder="Dietary requirements, occasion, etc."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full btn-gold disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {submitting ? 'Reserving...' : 'Confirm Reservation'}
                  </button>

                  {!user && (
                    <p className="text-xs text-center text-gray-500">
                      You need to{' '}
                      <a href="/login" className="text-primary-700 font-semibold hover:underline">
                        login
                      </a>{' '}
                      to make a reservation.
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default TableDetailPage;
