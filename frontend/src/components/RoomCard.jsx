import React from 'react';
import { Link } from 'react-router-dom';
import { FiUsers, FiStar, FiArrowRight } from 'react-icons/fi';
import { MdHotel } from 'react-icons/md';

const typeColors = {
  single: 'bg-blue-100 text-blue-700',
  double: 'bg-green-100 text-green-700',
  suite: 'bg-purple-100 text-purple-700',
  deluxe: 'bg-gold-100 text-gold-700',
};

const RoomCard = ({ room }) => {
  const placeholderImg = `https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80`;
  const imgSrc = room.images && room.images.length > 0 ? room.images[0] : placeholderImg;

  return (
    <div className="card hover:shadow-xl transition-shadow duration-300 group">
      <div className="relative overflow-hidden h-52">
        <img
          src={imgSrc}
          alt={`Room ${room.roomNumber}`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => { e.target.src = placeholderImg; }}
        />
        <div className="absolute top-3 left-3">
          <span className={`text-xs font-semibold px-2 py-1 rounded-full capitalize ${typeColors[room.type] || 'bg-gray-100 text-gray-700'}`}>
            {room.type}
          </span>
        </div>
        {!room.isAvailable && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <span className="text-white font-bold text-lg">Not Available</span>
          </div>
        )}
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="text-lg font-bold text-primary-700">Room {room.roomNumber}</h3>
            <p className="text-sm text-gray-500">Floor {room.floor}</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-gold-500">{room.price} Rwf</p>
            <p className="text-xs text-gray-500">per night</p>
          </div>
        </div>

        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{room.description || 'Elegant and comfortable room with premium amenities.'}</p>

        <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
          <div className="flex items-center gap-1">
            <FiUsers className="w-4 h-4" />
            <span>{room.capacity} guests</span>
          </div>
          {room.amenities && room.amenities.length > 0 && (
            <div className="flex items-center gap-1">
              <FiStar className="w-4 h-4" />
              <span>{room.amenities.length} amenities</span>
            </div>
          )}
        </div>

        {room.amenities && room.amenities.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-4">
            {room.amenities.slice(0, 3).map((a, i) => (
              <span key={i} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                {a}
              </span>
            ))}
            {room.amenities.length > 3 && (
              <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                +{room.amenities.length - 3} more
              </span>
            )}
          </div>
        )}

        <Link
          to={`/rooms/${room._id}`}
          className="flex items-center justify-center gap-2 w-full bg-primary-700 hover:bg-primary-800 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
        >
          View Details <FiArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
};

export default RoomCard;
