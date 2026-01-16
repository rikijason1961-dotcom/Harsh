
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getStoredServices } from '../services/db';
import { Service } from '../types';

const ServiceDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [service, setService] = useState<Service | null>(null);

  useEffect(() => {
    const allServices = getStoredServices();
    const found = allServices.find(s => s.id === id);
    if (found) setService(found);
  }, [id]);

  if (!service) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center">
        <h1 className="text-4xl font-bold mb-4">Service Not Found</h1>
        <Link to="/services" className="text-indigo-600 dark:text-indigo-400 hover:underline font-bold">Return to services</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="glass rounded-[3rem] overflow-hidden border border-black/5 dark:border-white/10">
        <div className="p-8 md:p-12 space-y-12">
          {/* Header */}
          <div className="flex flex-col md:flex-row gap-8 items-start md:items-center justify-between border-b border-black/5 dark:border-white/5 pb-8">
            <div className="flex items-center gap-6">
              <div className="text-7xl p-6 bg-black/5 dark:bg-white/5 rounded-3xl">{service.icon}</div>
              <div>
                <span className="text-xs uppercase tracking-widest text-indigo-600 dark:text-indigo-400 font-bold">{service.category}</span>
                <h1 className="text-4xl md:text-5xl font-black mt-1">{service.name}</h1>
              </div>
            </div>
            <div className="text-right">
              <div className="text-4xl font-black">₹{service.price}</div>
              <p className="text-slate-500 text-sm">Per {service.unit}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="md:col-span-2 space-y-8">
              <section>
                <h3 className="text-xl font-bold mb-4">Description</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{service.longDescription}</p>
              </section>

              {service.process && service.process.length > 0 && (
                <section>
                  <h3 className="text-xl font-bold mb-4">Process Steps</h3>
                  <div className="space-y-4">
                    {service.process.map((step, idx) => (
                      step && (
                        <div key={idx} className="flex items-center gap-4 text-slate-700 dark:text-slate-300">
                          <div className="w-8 h-8 rounded-full bg-indigo-600/10 dark:bg-indigo-600/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-xs">
                            {idx + 1}
                          </div>
                          <span>{step}</span>
                        </div>
                      )
                    ))}
                  </div>
                </section>
              )}
            </div>

            <div className="space-y-8">
              <section className="glass p-6 rounded-3xl space-y-4 border border-black/5 dark:border-white/10">
                <h3 className="text-lg font-bold">Details</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">Processing Time</span>
                    <span className="text-slate-700 dark:text-slate-200 font-bold">{service.timeRequired}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">Service Fee</span>
                    <span className="text-slate-700 dark:text-slate-200 font-bold">₹{service.price}</span>
                  </div>
                </div>
                <Link 
                  to={`/booking?serviceId=${service.id}`}
                  className="block w-full text-center py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold transition shadow-lg shadow-indigo-600/20"
                >
                  Book Service
                </Link>
              </section>

              {service.documents && service.documents.length > 0 && (
                <section className="glass p-6 rounded-3xl space-y-4 border border-black/5 dark:border-white/10">
                  <h3 className="text-lg font-bold">Required Documents</h3>
                  <ul className="space-y-2">
                    {service.documents.map((doc, idx) => (
                      doc && (
                        <li key={idx} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-400">
                          <span className="text-emerald-500 mt-1">✓</span>
                          {doc}
                        </li>
                      )
                    ))}
                  </ul>
                </section>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;
