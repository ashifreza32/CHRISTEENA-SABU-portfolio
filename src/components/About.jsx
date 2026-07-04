// src/components/About.jsx
import React from 'react';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  const metrics = [
    { value: "2+", label: "Field Internships" },
    { value: "3+", label: "Research Projects" },
    { value: "100+", label: "Community Interactions" },
    { value: "100%", label: "Professional Care" }
  ];

  return (
    <section id="about" ref={ref} className="py-24 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        <div className="lg:col-span-7 space-y-6">
          <div className="h-1 w-12 bg-[#6C63FF]" />
          <h2 className="text-4xl font-bold tracking-tight text-[#1E293B]">Personal Mission & Framework</h2>
          <p className="text-lg text-[#64748B] leading-relaxed font-light">
            Applied Psychology undergraduate with hands-on internship experience across community mental health organizations, working directly with children, families, and marginalized groups on case documentation, field surveys, and psychosocial outreach.
          </p>
          <p className="text-lg text-[#64748B] leading-relaxed font-light">
            Focused systematically on counseling and child development, with valuable structural exposure to direct client interaction and multi-systemic rehabilitation processes executed under rigid professional supervision.
          </p>
        </div>

        <div className="lg:col-span-5 grid grid-cols-2 gap-4">
          {metrics.map((metric, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white/60 backdrop-blur-sm p-6 rounded-3xl border border-white/60 shadow-md text-center hover:border-[#6C63FF]/20 hover:shadow-lg transition-all duration-300"
            >
              <h3 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-[#6C63FF] to-[#A78BFA] bg-clip-text text-transparent mb-1">
                {metric.value}
              </h3>
              <p className="text-xs font-semibold tracking-wide text-[#64748B] uppercase">{metric.label}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}