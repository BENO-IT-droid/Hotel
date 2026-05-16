import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import TableCard from '../components/TableCard';
import LoadingSpinner from '../components/LoadingSpinner';
import api from '../utils/api';
import { FiFilter, FiSearch } from 'react-icons/fi';

const LOCATIONS = ['all', 'indoor', 'outdoor', 'rooftop', 'bar'];

const TablesPage = () => {
  const [tables, setTables] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ location: 'all', isAvailable: '' });

  const fetchTables = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.location !== 'all') params.append('location', filters.location);
      if (filters.isAvailable) params.append('isAvailable', filters.isAvailable);

      const res = await api.get(`/tables?${params.toString()}`);
      setTables(res.data.tables);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTables();
  }, []);

  const handleFilter = (e) => {
    e.preventDefault();
    fetchTables();
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero */}
      <div
        className="relative h-64 flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage:
            'linear-gradient(rgba(30,58,95,0.75), rgba(30,58,95,0.75)), url(https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80)',
        }}
      >
        <div className="text-center text-white">
          <h1 className="text-4xl font-bold font-serif mb-2">Restaurant & Dining</h1>
          <p className="text-gray-300">Reserve your perfect dining experience</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-1">
        {/* Filters */}
        <form
          onSubmit={handleFilter}
          className="bg-white rounded-xl shadow-md p-6 mb-8 grid grid-cols-1 sm:grid-cols-3 gap-4 items-end"
        >
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
            <select
              value={filters.location}
              onChange={(e) => setFilters({ ...filters, location: e.target.value })}
              className="input-field"
            >
              {LOCATIONS.map((l) => (
                <option key={l} value={l} className="capitalize">
                  {l === 'all' ? 'All Locations' : l.charAt(0).toUpperCase() + l.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Availability</label>
            <select
              value={filters.isAvailable}
              onChange={(e) => setFilters({ ...filters, isAvailable: e.target.value })}
              className="input-field"
            >
              <option value="">All</option>
              <option value="true">Available</option>
              <option value="false">Not Available</option>
            </select>
          </div>

          <button type="submit" className="btn-primary flex items-center justify-center gap-2">
            <FiFilter className="w-4 h-4" /> Filter
          </button>
        </form>

        {/* Results */}
        {loading ? (
          <LoadingSpinner fullScreen={false} />
        ) : tables.length > 0 ? (
          <>
            <p className="text-gray-500 mb-6">{tables.length} table{tables.length !== 1 ? 's' : ''} found</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {tables.map((table) => (
                <TableCard key={table._id} table={table} />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-20">
            <FiSearch className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-xl text-gray-500">No tables found matching your criteria.</p>
            <button
              onClick={() => {
                setFilters({ location: 'all', isAvailable: '' });
                setTimeout(fetchTables, 0);
              }}
              className="mt-4 btn-outline"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default TablesPage;
