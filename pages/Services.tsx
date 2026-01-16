
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getStoredServices } from '../services/db';
import { Service, ServiceCategory } from '../types';

const Services: React.FC = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [activeCategory, setActiveCategory] = useState<ServiceCategory | 'All'>('All');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    setServices(getStoredServices());
  }, []);

  const categories = ['All', ...Object.values(ServiceCategory)];

  const filteredServices = services.filter(service => {
    const matchesCategory = activeCategory === 'All' || service.category === activeCategory;
    const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">Our <span className="gradient-text">Professional Services</span></h1>
        <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto">Transparent pricing. Professional delivery. Select from a wide range of cyber and government services.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-6 items-center justify-between sticky top-20 z-40 bg-slate-50/80 dark:bg-[#0f172a]/80 backdrop-blur-xl p-4 rounded-3xl border border-black/5 dark:border-white/5">
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat as any)}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition ${
                activeCategory === cat 
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' 
                : 'bg-black/5 dark:bg-white/5 text-slate-600 dark:text-slate-400 hover:bg-black/10 dark:hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        
        <div className="w-full md:w-72">
          <input 
            type="text" 
            placeholder="Search services..." 
            className="w-full px-5 py-2.5 bg-white dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl focus:border-indigo-500 focus:outline-none transition text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredServices.length > 0 ? (
          filteredServices.map(service => (
            <div key={service.id} className="glass group rounded-3xl overflow-hidden flex flex-col border border-black/5 dark:border-white/10 hover:border-indigo-500/50 transition duration-300">
              <div className="p-6 space-y-4">
                <div className="flex justify-between items-start">
                  <div className="text-4xl">{service.icon}</div>
                  <span className="text-[10px] uppercase tracking-widest px-2 py-1 bg-black/5 dark:bg-white/5 text-slate-500 dark:text-slate-400 rounded-md font-bold">
                    {service.category}
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-bold group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition">{service.name}</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm mt-1 line-clamp-2">{service.description}</p>
                </div>
                <div className="pt-2">
                  <span className="text-2xl font-bold">₹{service.price}</span>
                  <span className="text-slate-500 text-xs ml-1">/ {service.unit}</span>
                </div>
              </div>
              <div className="mt-auto p-4 flex gap-2 border-t border-black/5 dark:border-white/5">
                <Link 
                  to={`/service/${service.id}`}
                  className="flex-1 text-center py-2 text-sm font-bold rounded-xl glass hover:bg-black/5 dark:hover:bg-white/10 transition border border-black/5 dark:border-white/10"
                >
                  Details
                </Link>
                <Link 
                  to={`/booking?serviceId=${service.id}`}
                  className="flex-1 text-center py-2 text-sm font-bold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white transition"
                >
                  Book Now
                </Link>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-20 text-center text-slate-500">
            No services found matching your criteria.
          </div>
        )}
      </div>
    </div>
  );
};

export default Services;
