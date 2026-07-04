// src/components/Skills.jsx
import React from 'react';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { Briefcase, HeartHandshake, Laptop } from 'lucide-react';

export default function Skills() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const categories = [
    {
      title: "Psychological Capabilities",
      icon: <HeartHandshake className="text-[#6C63FF]" size={22} />,
      list: ["Active Listening", "Case Study Documentation", "Client Interaction", "Community Survey & Data Collection", "Observation Matrix", "Mental Health Awareness"]
    },
    {
      title: "Professional Workflow",
      icon: <Briefcase className="text-[#A78BFA]" size={22} />,
      list: ["Report Writing", "Strategic Communication", "Interdisciplinary Teamwork", "Community Outreach Systems", "Dynamic Time Management"]
    },
    {
      title: "Technical Toolkits",
      icon: <Laptop className="text-[#4ECDC4]" size={22} />,
      list: ["Microsoft Word", "Microsoft Excel", "Microsoft PowerPoint", "Google Forms Systems", "Canva Layout Architecture"]
    }
  ];

  return (
    <section id="skills" ref={ref} className="py-24 bg-gradient-to-b from-transparent to-slate-100/50 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
          <h2 className="text-4xl font-bold tracking-tight text-[#1E293B]">Competency Metrics</h2>
          <p className="text-[#64748B] font-light">Comprehensive analysis of my active technological, clinical, and administrative functional skill assets.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((cat, cIdx) => (
            <motion.div 
              key={cIdx}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: cIdx * 0.1 }}
              className="bg-white/80 backdrop-blur-md p-8 rounded-3xl border border-slate-200/60 shadow-xl relative overflow-hidden flex flex-col"
            >
              <div className="flex items-center gap-3 mb-6 border-b border-slate-100 pb-4">
                {cat.icon}
                <h3 className="text-lg font-bold text-[#1E293B]">{cat.title}</h3>
              </div>
              <ul className="space-y-4 flex-grow">
                {cat.list.map((skill, sIdx) => (
                  <li key={sIdx} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-medium text-[#1E293B]">
                      <span>{skill}</span>
                    </div>
                    {/* Visual Animated Skill Bar Mock */}
                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${85 - (sIdx * 4) - (cIdx * 3)}%` } : {}}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="h-full bg-gradient-to-r from-[#6C63FF] to-[#A78BFA]"
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}