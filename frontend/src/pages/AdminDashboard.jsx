import React, { useEffect, useState } from 'react';
import AdminSidebar from '../components/AdminSidebar';
import LoadingSpinner from '../components/LoadingSpinner';
import api from '../utils/api';
import { FiUsers, FiCalendar, FiDollarSign, FiTrendingUp } from 'react-icons/fi';
import { MdHotel, MdTableRestaurant } from 'react-icons/md';

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-700',
  confirmed: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
  completed: 'bg-blue-100 text-blue-700',
};

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const StatCard = ({ icon: Icon, label, value, color, sub }) => (
  <div className="card p-6">
    <div className="flex items-center justify-between mb-4">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
        <Icon className="w-6 h-6" />
      </div>
    </div>
    <p className="text-3xl font-bold text-primary-700 mb-1">{value}</p>
    <p className="text-sm text-gray-500">{label}</p>
    {sub && <p className="text-xs text-gray-400 mt-1">{sub}</p>}
  </div>
);

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/dashboard/stats');
        setStats(res.data.stats);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getStatusCount = (status) => {
    if (!stats?.reservationsByStatus) return 0;
    const found = stats.reservationsByStatus.find((s) => s._id === status);
    return found ? found.count : 0;
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar />

      <main className="flex-1 p-8 overflow-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-primary-700 font-serif">Dashboard</h1>
          <p className="text-gray-500 mt-1">Welcome back, Admin. Here's what's happening.</p>
        </div>

        {loading ? (
          <LoadingSpinner fullScreen={false} />
        ) : (
          <>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <StatCard
                icon={MdHotel}
                label="Total Rooms"
                value={stats?.totalRooms || 0}
                color="bg-blue-100 text-blue-600"
              />
              <StatCard
                icon={MdTableRestaurant}
                label="Total Tables"
                value={stats?.totalTables || 0}
                color="bg-purple-100 text-purple-600"
              />
              <StatCard
                icon={FiCalendar}
                label="Total Reservations"
                value={stats?.totalReservations || 0}
                color="bg-green-100 text-green-600"
                sub={`${getStatusCount('pending')} pending`}
              />
              <StatCard
                icon={FiUsers}
                label="Registered Users"
                value={stats?.totalUsers || 0}
                color="bg-orange-100 text-orange-600"
              />
            </div>

            {/* Revenue + Status */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              {/* Revenue card */}
              <div className="card p-6 lg:col-span-1">
                <div className="flex items-center gap-3 mb-4">
                  {/*<div className="w-10 h-10 bg-gold-100 rounded-xl flex items-center justify-center">
                    <FiDollarSign className="w-5 h-5 text-gold-600" />
                  </div>*/}
                  <h3 className="font-bold text-primary-700">Total Revenue</h3>
                </div>
                <p className="text-4xl font-bold text-gold-500 mb-1">
                  {(stats?.totalRevenue || 0).toLocaleString()} Rwf
                </p>
                <p className="text-sm text-gray-500">From confirmed & completed reservations</p>
              </div>

              {/* Reservation status breakdown */}
              <div className="card p-6 lg:col-span-2">
                <h3 className="font-bold text-primary-700 mb-4">Reservations by Status</h3>
                <div className="grid grid-cols-2 gap-4">
                  {['pending', 'confirmed', 'completed', 'cancelled'].map((status) => (
                    <div key={status} className={`rounded-lg p-4 ${statusColors[status]}`}>
                      <p className="text-2xl font-bold">{getStatusCount(status)}</p>
                      <p className="text-sm capitalize font-medium">{status}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Monthly Revenue Chart (simple bar) */}
            {stats?.monthlyRevenue?.length > 0 && (
              <div className="card p-6 mb-8">
                <div className="flex items-center gap-3 mb-6">
                  <FiTrendingUp className="w-5 h-5 text-primary-700" />
                  <h3 className="font-bold text-primary-700">Monthly Revenue (Last 6 Months)</h3>
                </div>
                <div className="flex items-end gap-3 h-40">
                  {stats.monthlyRevenue.map((m, i) => {
                    const maxRev = Math.max(...stats.monthlyRevenue.map((x) => x.revenue));
                    const height = maxRev > 0 ? (m.revenue / maxRev) * 100 : 0;
                    return (
                      <div key={i} className="flex-1 flex flex-col items-center gap-1">
                        <span className="text-xs text-gray-500">${m.revenue.toLocaleString()}</span>
                        <div
                          className="w-full bg-primary-700 rounded-t-md transition-all"
                          style={{ height: `${Math.max(height, 4)}%` }}
                        />
                        <span className="text-xs text-gray-500">
                          {MONTH_NAMES[m._id.month - 1]}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Recent Reservations */}
            <div className="card p-6">
              <h3 className="font-bold text-primary-700 mb-4">Recent Reservations</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-2 text-gray-500 font-medium">Guest</th>
                      <th className="text-left py-3 px-2 text-gray-500 font-medium">Type</th>
                      <th className="text-left py-3 px-2 text-gray-500 font-medium">Details</th>
                      <th className="text-left py-3 px-2 text-gray-500 font-medium">Date</th>
                      <th className="text-left py-3 px-2 text-gray-500 font-medium">Amount</th>
                      <th className="text-left py-3 px-2 text-gray-500 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats?.recentReservations?.map((r) => (
                      <tr key={r._id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-2">
                          <p className="font-medium text-gray-800">{r.user?.name || 'N/A'}</p>
                          <p className="text-xs text-gray-400">{r.user?.email}</p>
                        </td>
                        <td className="py-3 px-2 capitalize">{r.type}</td>
                        <td className="py-3 px-2">
                          {r.type === 'room'
                            ? `Room ${r.room?.roomNumber || 'N/A'}`
                            : `Table ${r.table?.tableNumber || 'N/A'}`}
                        </td>
                        <td className="py-3 px-2 text-gray-500">{formatDate(r.createdAt)}</td>
                        <td className="py-3 px-2 font-semibold text-gold-600">${r.totalPrice}</td>
                        <td className="py-3 px-2">
                          <span className={`px-2 py-1 rounded-full text-xs font-semibold capitalize ${statusColors[r.status]}`}>
                            {r.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {(!stats?.recentReservations || stats.recentReservations.length === 0) && (
                  <p className="text-center text-gray-400 py-8">No reservations yet</p>
                )}
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
