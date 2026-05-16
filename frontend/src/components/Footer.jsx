import React from 'react';
import { Link } from 'react-router-dom';
import { MdHotel } from 'react-icons/md';
import { FiPhone, FiMail, FiMapPin } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-primary-700 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <MdHotel className="w-8 h-8 text-gold-400" />
              <span className="text-xl font-bold text-gold-400 font-serif">Grand Luxe Hotel</span>
            </div>
            <p className="text-sm text-gray-400 mb-4 max-w-xs">
              Experience unparalleled luxury and comfort at Grand Luxe Hotel. Your perfect stay awaits.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <FiMapPin className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <span>123 Luxury Avenue, Beverly Hills, CA 90210</span>
              </div>
              <div className="flex items-center gap-2">
                <FiPhone className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <span>+1 (800) 555-LUXE</span>
              </div>
              <div className="flex items-center gap-2">
                <FiMail className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <span>info@grandluxehotel.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-gold-400 transition-colors">Home</Link></li>
              <li><Link to="/rooms" className="hover:text-gold-400 transition-colors">Rooms & Suites</Link></li>
              <li><Link to="/tables" className="hover:text-gold-400 transition-colors">Restaurant</Link></li>
              <li><Link to="/login" className="hover:text-gold-400 transition-colors">Login</Link></li>
              <li><Link to="/register" className="hover:text-gold-400 transition-colors">Register</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-gold-400 transition-colors cursor-default">Room Service</li>
              <li className="hover:text-gold-400 transition-colors cursor-default">Spa & Wellness</li>
              <li className="hover:text-gold-400 transition-colors cursor-default">Fine Dining</li>
              <li className="hover:text-gold-400 transition-colors cursor-default">Conference Rooms</li>
              <li className="hover:text-gold-400 transition-colors cursor-default">Airport Transfer</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-600 mt-8 pt-6 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Grand Luxe Hotel. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
