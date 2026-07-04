// src/components/Hero.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Heart, Sparkles, Smile, ShieldCheck } from 'lucide-react';


export default function Hero() {
  const strings = ["Applied Psychology Student", "Counseling Enthusiast", "Community Mental Health Intern", "Child Development Learner"];
  const [currentStringIndex, setCurrentStringIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const fullText = strings[currentStringIndex];
    
    if (isDeleting) {
      timer = setTimeout(() => {
        setCurrentText(fullText.substring(0, currentText.length - 1));
      }, 50);
    } else {
      timer = setTimeout(() => {
        setCurrentText(fullText.substring(0, currentText.length + 1));
      }, 100);
    }

    if (!isDeleting && currentText === fullText) {
      timer = setTimeout(() => setIsDeleting(true), 1500);
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setCurrentStringIndex((prev) => (prev + 1) % strings.length);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentStringIndex]);

  return (
    <section id="home" className="min-h-screen pt-32 pb-20 flex items-center justify-center relative px-6">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Text Area */}
        <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left order-2 lg:order-1">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-[#6C63FF]/10 to-[#A78BFA]/10 border border-[#6C63FF]/20 text-[#6C63FF] rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider self-center lg:self-start mb-6 shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5" /> B.Sc Applied Psychology Student
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4 text-[#1E293B]"
          >
            CHRISTEENA SABU
          </motion.h1>

          <div className="h-10 mb-6 flex items-center justify-center lg:justify-start">
            <span className="text-xl md:text-2xl font-medium text-[#64748B]">Specializing as </span>
            <span className="text-xl md:text-2xl font-semibold bg-gradient-to-r from-[#6C63FF] to-[#4ECDC4] bg-clip-text text-transparent ml-2 border-r-2 border-[#6C63FF] pr-1 animate-pulse-soft">
              {currentText}
            </span>
          </div>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg text-[#64748B] max-w-xl mb-10 leading-relaxed font-light"
          >
            Empathetic aspiring researcher and practitioner dedicated to mental health support, child welfare optimization, and systematic community development outreach.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center"
          >
            <a href="#contact" className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#6C63FF] to-[#A78BFA] text-white font-medium shadow-lg shadow-[#6C63FF]/20 hover:shadow-xl hover:shadow-[#6C63FF]/30 hover:scale-[1.02] transition-all duration-300 w-full sm:w-auto text-center">
              Contact Me
            </a>
            <a href="#projects" className="px-8 py-3.5 rounded-full bg-white border border-slate-200 text-[#1E293B] font-medium shadow-sm hover:bg-slate-50 hover:border-slate-300 transition-all duration-300 w-full sm:w-auto text-center">
              View Projects
            </a>
          </motion.div>
        </div>

        {/* Interactive Floating Card Elements */}
        <div className="lg:col-span-5 relative flex justify-center items-center order-1 lg:order-2">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 60, delay: 0.2 }}
            className="w-72 h-72 md:w-96 md:h-96 rounded-[2.5rem] bg-gradient-to-tr from-white to-slate-50/50 p-6 shadow-2xl border border-white/60 backdrop-blur-sm relative flex flex-col items-center justify-center text-center group overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#6C63FF]/5 via-transparent to-[#4ECDC4]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-[#6C63FF] to-[#A78BFA] flex items-center justify-center text-white text-4xl font-bold shadow-xl shadow-[#6C63FF]/20 mb-6 overflow-hidden">
  <img 
    src="/profilepic.png" 
    alt="Profile or Avatar" 
    className="w-full h-full object-cover"
  />
</div>
            <h3 className="text-2xl font-bold text-[#1E293B]">Christeena Sabu</h3>
            <p className="text-sm text-[#64748B] mt-1 font-medium">Kolkata / India</p>
            <div className="w-24 h-1 bg-gradient-to-r from-[#6C63FF] to-[#4ECDC4] rounded-full mt-6" />
          </motion.div>

          {/* Micro Psychology Accent Cards */}
          <motion.div animate={{ y: [0, -12, 0] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }} className="absolute -top-4 -left-4 bg-white/80 backdrop-blur-md p-3.5 rounded-2xl shadow-lg border border-white/40 flex items-center gap-3">
            <div className="p-2 bg-[#6C63FF]/10 text-[#6C63FF] rounded-xl"><Heart size={20} /></div>
            <div className="text-left"><p className="text-xs text-[#64748B] font-medium">Empathy</p><p className="text-xs font-bold text-[#1E293B]">First Focused</p></div>
          </motion.div>

          <motion.div animate={{ y: [0, 12, 0] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }} className="absolute bottom-6 -right-6 bg-white/80 backdrop-blur-md p-3.5 rounded-2xl shadow-lg border border-white/40 flex items-center gap-3">
            <div className="p-2 bg-[#4ECDC4]/10 text-[#4ECDC4] rounded-xl"><Smile size={20} /></div>
            <div className="text-left"><p className="text-xs text-[#64748B] font-medium">Support</p><p className="text-xs font-bold text-[#1E293B]">Therapeutic</p></div>
          </motion.div>
        </div>

      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
        <ArrowDown className="w-5 h-5 text-[#64748B]" />
      </div>
    </section>
  );
}