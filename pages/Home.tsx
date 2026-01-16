
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getStoredServices } from '../services/db';
import { Service } from '../types';

const Home: React.FC = () => {
  const [featuredServices, setFeaturedServices] = useState<Service[]>([]);

  useEffect(() => {
    const allServices = getStoredServices();
    setFeaturedServices(allServices.slice(0, 4));
  }, []);

  return (
    <div className="space-y-24 pb-20">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-4 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-10 dark:opacity-20 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-fuchsia-600 rounded-full blur-[120px] animate-pulse"></div>
        </div>

        <div className="max-w-5xl mx-auto text-center space-y-8">
          <span className="inline-block px-4 py-1.5 rounded-full bg-indigo-600/5 dark:bg-white/5 border border-indigo-600/10 dark:border-white/10 text-indigo-600 dark:text-indigo-300 text-sm font-bold">
            ✨ Your Digital One-Stop Shop
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight text-slate-900 dark:text-white">
            Simplify Your <span className="gradient-text">Digital Journey</span> With Us
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed font-medium">
            From PAN cards to Passport applications, Printing to Professional CVs. Vishwakarma Computers provides fast, reliable, and professional cyber services.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link to="/services" className="w-full sm:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold transition shadow-xl shadow-indigo-600/30">
              Browse Services
            </Link>
            <Link to="/contact" className="w-full sm:w-auto px-8 py-4 glass hover:bg-black/5 dark:hover:bg-white/10 rounded-2xl font-bold transition">
              Contact Support
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold mb-2">Popular Services</h2>
            <p className="text-slate-600 dark:text-slate-400">Most requested services by our happy customers</p>
          </div>
          <Link to="/services" className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline hidden sm:block">View All</Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredServices.map(service => (
            <div key={service.id} className="glass p-6 rounded-3xl border border-black/5 dark:border-white/10 hover:border-indigo-500/50 transition-all group">
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform inline-block">{service.icon}</div>
              <h3 className="text-xl font-bold mb-2">{service.name}</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 line-clamp-2 leading-relaxed">{service.description}</p>
              <div className="flex items-center justify-between mt-auto">
                <span className="font-bold text-indigo-600 dark:text-indigo-400">₹{service.price}</span>
                <Link 
                  to={`/service/${service.id}`}
                  className="px-4 py-2 text-xs font-bold border border-black/10 dark:border-white/10 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition"
                >
                  Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-4 py-20 bg-slate-100/50 dark:bg-white/[0.02] rounded-[3rem] border border-black/5 dark:border-white/5">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Why Vishwakarma Computers?</h2>
          <p className="text-slate-600 dark:text-slate-400">Trusted by thousands for quality and reliability</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-indigo-600/10 dark:bg-indigo-600/20 text-indigo-600 dark:text-indigo-400 rounded-2xl flex items-center justify-center text-2xl mx-auto">⚡</div>
            <h4 className="text-xl font-bold">Fast Processing</h4>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">We value your time. Our services are optimized for maximum speed and minimum wait times.</p>
          </div>
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-fuchsia-600/10 dark:bg-fuchsia-600/20 text-fuchsia-600 dark:text-fuchsia-400 rounded-2xl flex items-center justify-center text-2xl mx-auto">🛡️</div>
            <h4 className="text-xl font-bold">Secure Handling</h4>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">Your documents and personal information are handled with the highest level of confidentiality.</p>
          </div>
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-emerald-600/10 dark:bg-emerald-600/20 text-emerald-600 dark:text-emerald-400 rounded-2xl flex items-center justify-center text-2xl mx-auto">💎</div>
            <h4 className="text-xl font-bold">Expert Guidance</h4>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">Our experienced staff ensures that your applications are filled correctly to avoid rejections.</p>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center gap-8 md:gap-16 opacity-30 dark:opacity-50 grayscale hover:grayscale-0 transition duration-500 font-black italic tracking-tighter text-slate-400 dark:text-slate-600">
        <div className="text-2xl">DIGITAL INDIA</div>
        <div className="text-2xl">GST COMPLIANT</div>
        <div className="text-2xl">IRCTC AGENT</div>
        <div className="text-2xl">CSC CENTER</div>
      </section>
    </div>
  );
};

export default Home;
