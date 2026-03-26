import { motion } from 'motion/react';
import { Award, GraduationCap, Users, CheckCircle2 } from 'lucide-react';

export default function About() {
  const stats = [
    { icon: <GraduationCap size={24} />, label: "BDS, MDS", sub: "King George's Medical University" },
    { icon: <Award size={24} />, label: "20+ Years", sub: "Clinical Experience" },
    { icon: <Users size={24} />, label: "15,000+", sub: "Successful Procedures" },
  ];

  const highlights = [
    "Specialist in Single Sitting Root Canal Treatment",
    "Expert in Dental Implants & Laser Dentistry",
    "Pioneer in Painless Dental Procedures",
    "Member of Indian Dental Association (IDA)",
    "Published Researcher in Oral Health",
    "Dedicated to Patient-Centric Care"
  ];

  return (
    <section id="about" className="py-24 bg-surface overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="relative z-10 rounded-[4rem] overflow-hidden clinical-shadow aspect-[4/5] bg-surface-container-high border-8 border-white">
            <img 
              src="https://picsum.photos/seed/dentist-doctor/800/1000" 
              alt="Dr. Pallavi Mittal" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
          </div>
          
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-tertiary-fixed asymmetric-shape -z-10 animate-pulse" />
          <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-primary/10 asymmetric-shape -z-10" />
          
          <div className="absolute bottom-10 left-10 right-10 bg-white/90 backdrop-blur-md p-6 rounded-3xl clinical-shadow border border-white/50 z-20">
            <p className="text-primary font-bold text-xl mb-1">Dr. Pallavi Mittal</p>
            <p className="text-on-surface-variant font-medium text-sm">BDS, MDS | Senior Dental Surgeon</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex flex-col gap-8"
        >
          <div>
            <h2 className="text-sm font-bold text-primary uppercase tracking-[0.2em] mb-4">Meet the Doctor</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-on-surface editorial-spacing mb-6">
              A Legacy of <br />
              <span className="text-primary">Clinical Excellence.</span>
            </h3>
            <p className="text-lg text-on-surface-variant font-medium leading-relaxed">
              Dr. Pallavi Mittal is a renowned dental surgeon in Lucknow with over two decades of experience. Her commitment to painless dentistry and advanced clinical protocols has made Nirmal Dental Clinic a trusted name for thousands of families.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {stats.map((stat, i) => (
              <div key={i} className="flex flex-col gap-2 p-4 rounded-2xl bg-surface-container-low border border-outline-variant/20">
                <div className="text-primary">{stat.icon}</div>
                <div>
                  <p className="font-bold text-on-surface text-sm">{stat.label}</p>
                  <p className="text-[10px] uppercase tracking-wider text-on-surface-variant font-bold">{stat.sub}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {highlights.map((item, i) => (
              <div key={i} className="flex items-center gap-3 text-on-surface-variant font-medium">
                <CheckCircle2 size={18} className="text-primary shrink-0" />
                <span className="text-sm">{item}</span>
              </div>
            ))}
          </div>

          <div className="pt-4">
            <a 
              href="#appointment" 
              className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-2xl font-bold text-lg clinical-shadow hover:bg-primary-container transition-all"
            >
              Consult Dr. Pallavi
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
