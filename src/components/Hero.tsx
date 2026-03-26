import { motion } from 'motion/react';
import { ArrowRight, Star, Shield, Clock } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen pt-32 pb-20 overflow-hidden bg-surface flex items-center">
      {/* Background Accents */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 asymmetric-shape -translate-y-1/4 translate-x-1/4 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-tertiary/5 asymmetric-shape translate-y-1/4 -translate-x-1/4 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-6"
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-bold tracking-wide uppercase">
            <Star size={14} fill="currentColor" />
            20+ Years of Clinical Excellence
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-extrabold text-on-surface leading-[1.1] editorial-spacing">
            Expert Dental Care <br />
            <span className="text-primary">For Your Family.</span>
          </h1>
          
          <p className="text-lg text-on-surface-variant max-w-lg leading-relaxed font-medium">
            Experience the perfect blend of advanced technology and compassionate care at Nirmal Dental Clinic, led by Dr. Pallavi Mittal in Lucknow.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
            <a 
              href="#appointment" 
              className="w-full sm:w-auto bg-primary text-white px-8 py-4 rounded-2xl font-bold text-lg clinical-shadow hover:scale-105 transition-transform flex items-center justify-center gap-2"
            >
              Book Appointment
              <ArrowRight size={20} />
            </a>
            <a 
              href="#services" 
              className="w-full sm:w-auto bg-white text-on-surface px-8 py-4 rounded-2xl font-bold text-lg border border-outline-variant hover:bg-surface-container transition-colors flex items-center justify-center gap-2"
            >
              Explore Services
            </a>
          </div>

          <div className="grid grid-cols-3 gap-6 pt-8 border-t border-outline-variant/30 mt-4">
            <div className="flex flex-col gap-1">
              <span className="text-2xl font-extrabold text-primary leading-none">15k+</span>
              <span className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Happy Patients</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-2xl font-extrabold text-primary leading-none">20+</span>
              <span className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Years Exp.</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-2xl font-extrabold text-primary leading-none">4.9/5</span>
              <span className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Google Rating</span>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10 rounded-[3rem] overflow-hidden clinical-shadow aspect-[4/5] bg-surface-container-high border-4 border-white">
            <img 
              src="https://picsum.photos/seed/dentist-clinic/800/1000" 
              alt="Nirmal Dental Clinic Interior" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
          </div>
          
          {/* Floating Badge */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl clinical-shadow z-20 flex items-center gap-4 border border-outline-variant/20"
          >
            <div className="w-12 h-12 bg-tertiary-fixed rounded-2xl flex items-center justify-center text-tertiary">
              <Shield size={24} />
            </div>
            <div>
              <p className="text-sm font-bold text-on-surface">Certified Care</p>
              <p className="text-xs text-on-surface-variant">ISO 9001:2015 Clinic</p>
            </div>
          </motion.div>

          {/* Floating Badge 2 */}
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute top-12 -right-6 bg-white p-6 rounded-3xl clinical-shadow z-20 flex items-center gap-4 border border-outline-variant/20"
          >
            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
              <Clock size={24} />
            </div>
            <div>
              <p className="text-sm font-bold text-on-surface">Quick RCT</p>
              <p className="text-xs text-on-surface-variant">Single Sitting Available</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
