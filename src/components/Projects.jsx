// src/components/Projects.jsx
import React from 'react';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { ShieldAlert, HeartPulse, Sparkles } from 'lucide-react';

export default function Projects() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const projects = [
    {
      title: "G-SAFE Initiative",
      icon: <Sparkles className="text-[#6C63FF]" size={26} />,
      desc: "Collaborated extensively with LGBTQ+ youth segments through outreach frameworks promoting social integration, mental well-being support mechanisms, and systematic optimization of participant metric data tracking."
    },
    {
      title: "Rescue Framework System",
      icon: <ShieldAlert className="text-[#4ECDC4]" size={26} />,
      desc: "Observed child protection caseworker field operations, verified legal-medical cross documentation parameters, and structured an overview of modern multidisciplinary coordination workflows."
    },
    {
      title: "Sarbari Shelter Protocols",
      icon: <HeartPulse className="text-[#A78BFA]" size={26} />,
      desc: "Attended formal counseling operations, organized structural daily log portfolios, and engineered interactive operational activity agendas for women fighting psychosocial disabilities."
    }
  ];

  return (
    <section id="projects" ref={ref} className="py-24 bg-gradient-to-b from-slate-100/50 to-transparent px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
          <h2 className="text-4xl font-bold tracking-tight text-[#1E293B]">Key Programmatic Engagements</h2>
          <p className="text-[#64748B] font-light">Focused intervention schemas, institutional observation roles, and specialized demographic support cases.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white/80 border border-white/60 p-8 rounded-[2rem] shadow-xl hover:shadow-2xl hover:border-[#6C63FF]/20 group transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center border border-slate-100 mb-6 group-hover:scale-110 transition-transform duration-300">
                  {project.icon}
                </div>
                <h3 className="text-2xl font-bold text-[#1E293B] mb-3 group-hover:text-[#6C63FF] transition-colors">{project.title}</h3>
                <p className="text-sm text-[#64748B] leading-relaxed font-light">{project.desc}</p>
              </div>
              <div className="w-full h-[2px] bg-slate-100 mt-6 relative overflow-hidden">
                <div className="absolute top-0 left-0 h-full w-0 bg-[#6C63FF] group-hover:w-full transition-all duration-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}