
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-20">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-black">Empowering Your <span className="gradient-text">Digital Presence</span></h1>
        <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">Vishwakarma Computers started as a small cyber café with a mission to bridge the digital divide in our community.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="glass rounded-[3rem] overflow-hidden aspect-video relative border border-black/5 dark:border-white/10 shadow-lg">
          <img 
            src="https://picsum.photos/seed/cyber/800/600" 
            alt="Our Workspace" 
            className="w-full h-full object-cover opacity-60 dark:opacity-40"
          />
          <div className="absolute inset-0 bg-indigo-900/10 dark:bg-indigo-900/20"></div>
        </div>
        <div className="space-y-6">
          <h2 className="text-3xl font-bold">Over 10 Years of Excellence</h2>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
            Founded in 2014, Vishwakarma Computers has grown to be the most trusted name for government documentation and online services. We understand the complexities of digital forms and official applications, and we're here to make it simple for you.
          </p>
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-1">
              <p className="text-2xl font-black text-indigo-600 dark:text-indigo-400">10k+</p>
              <p className="text-xs uppercase tracking-widest text-slate-500 font-bold">Happy Clients</p>
            </div>
            <div className="space-y-1">
              <p className="text-2xl font-black text-indigo-600 dark:text-indigo-400">50+</p>
              <p className="text-xs uppercase tracking-widest text-slate-500 font-bold">Services Offered</p>
            </div>
            <div className="space-y-1">
              <p className="text-2xl font-black text-indigo-600 dark:text-indigo-400">99.9%</p>
              <p className="text-xs uppercase tracking-widest text-slate-500 font-bold">Success Rate</p>
            </div>
            <div className="space-y-1">
              <p className="text-2xl font-black text-indigo-600 dark:text-indigo-400">24/7</p>
              <p className="text-xs uppercase tracking-widest text-slate-500 font-bold">Online Support</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
