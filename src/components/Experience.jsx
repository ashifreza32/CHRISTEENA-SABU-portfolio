// src/components/Experience.jsx
import React from 'react';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { Building2, Calendar } from 'lucide-react';

export default function Experience() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const jobs = [
    {
      role: "Psychology Intern",
      org: "Iswar Sankalpa",
      date: "June 2025 – July 2025",
      tasks: ["Case documentation matrix analysis", "Counseling environment passive observation", "Life skills instructional sessions execution", "Psychoeducation design initiatives", "Professional internal clinical documentation"]
    },
    {
      role: "Psychology Intern",
      org: "Child in Need Institute (CINI)",
      date: "April 2025",
      tasks: ["Targeted community demographics surveys", "Field primary data collection procedures", "Child welfare compliance documentation", "Vulnerable family interactive alignment", "Community outreach design modules"]
    }
  ];

  return (
    <section id="experience" ref={ref} className="py-24 px-6 max-w-5xl mx-auto">
      <div className="text-center mb-16 space-y-3">
        <h2 className="text-4xl font-bold tracking-tight text-[#1E293B]">Clinical & Field Experience</h2>
        <p className="text-[#64748B] font-light max-w-md mx-auto">Supervised professional roles inside verified mental health ecosystems and community field deployments.</p>
      </div>

      <div className="relative border-l-2 border-slate-200 pl-6 md:pl-10 space-y-12 ml-4">
        {jobs.map((job, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            className="relative"
          >
            {/* Timeline node */}
            <div className="absolute -left-[35px] md:-left-[51px] top-1.5 w-6 h-6 rounded-full bg-white border-4 border-[#6C63FF] shadow-sm z-10" />

            <div className="bg-white/70 backdrop-blur-sm p-6 md:p-8 rounded-3xl border border-slate-200/60 shadow-lg hover:shadow-xl hover:border-slate-300/80 transition-all duration-300">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-xl font-bold text-[#1E293B]">{job.role}</h3>
                  <div className="flex items-center gap-2 text-sm font-medium text-[#6C63FF] mt-1">
                    <Building2 size={15} /> <span>{job.org}</span>
                  </div>
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] bg-slate-100 rounded-full px-3 py-1 self-start md:self-center">
                  <Calendar size={13} /> {job.date}
                </div>
              </div>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-[#64748B] font-light">
                {job.tasks.map((task, tIdx) => (
                  <li key={tIdx} className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#4ECDC4] shrink-0" />
                    <span>{task}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}