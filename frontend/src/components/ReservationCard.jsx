import React from 'react';
import { FiCalendar, FiUsers, FiDollarSign, FiClock } from 'react-icons/fi';

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  confirmed: 'bg-green-100 text-green-700 border-green-200',
  cancelled: 'bg-red-100 text-red-700 border-red-200',
  completed: 'bg-blue-100 text-blue-700 border-blue-200',
};

const ReservationCard = ({ reservation, onCancel }) => {
  const isRoom = reservation.type === 'room';
  const canCancel = reservation.status === 'pending';

  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="card p-5 border border-gray-100">
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold bg-primary-100 text-primary-700 px-2 py-0.5 rounded-full capitalize">
              {reservation.type} reservation
            </span>
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border capitalize ${statusColors[reservation.status]}`}>
              {reservation.status}
            </span>
          </div>
          <h3 className="font-bold text-primary-700">
            {isRoom
              ? `Room ${reservation.room?.roomNumber || 'N/A'} — ${reservation.room?.type || ''}`
              : `Table ${reservation.table?.tableNumber || 'N/A'} — ${reservation.table?.location || ''}`}
          </h3>
        </div>
        <div className="text-right">
          <p className="text-lg font-bold text-gold-500">${reservation.totalPrice}</p>
          <p className="text-xs text-gray-500">total</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 text-sm text-gray-600 mb-4">
        {isRoom ? (
          <>
            <div className="flex items-center gap-2">
              <FiCalendar className="w-4 h-4 text-primary-500" />
              <span>Check-in: {formatDate(reservation.checkIn)}</span>
            </div>
            <div className="flex items-center gap-2">
              <FiCalendar className="w-4 h-4 text-primary-500" />
              <span>Check-out: {formatDate(reservation.checkOut)}</span>
            </div>
          </>
        ) : (
          <>
            <div className="flex items-center gap-2">
              <FiCalendar className="w-4 h-4 text-primary-500" />
              <span>Date: {formatDate(reservation.date)}</span>
            </div>
            <div className="flex items-center gap-2">
              <FiClock className="w-4 h-4 text-primary-500" />
              <span className="capitalize">Slot: {reservation.timeSlot}</span>
            </div>
          </>
        )}
        <div className="flex items-center gap-2">
          <FiUsers className="w-4 h-4 text-primary-500" />
          <span>{reservation.guests} guests</span>
        </div>
        <div className="flex items-center gap-2">
          <FiClock className="w-4 h-4 text-primary-500" />
          <span>Booked: {formatDate(reservation.createdAt)}</span>
        </div>
      </div>

      {reservation.specialRequests && (
        <p className="text-sm text-gray-500 italic mb-3">
          "{reservation.specialRequests}"
        </p>
      )}

      {canCancel && onCancel && (
        <button
          onClick={() => onCancel(reservation._id)}
          className="w-full border border-red-300 text-red-600 hover:bg-red-50 font-medium py-2 px-4 rounded-lg transition-colors text-sm"
        >
          Cancel Reservation
        </button>
      )}
    </div>
  );
};

export default ReservationCard;
