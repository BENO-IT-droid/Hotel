const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

dotenv.config();

const User = require('./models/User');
const Room = require('./models/Room');
const Table = require('./models/Table');

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');

    // Clear existing data
    await User.deleteMany({});
    await Room.deleteMany({});
    await Table.deleteMany({});
    console.log('Cleared existing data');

    // Create admin user
    await User.create({
      name: 'Admin User',
      email: 'admin@grandluxe.com',
      password: 'admin123',
      role: 'admin',
      phone: '+1 (800) 555-0001',
    });

    // Create regular user
    await User.create({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'user123',
      role: 'user',
      phone: '+1 (555) 123-4567',
    });

    console.log('Users created');

    // Create rooms
    const rooms = [
      {
        roomNumber: '101',
        type: 'single',
        price: 120,
        capacity: 1,
        floor: 1,
        description: 'Cozy single room with city view, perfect for solo travelers.',
        amenities: ['WiFi', 'TV', 'Air Conditioning', 'Mini Fridge'],
        isAvailable: true,
        images: ['https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80'],
      },
      {
        roomNumber: '102',
        type: 'single',
        price: 130,
        capacity: 1,
        floor: 1,
        description: 'Bright single room with garden view and modern furnishings.',
        amenities: ['WiFi', 'TV', 'Air Conditioning', 'Safe'],
        isAvailable: true,
        images: ['https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80'],
      },
      {
        roomNumber: '201',
        type: 'double',
        price: 220,
        capacity: 2,
        floor: 2,
        description: 'Spacious double room with king-size bed and panoramic city views.',
        amenities: ['WiFi', 'TV', 'Air Conditioning', 'Mini Bar', 'Bathtub'],
        isAvailable: true,
        images: ['https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&q=80'],
      },
      {
        roomNumber: '202',
        type: 'double',
        price: 240,
        capacity: 2,
        floor: 2,
        description: 'Elegant double room with twin beds and a private balcony.',
        amenities: ['WiFi', 'TV', 'Air Conditioning', 'Balcony', 'Coffee Maker'],
        isAvailable: true,
        images: ['https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80'],
      },
      {
        roomNumber: '301',
        type: 'deluxe',
        price: 380,
        capacity: 3,
        floor: 3,
        description: 'Luxurious deluxe room with premium furnishings and stunning views.',
        amenities: ['WiFi', 'Smart TV', 'Air Conditioning', 'Mini Bar', 'Jacuzzi', 'Room Service'],
        isAvailable: true,
        images: ['https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80'],
      },
      {
        roomNumber: '302',
        type: 'deluxe',
        price: 400,
        capacity: 3,
        floor: 3,
        description: 'Premium deluxe room with separate living area and ocean view.',
        amenities: ['WiFi', 'Smart TV', 'Air Conditioning', 'Mini Bar', 'Bathtub', 'Balcony'],
        isAvailable: true,
        images: ['https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80'],
      },
      {
        roomNumber: '401',
        type: 'suite',
        price: 650,
        capacity: 4,
        floor: 4,
        description: 'Grand suite with separate bedroom, living room, and butler service.',
        amenities: ['WiFi', 'Smart TV', 'Air Conditioning', 'Full Bar', 'Jacuzzi', 'Butler Service', 'Dining Area', 'Panoramic View'],
        isAvailable: true,
        images: ['https://images.unsplash.com/photo-1631049552057-403cdb8f0658?w=800&q=80'],
      },
      {
        roomNumber: '402',
        type: 'suite',
        price: 850,
        capacity: 4,
        floor: 4,
        description: 'Presidential suite — the pinnacle of luxury with private terrace.',
        amenities: ['WiFi', 'Smart TV', 'Air Conditioning', 'Full Bar', 'Private Pool', 'Butler Service', 'Private Terrace', 'Dining Room'],
        isAvailable: true,
        images: ['https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800&q=80'],
      },
    ];

    await Room.insertMany(rooms);
    console.log('Rooms created');

    // Create tables
    const tables = [
      {
        tableNumber: 'T01',
        capacity: 2,
        location: 'indoor',
        description: 'Intimate table for two in our elegant main dining room.',
        isAvailable: true,
      },
      {
        tableNumber: 'T02',
        capacity: 4,
        location: 'indoor',
        description: 'Comfortable family table in the heart of the restaurant.',
        isAvailable: true,
      },
      {
        tableNumber: 'T03',
        capacity: 6,
        location: 'indoor',
        description: 'Large indoor table perfect for group dining.',
        isAvailable: true,
      },
      {
        tableNumber: 'T04',
        capacity: 2,
        location: 'outdoor',
        description: 'Romantic outdoor table with garden views.',
        isAvailable: true,
      },
      {
        tableNumber: 'T05',
        capacity: 4,
        location: 'outdoor',
        description: 'Alfresco dining table surrounded by lush greenery.',
        isAvailable: true,
      },
      {
        tableNumber: 'T06',
        capacity: 2,
        location: 'rooftop',
        description: 'Exclusive rooftop table with breathtaking city skyline views.',
        isAvailable: true,
      },
      {
        tableNumber: 'T07',
        capacity: 4,
        location: 'rooftop',
        description: 'Premium rooftop table ideal for special occasions.',
        isAvailable: true,
      },
      {
        tableNumber: 'T08',
        capacity: 2,
        location: 'bar',
        description: 'Stylish bar table with craft cocktails and live music.',
        isAvailable: true,
      },
      {
        tableNumber: 'T09',
        capacity: 4,
        location: 'bar',
        description: 'Social bar table perfect for evening drinks and tapas.',
        isAvailable: true,
      },
    ];

    await Table.insertMany(tables);
    console.log('Tables created');

    console.log('\n✅ Database seeded successfully!\n');
    console.log('Login credentials:');
    console.log('  Admin  → email: admin@grandluxe.com  | password: admin123');
    console.log('  User   → email: john@example.com     | password: user123\n');

    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
};

seed();
