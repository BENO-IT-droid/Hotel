import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import LoadingSpinner from '../components/LoadingSpinner';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { FiUsers, FiStar, FiArrowLeft, FiCalendar } from 'react-icons/fi';
import { MdHotel } from 'react-icons/md';

const RoomDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState({ checkIn: '', checkOut: '', guests: 1, specialRequests: '' });
  const [submitting, setSubmitting] = useState(false);
  const [nights, setNights] = useState(0);

  useEffect(() => {
    const fetchRoom = async () => {
      try {
        const res = await api.get(`/rooms/${id}`);
        setRoom(res.data.room);
      } catch (err) {
        toast.error('Room not found');
        navigate('/rooms');
      } finally {
        setLoading(false);
      }
    };
    fetchRoom();
  }, [id]);

  useEffect(() => {
    if (booking.checkIn && booking.checkOut) {
      const diff = new Date(booking.checkOut) - new Date(booking.checkIn);
      const n = Math.ceil(diff / (1000 * 60 * 60 * 24));
      setNights(n > 0 ? n : 0);
    } else {
      setNights(0);
    }
  }, [booking.checkIn, booking.checkOut]);

  const today = new Date().toISOString().split('T')[0];

  const handleBook = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please login to make a reservation');
      navigate('/login');
      return;
    }

    if (!booking.checkIn || !booking.checkOut) {
      toast.error('Please select check-in and check-out dates');
      return;
    }

    if (new Date(booking.checkIn) >= new Date(booking.checkOut)) {
      toast.error('Check-out must be after check-in');
      return;
    }

    if (new Date(booking.checkIn) < new Date(today)) {
      toast.error('Check-in date cannot be in the past');
      return;
    }

    setSubmitting(true);
    try {
      await api.post('/reservations', {
        type: 'room',
        room: id,
        checkIn: booking.checkIn,
        checkOut: booking.checkOut,
        guests: booking.guests,
        specialRequests: booking.specialRequests,
      });
      toast.success('Room reserved successfully!');
      navigate('/my-reservations');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Booking failed');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!room) return null;

  const placeholderImg = 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80';

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-1">
        <button
          onClick={() => navigate('/rooms')}
          className="flex items-center gap-2 text-primary-700 hover:text-gold-500 mb-6 transition-colors"
        >
          <FiArrowLeft /> Back to Rooms
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Room Info */}
          <div className="lg:col-span-2">
            <div className="card overflow-hidden mb-6">
              <img
                src={room.images?.[0] || placeholderImg}
                alt={`Room ${room.roomNumber}`}
                className="w-full h-80 object-cover"
                onError={(e) => { e.target.src = placeholderImg; }}
              />
              {room.images?.length > 1 && (
                <div className="grid grid-cols-3 gap-1 p-1">
                  {room.images.slice(1, 4).map((img, i) => (
                    <img
                      key={i}
                      src={img}
                      alt={`Room view ${i + 2}`}
                      className="h-24 w-full object-cover rounded"
                      onError={(e) => { e.target.src = placeholderImg; }}
                    />
                  ))}
                </div>
              )}
            </div>

            <div className="card p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-primary-700 font-serif">
                    Room {room.roomNumber}
                  </h1>
                  <p className="text-gray-500 capitalize mt-1">{room.type} Room — Floor {room.floor}</p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-gold-500">${room.price}</p>
                  <p className="text-sm text-gray-500">per night</p>
                </div>
              </div>

              <div className="flex items-center gap-6 mb-6 text-gray-600">
                <div className="flex items-center gap-2">
                  <FiUsers className="w-5 h-5 text-primary-500" />
                  <span>Up to {room.capacity} guests</span>
                </div>
                <div className="flex items-center gap-2">
                  <MdHotel className="w-5 h-5 text-primary-500" />
                  <span className="capitalize">{room.type}</span>
                </div>
                <div className={`flex items-center gap-2 font-semibold ${room.isAvailable ? 'text-green-600' : 'text-red-500'}`}>
                  <span className={`w-2 h-2 rounded-full ${room.isAvailable ? 'bg-green-500' : 'bg-red-500'}`}></span>
                  {room.isAvailable ? 'Available' : 'Not Available'}
                </div>
              </div>

              {room.description && (
                <div className="mb-6">
                  <h3 className="font-bold text-primary-700 mb-2">Description</h3>
                  <p className="text-gray-600">{room.description}</p>
                </div>
              )}

              {room.amenities?.length > 0 && (
                <div>
                  <h3 className="font-bold text-primary-700 mb-3">Amenities</h3>
                  <div className="flex flex-wrap gap-2">
                    {room.amenities.map((a, i) => (
                      <span key={i} className="flex items-center gap-1 bg-primary-50 text-primary-700 px-3 py-1 rounded-full text-sm">
                        <FiStar className="w-3 h-3" /> {a}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Booking Form */}
          <div className="lg:col-span-1">
            <div className="card p-6 sticky top-24">
              <h2 className="text-xl font-bold text-primary-700 mb-6 flex items-center gap-2">
                <FiCalendar /> Book This Room
              </h2>

              {!room.isAvailable ? (
                <div className="text-center py-8">
                  <p className="text-red-500 font-semibold">This room is currently not available.</p>
                </div>
              ) : (
                <form onSubmit={handleBook} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Check-in Date</label>
                    <input
                      type="date"
                      value={booking.checkIn}
                      min={today}
                      onChange={(e) => setBooking({ ...booking, checkIn: e.target.value })}
                      className="input-field"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Check-out Date</label>
                    <input
                      type="date"
                      value={booking.checkOut}
                      min={booking.checkIn || today}
                      onChange={(e) => setBooking({ ...booking, checkOut: e.target.value })}
                      className="input-field"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Guests</label>
                    <input
                      type="number"
                      value={booking.guests}
                      min={1}
                      max={room.capacity}
                      onChange={(e) => setBooking({ ...booking, guests: Number(e.target.value) })}
                      className="input-field"
                      required
                    />
                    <p className="text-xs text-gray-400 mt-1">Max {room.capacity} guests</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Special Requests</label>
                    <textarea
                      value={booking.specialRequests}
                      onChange={(e) => setBooking({ ...booking, specialRequests: e.target.value })}
                      className="input-field resize-none"
                      rows={3}
                      placeholder="Any special requests..."
                    />
                  </div>

                  {nights > 0 && (
                    <div className="bg-primary-50 rounded-lg p-4">
                      <div className="flex justify-between text-sm text-gray-600 mb-1">
                        <span>${room.price} × {nights} night{nights !== 1 ? 's' : ''}</span>
                        <span>${room.price * nights}</span>
                      </div>
                      <div className="flex justify-between font-bold text-primary-700 border-t border-primary-200 pt-2 mt-2">
                        <span>Total</span>
                        <span className="text-gold-500">${room.price * nights}</span>
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full btn-gold disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {submitting ? 'Booking...' : 'Confirm Reservation'}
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

export default RoomDetailPage;
