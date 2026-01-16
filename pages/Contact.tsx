
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleWhatsAppSend = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.message) {
      alert("Please enter at least your name and a message.");
      return;
    }

    const phoneNumber = "917491021576"; // India country code + your number
    const encodedMessage = encodeURIComponent(
      `*New Inquiry from Vishwakarma Computers*\n\n` +
      `*Name:* ${formData.name}\n` +
      `*Email:* ${formData.email || 'Not provided'}\n` +
      `*Subject:* ${formData.subject || 'General Inquiry'}\n\n` +
      `*Message:* ${formData.message}`
    );

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">Get In <span className="gradient-text">Touch</span></h1>
        <p className="text-slate-600 dark:text-slate-400">Have questions? We're here to help you at our Tatisilwai center.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass p-8 rounded-[3rem] space-y-8 border border-black/5 dark:border-white/10 shadow-lg">
          <div className="space-y-2">
            <h3 className="text-2xl font-bold">Send us a message</h3>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Responses via WhatsApp</p>
          </div>
          
          <form className="space-y-4" onSubmit={handleWhatsAppSend}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input 
                required
                type="text" 
                name="name"
                placeholder="Your Name" 
                value={formData.name}
                onChange={handleChange}
                className="w-full px-5 py-3 bg-white dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl focus:border-indigo-500 focus:outline-none transition text-slate-900 dark:text-white font-medium"
              />
              <input 
                type="email" 
                name="email"
                placeholder="Your Email (Optional)" 
                value={formData.email}
                onChange={handleChange}
                className="w-full px-5 py-3 bg-white dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl focus:border-indigo-500 focus:outline-none transition text-slate-900 dark:text-white font-medium"
              />
            </div>
            <input 
              type="text" 
              name="subject"
              placeholder="Subject" 
              value={formData.subject}
              onChange={handleChange}
              className="w-full px-5 py-3 bg-white dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl focus:border-indigo-500 focus:outline-none transition text-slate-900 dark:text-white font-medium"
            />
            <textarea 
              required
              rows={5} 
              name="message"
              placeholder="How can we help you?" 
              value={formData.message}
              onChange={handleChange}
              className="w-full px-5 py-3 bg-white dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl focus:border-indigo-500 focus:outline-none transition text-slate-900 dark:text-white font-medium"
            ></textarea>
            
            <button 
              type="submit"
              className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl font-bold transition shadow-xl shadow-emerald-600/30 flex items-center justify-center gap-3"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
              Send Message via WhatsApp
            </button>
          </form>
        </div>

        <div className="space-y-6">
          <div className="glass p-6 rounded-3xl flex items-center gap-6 border border-black/5 dark:border-white/10">
            <div className="w-12 h-12 bg-indigo-600/10 dark:bg-indigo-600/20 text-indigo-600 dark:text-indigo-400 rounded-xl flex items-center justify-center text-xl">📍</div>
            <div>
              <h4 className="font-bold">Address</h4>
              <p className="text-sm text-slate-600 dark:text-slate-400">Tatisilwai Chowk Near BEED Banglo, Po+Ps- Tatisilwai, Ranchi, Jharkhand-835103</p>
            </div>
          </div>
          <div className="glass p-6 rounded-3xl flex items-center gap-6 border border-black/5 dark:border-white/10">
            <div className="w-12 h-12 bg-emerald-600/10 dark:bg-emerald-600/20 text-emerald-600 dark:text-emerald-400 rounded-xl flex items-center justify-center text-xl">📞</div>
            <div>
              <h4 className="font-bold">Phone</h4>
              <p className="text-sm text-slate-600 dark:text-slate-400">7491021576</p>
            </div>
          </div>
          <div className="glass p-6 rounded-3xl flex items-center gap-6 border border-black/5 dark:border-white/10">
            <div className="w-12 h-12 bg-fuchsia-600/10 dark:bg-fuchsia-600/20 text-fuchsia-600 dark:text-fuchsia-400 rounded-xl flex items-center justify-center text-xl">📧</div>
            <div>
              <h4 className="font-bold">Email</h4>
              <p className="text-sm text-slate-600 dark:text-slate-400">tatisilwai.cafe@gmail.com</p>
            </div>
          </div>

          <div className="h-64 rounded-[2rem] overflow-hidden glass border border-black/5 dark:border-white/10 grayscale">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14652.893112108873!2d85.42232335!3d23.3439401!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f4e2424075b9f7%3A0x63d04736f1c79a93!2sTatisilwai%2C%20Jharkhand%20835103!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy"
              title="Vishwakarma Computers Map"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
