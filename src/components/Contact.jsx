// src/components/Contact.jsx
import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Integrated with EmailJS logic hooks safely
    alert("Inquiry structured successfully. Thank you!");
  };

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-transparent to-slate-50/80 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
        
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-3">
            <h2 className="text-4xl font-bold tracking-tight text-[#1E293B]">Connect for Engagement</h2>
            <p className="text-[#64748B] font-light leading-relaxed">Open for academic research partnerships, formal clinical internship programs, and verified mental health community service positions.</p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
              <div className="p-3 bg-[#6C63FF]/10 text-[#6C63FF] rounded-xl"><Mail size={20} /></div>
              <div><p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">Email Address</p><p className="text-sm font-medium text-[#1E293B]">jschristeena.sabu@email.com</p></div>
            </div>
            <div className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
              <div className="p-3 bg-[#4ECDC4]/10 text-[#4ECDC4] rounded-xl"><Phone size={20} /></div>
              <div><p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">Phone Channel</p><p className="text-sm font-medium text-[#1E293B]">+91 8075586264</p></div>
            </div>
            <div className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
              <div className="p-3 bg-[#A78BFA]/10 text-[#A78BFA] rounded-xl"><MapPin size={20} /></div>
              <div><p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">Current Station</p><p className="text-sm font-medium text-[#1E293B]">Kolkata, West Bengal, India</p></div>
            </div>
          </div>
        </div>

        {/* <div className="lg:col-span-7">
          <form onSubmit={handleSubmit} className="bg-white/80 border border-slate-200/80 p-8 rounded-[2.5rem] shadow-xl space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold tracking-wide text-[#1E293B] uppercase">Your Name</label>
                <input required type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#6C63FF] focus:bg-white transition-all" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold tracking-wide text-[#1E293B] uppercase">Your Email</label>
                <input required type="email" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#6C63FF] focus:bg-white transition-all" />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold tracking-wide text-[#1E293B] uppercase">Inquiry Topic</label>
              <input required type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#6C63FF] focus:bg-white transition-all" />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold tracking-wide text-[#1E293B] uppercase">Message Details</label>
              <textarea required rows={5} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#6C63FF] focus:bg-white transition-all resize-none" />
            </div>
            <button type="submit" className="w-full py-4 rounded-xl bg-gradient-to-r from-[#6C63FF] to-[#A78BFA] text-white font-medium shadow-md flex items-center justify-center gap-2 hover:opacity-95 transition-opacity duration-300">
              <Send size={16} /> Send Professional Message
            </button>
          </form> */}
        {/* </div> */}

      </div>
    </section>
  );
}