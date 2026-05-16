import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import RoomCard from '../components/RoomCard';
import LoadingSpinner from '../components/LoadingSpinner';
import api from '../utils/api';
import { FiArrowRight, FiStar, FiShield, FiCoffee } from 'react-icons/fi';
import { MdPool, MdSpa, MdRestaurant } from 'react-icons/md';

const features = [
  { icon: FiStar, title: 'Luxury Rooms', desc: 'Elegantly furnished rooms with premium amenities and stunning views.' },
  { icon: MdRestaurant, title: 'Fine Dining', desc: 'World-class cuisine crafted by award-winning chefs.' },
  { icon: MdSpa, title: 'Spa & Wellness', desc: 'Rejuvenate your body and mind at our full-service spa.' },
  { icon: MdPool, title: 'Infinity Pool', desc: 'Relax in our rooftop infinity pool with panoramic city views.' },
  { icon: FiShield, title: '24/7 Security', desc: 'Round-the-clock security for your peace of mind.' },
  { icon: FiCoffee, title: 'Room Service', desc: 'Enjoy gourmet meals delivered directly to your room.' },
];

const HomePage = () => {
  const [featuredRooms, setFeaturedRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const res = await api.get('/rooms?isAvailable=true');
        setFeaturedRooms(res.data.rooms.slice(0, 3));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchRooms();
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero */}
      <section
        className="relative min-h-[90vh] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage:
            'linear-gradient(rgba(30,58,95,0.7), rgba(30,58,95,0.7)), url(https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1600&q=80)',
        }}
      >
        <div className="text-center text-white px-4 max-w-4xl mx-auto">
          <p className="text-gold-400 font-semibold tracking-widest uppercase text-sm mb-4">
            Welcome to Grand Luxe Hotel
          </p>
          <h1 className="text-5xl md:text-7xl font-bold font-serif mb-6 leading-tight">
            Experience True <span className="text-gold-400">Luxury</span>
          </h1>
          <p className="text-xl text-gray-200 mb-10 max-w-2xl mx-auto">
            Indulge in world-class hospitality, exquisite dining, and unparalleled comfort at the heart of the city.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/rooms"
              className="bg-gold-500 hover:bg-gold-600 text-white font-bold py-4 px-8 rounded-lg transition-colors text-lg"
            >
              Book a Room
            </Link>
            <Link
              to="/tables"
              className="border-2 border-white text-white hover:bg-white hover:text-primary-700 font-bold py-4 px-8 rounded-lg transition-colors text-lg"
            >
              Reserve a Table
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-gold-500 font-semibold tracking-widest uppercase text-sm mb-2">Our Services</p>
            <h2 className="text-4xl font-bold text-primary-700 font-serif">Everything You Need</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <div key={i} className="text-center p-6 rounded-xl hover:shadow-lg transition-shadow">
                  <div className="w-14 h-14 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-7 h-7 text-primary-700" />
                  </div>
                  <h3 className="text-lg font-bold text-primary-700 mb-2">{f.title}</h3>
                  <p className="text-gray-500 text-sm">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Rooms */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-gold-500 font-semibold tracking-widest uppercase text-sm mb-2">Accommodations</p>
              <h2 className="text-4xl font-bold text-primary-700 font-serif">Featured Rooms</h2>
            </div>
            <Link
              to="/rooms"
              className="hidden md:flex items-center gap-2 text-primary-700 font-semibold hover:text-gold-500 transition-colors"
            >
              View All Rooms <FiArrowRight />
            </Link>
          </div>

          {loading ? (
            <LoadingSpinner fullScreen={false} />
          ) : featuredRooms.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredRooms.map((room) => (
                <RoomCard key={room._id} room={room} />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500">No rooms available at the moment.</p>
          )}

          <div className="text-center mt-8 md:hidden">
            <Link to="/rooms" className="btn-primary inline-flex items-center gap-2">
              View All Rooms <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-20 bg-primary-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-gold-400 font-semibold tracking-widest uppercase text-sm mb-4">About Us</p>
              <h2 className="text-4xl font-bold font-serif mb-6">A Legacy of Luxury Since 1985</h2>
              <p className="text-gray-300 mb-4">
                Grand Luxe Hotel has been the pinnacle of luxury hospitality for nearly four decades. Our commitment to excellence, personalized service, and attention to detail has earned us recognition as one of the world's finest hotels.
              </p>
              <p className="text-gray-300 mb-8">
                From our elegantly appointed rooms to our award-winning restaurants, every aspect of your stay is crafted to exceed your expectations.
              </p>
              <div className="grid grid-cols-3 gap-6">
                {[
                  { num: '200+', label: 'Luxury Rooms' },
                  { num: '50+', label: 'Staff Members' },
                  { num: '4.9★', label: 'Guest Rating' },
                ].map((stat, i) => (
                  <div key={i} className="text-center">
                    <p className="text-3xl font-bold text-gold-400">{stat.num}</p>
                    <p className="text-sm text-gray-400">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80"
                alt="Hotel lobby"
                className="rounded-2xl shadow-2xl w-full h-80 object-cover"
              />
              <div className="absolute -bottom-6 -left-6 bg-gold-500 text-white p-6 rounded-xl shadow-xl">
                <p className="text-3xl font-bold">38+</p>
                <p className="text-sm">Years of Excellence</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <p className="text-gold-500 font-semibold tracking-widest uppercase text-sm mb-2">Contact</p>
          <h2 className="text-4xl font-bold text-primary-700 font-serif mb-4">Get In Touch</h2>
          <p className="text-gray-500 mb-8">
            Have questions or need assistance? Our concierge team is available 24/7 to help you plan the perfect stay.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+18005555893"
              className="btn-primary inline-flex items-center justify-center gap-2"
            >
              Call Us: +1 (800) 555-LUXE
            </a>
            <a
              href="mailto:info@grandluxehotel.com"
              className="btn-outline inline-flex items-center justify-center gap-2"
            >
              Email Us
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;
