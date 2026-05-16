import React from 'react';
import { Link } from 'react-router-dom';
import { MdHotel } from 'react-icons/md';

const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
      <MdHotel className="w-16 h-16 text-primary-700 mb-6" />
      <h1 className="text-8xl font-bold text-primary-700 font-serif mb-4">404</h1>
      <h2 className="text-2xl font-semibold text-gray-700 mb-2">Page Not Found</h2>
      <p className="text-gray-500 text-center max-w-md mb-8">
        The page you're looking for doesn't exist or has been moved. Let us guide you back.
      </p>
      <div className="flex gap-4">
        <Link to="/" className="btn-primary">
          Go Home
        </Link>
        <Link to="/rooms" className="btn-outline">
          Browse Rooms
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;
