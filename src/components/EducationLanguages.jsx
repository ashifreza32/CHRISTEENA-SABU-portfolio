// src/components/EducationLanguages.jsx
import React from 'react';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { GraduationCap, Languages } from 'lucide-react';

export default function EducationLanguages() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="education" ref={ref} className="py-24 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        
        {/* Education Timeline */}
        <div className="lg:col-span-7 space-y-8">
          <div className="flex items-center gap-3 mb-2">
            <GraduationCap className="text-[#6C63FF]" size={28} />
            <h2 className="text-3xl font-bold tracking-tight text-[#1E293B]">Academic Chronology</h2>
          </div>
          <div className="space-y-6 border-l border-slate-200 pl-6 relative">
            
            <motion.div initial={{ opacity: 0, x: -10 }} animate={inView ? { opacity: 1, x: 0 } : {}} className="relative space-y-2">
              <div className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full bg-[#6C63FF]" />
              <span className="text-xs font-bold text-[#6C63FF] bg-[#6C63FF]/10 px-2.5 py-0.5 rounded-full">2023 – Present</span>
              <h3 className="text-xl font-bold text-[#1E293B]">Bachelor of Science in Applied Psychology</h3>
              <p className="text-sm font-medium text-[#64748B]">The Neotia University</p>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: -10 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.1 }} className="relative space-y-2">
              <div className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full bg-slate-300" />
              <span className="text-xs font-bold text-[#64748B] bg-slate-100 px-2.5 py-0.5 rounded-full">Graduated 2022</span>
              <h3 className="text-xl font-bold text-[#1E293B]">Higher Secondary Education Degree</h3>
              <p className="text-sm font-medium text-[#64748B]">Chavara Darsan CMI Public School</p>
            </motion.div>

          </div>
        </div>

        {/* Language Cards */}
        <div className="lg:col-span-5 space-y-8">
          <div className="flex items-center gap-3 mb-2">
            <Languages className="text-[#A78BFA]" size={26} />
            <h2 className="text-3xl font-bold tracking-tight text-[#1E293B]">Linguistic Facility</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { name: "Malayalam", level: "Native Proficiency", label: "Native" },
              { name: "English", level: "Fluent Speaker", label: "Fluent" },
              { name: "Hindi", level: "Professional Scope", label: "Proficient" }
            ].map((lang, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -4 }}
                className="bg-white/60 p-5 rounded-2xl border border-slate-200/60 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <h4 className="text-lg font-bold text-[#1E293B]">{lang.name}</h4>
                  <p className="text-xs text-[#64748B] mt-1 font-light">{lang.level}</p>
                </div>
                <span className="text-[10px] font-bold text-[#6C63FF] uppercase tracking-wider bg-[#6C63FF]/5 px-2 py-0.5 rounded border border-[#6C63FF]/10 self-start mt-4">
                  {lang.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}