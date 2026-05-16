import React from 'react';
import { Link } from 'react-router-dom';
import { FiUsers, FiArrowRight } from 'react-icons/fi';
import { MdTableRestaurant } from 'react-icons/md';

const locationColors = {
  indoor: 'bg-blue-100 text-blue-700',
  outdoor: 'bg-green-100 text-green-700',
  rooftop: 'bg-purple-100 text-purple-700',
  bar: 'bg-orange-100 text-orange-700',
};

const locationImages = {
  indoor: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80',
  outdoor: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80',
  rooftop: 'https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?w=600&q=80',
  bar: 'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=600&q=80',
};

const TableCard = ({ table }) => {
  const imgSrc = locationImages[table.location] || locationImages.indoor;

  return (
    <div className="card hover:shadow-xl transition-shadow duration-300 group">
      <div className="relative overflow-hidden h-48">
        <img
          src={imgSrc}
          alt={`Table ${table.tableNumber}`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => { e.target.src = locationImages.indoor; }}
        />
        <div className="absolute top-3 left-3">
          <span className={`text-xs font-semibold px-2 py-1 rounded-full capitalize ${locationColors[table.location] || 'bg-gray-100 text-gray-700'}`}>
            {table.location}
          </span>
        </div>
        {!table.isAvailable && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <span className="text-white font-bold text-lg">Not Available</span>
          </div>
        )}
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="text-lg font-bold text-primary-700">Table {table.tableNumber}</h3>
            <p className="text-sm text-gray-500 capitalize">{table.location} seating</p>
          </div>
          <div className="flex items-center gap-1 text-gray-600">
            <FiUsers className="w-5 h-5" />
            <span className="font-semibold">{table.capacity}</span>
          </div>
        </div>

        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
          {table.description || `Comfortable ${table.location} table for ${table.capacity} guests.`}
        </p>

        <Link
          to={`/tables/${table._id}`}
          className="flex items-center justify-center gap-2 w-full bg-primary-700 hover:bg-primary-800 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
        >
          Reserve Table <FiArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
};

export default TableCard;
