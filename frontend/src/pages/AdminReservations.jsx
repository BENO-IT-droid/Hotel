import React, { useEffect, useState } from 'react';
import AdminSidebar from '../components/AdminSidebar';
import LoadingSpinner from '../components/LoadingSpinner';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { FiSearch, FiFilter } from 'react-icons/fi';

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-700',
  confirmed: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
  completed: 'bg-blue-100 text-blue-700',
};

const STATUS_TRANSITIONS = {
  pending: ['confirmed', 'cancelled'],
  confirmed: ['completed', 'cancelled'],
  completed: [],
  cancelled: [],
};

const AdminReservations = () => {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [search, setSearch] = useState('');

  const fetchReservations = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (statusFilter) params.append('status', statusFilter);
      if (typeFilter) params.append('type', typeFilter);
      const res = await api.get(`/reservations?${params.toString()}`);
      setReservations(res.data.reservations);
    } catch (err) {
      toast.error('Failed to load reservations');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReservations();
  }, [statusFilter, typeFilter]);

  const handleStatusChange = async (id, newStatus) => {
    try {
      await api.put(`/reservations/${id}/status`, { status: newStatus });
      toast.success(`Status updated to ${newStatus}`);
      fetchReservations();
    } catch (err) {
      toast.error('Failed to update status');
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '—';
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const filtered = reservations.filter((r) => {
    const q = search.toLowerCase();
    return (
      r.user?.name?.toLowerCase().includes(q) ||
      r.user?.email?.toLowerCase().includes(q) ||
      r.room?.roomNumber?.toLowerCase().includes(q) ||
      r.table?.tableNumber?.toLowerCase().includes(q)
    );
  });

  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar />

      <main className="flex-1 p-8 overflow-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-primary-700 font-serif">Reservations</h1>
          <p className="text-gray-500 mt-1">{reservations.length} reservations total</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-6">
          <div className="relative flex-1 min-w-48">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by guest, room, table..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-field pl-10"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="input-field w-auto"
          >
            <option value="">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="input-field w-auto"
          >
            <option value="">All Types</option>
            <option value="room">Room</option>
            <option value="table">Table</option>
          </select>
        </div>

        {loading ? (
          <LoadingSpinner fullScreen={false} />
        ) : (
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="text-left py-3 px-4 text-gray-500 font-medium">Guest</th>
                    <th className="text-left py-3 px-4 text-gray-500 font-medium">Type</th>
                    <th className="text-left py-3 px-4 text-gray-500 font-medium">Details</th>
                    <th className="text-left py-3 px-4 text-gray-500 font-medium">Dates</th>
                    <th className="text-left py-3 px-4 text-gray-500 font-medium">Guests</th>
                    <th className="text-left py-3 px-4 text-gray-500 font-medium">Amount</th>
                    <th className="text-left py-3 px-4 text-gray-500 font-medium">Status</th>
                    <th className="text-left py-3 px-4 text-gray-500 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((r) => (
                    <tr key={r._id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <p className="font-medium text-gray-800">{r.user?.name || 'N/A'}</p>
                        <p className="text-xs text-gray-400">{r.user?.email}</p>
                        {r.user?.phone && (
                          <p className="text-xs text-gray-400">{r.user.phone}</p>
                        )}
                      </td>
                      <td className="py-3 px-4 capitalize">{r.type}</td>
                      <td className="py-3 px-4">
                        {r.type === 'room' ? (
                          <span>Room {r.room?.roomNumber || 'N/A'} ({r.room?.type})</span>
                        ) : (
                          <span>Table {r.table?.tableNumber || 'N/A'} ({r.table?.location})</span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-gray-500">
                        {r.type === 'room' ? (
                          <div>
                            <p>{formatDate(r.checkIn)}</p>
                            <p className="text-xs">→ {formatDate(r.checkOut)}</p>
                          </div>
                        ) : (
                          <div>
                            <p>{formatDate(r.date)}</p>
                            <p className="text-xs capitalize">{r.timeSlot}</p>
                          </div>
                        )}
                      </td>
                      <td className="py-3 px-4">{r.guests}</td>
                      <td className="py-3 px-4 font-semibold text-gold-600">${r.totalPrice}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold capitalize ${statusColors[r.status]}`}>
                          {r.status}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        {STATUS_TRANSITIONS[r.status]?.length > 0 ? (
                          <select
                            onChange={(e) => {
                              if (e.target.value) handleStatusChange(r._id, e.target.value);
                            }}
                            defaultValue=""
                            className="text-xs border border-gray-300 rounded-lg px-2 py-1 focus:outline-none focus:ring-1 focus:ring-primary-500"
                          >
                            <option value="" disabled>Change status</option>
                            {STATUS_TRANSITIONS[r.status].map((s) => (
                              <option key={s} value={s} className="capitalize">
                                → {s.charAt(0).toUpperCase() + s.slice(1)}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <span className="text-xs text-gray-400">No actions</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filtered.length === 0 && (
                <p className="text-center text-gray-400 py-8">No reservations found</p>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminReservations;
