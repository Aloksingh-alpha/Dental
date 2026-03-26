import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, User, Phone, MessageSquare, Send, CheckCircle } from 'lucide-react';

export default function AppointmentForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    else if (!/^\d{10}$/.test(formData.phone.trim())) newErrors.phone = "Enter a valid 10-digit number";
    if (!formData.service) newErrors.service = "Please select a service";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Reset form after 5 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', phone: '', service: '', message: '' });
    }, 5000);
  };

  return (
    <section id="appointment" className="py-24 bg-surface relative overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-0 left-0 w-full h-full bg-primary/5 asymmetric-shape translate-y-1/2 -translate-x-1/2 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-sm font-bold text-primary uppercase tracking-[0.2em] mb-4">Request a Visit</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-on-surface editorial-spacing mb-8">
              Ready for a <br />
              <span className="text-primary">Better Smile?</span>
            </h3>
            <p className="text-lg text-on-surface-variant font-medium leading-relaxed mb-12">
              Fill out the form to request an appointment. Our clinical coordinator will call you back within 2 hours to confirm your slot.
            </p>

            <div className="flex flex-col gap-8">
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-white rounded-2xl clinical-shadow flex items-center justify-center text-primary border border-outline-variant/20">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-1">Emergency Call</p>
                  <a href="tel:+919415106191" className="text-2xl font-extrabold text-on-surface hover:text-primary transition-colors">+91 94151 06191</a>
                </div>
              </div>
              
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-white rounded-2xl clinical-shadow flex items-center justify-center text-primary border border-outline-variant/20">
                  <Calendar size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-1">Clinic Hours</p>
                  <p className="text-2xl font-extrabold text-on-surface">Mon - Sat: 10 AM - 8 PM</p>
                </div>
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white p-10 rounded-[3rem] clinical-shadow border border-outline-variant/30"
          >
            {isSubmitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6">
                  <CheckCircle size={40} />
                </div>
                <h4 className="text-3xl font-bold text-on-surface mb-4">Request Sent!</h4>
                <p className="text-on-surface-variant font-medium">Thank you for choosing Nirmal Dental Clinic. We'll contact you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-on-surface-variant uppercase tracking-wider px-2">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/50" size={20} />
                    <input 
                      type="text" 
                      placeholder="Enter your name"
                      className={`w-full bg-surface-container-low border ${errors.name ? 'border-red-400' : 'border-outline-variant/30'} rounded-2xl py-4 pl-12 pr-6 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium`}
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  {errors.name && <span className="text-xs text-red-500 font-bold px-2">{errors.name}</span>}
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-on-surface-variant uppercase tracking-wider px-2">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/50" size={20} />
                    <input 
                      type="tel" 
                      placeholder="10-digit mobile number"
                      className={`w-full bg-surface-container-low border ${errors.phone ? 'border-red-400' : 'border-outline-variant/30'} rounded-2xl py-4 pl-12 pr-6 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium`}
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                  {errors.phone && <span className="text-xs text-red-500 font-bold px-2">{errors.phone}</span>}
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-on-surface-variant uppercase tracking-wider px-2">Select Service</label>
                  <select 
                    className={`w-full bg-surface-container-low border ${errors.service ? 'border-red-400' : 'border-outline-variant/30'} rounded-2xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium appearance-none`}
                    value={formData.service}
                    onChange={(e) => setFormData({...formData, service: e.target.value})}
                  >
                    <option value="">Choose a treatment</option>
                    <option value="rct">Root Canal Treatment</option>
                    <option value="implant">Dental Implants</option>
                    <option value="cosmetic">Cosmetic Dentistry</option>
                    <option value="ortho">Orthodontics</option>
                    <option value="laser">Laser Dentistry</option>
                    <option value="other">Other Consultation</option>
                  </select>
                  {errors.service && <span className="text-xs text-red-500 font-bold px-2">{errors.service}</span>}
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-on-surface-variant uppercase tracking-wider px-2">Message (Optional)</label>
                  <div className="relative">
                    <MessageSquare className="absolute left-4 top-6 text-on-surface-variant/50" size={20} />
                    <textarea 
                      placeholder="Any specific concerns?"
                      rows={3}
                      className="w-full bg-surface-container-low border border-outline-variant/30 rounded-2xl py-4 pl-12 pr-6 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium resize-none"
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                    />
                  </div>
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-primary text-white py-5 rounded-2xl font-bold text-lg clinical-shadow hover:bg-primary-container transition-all flex items-center justify-center gap-3 disabled:opacity-70"
                >
                  {isSubmitting ? 'Sending...' : 'Confirm My Request'}
                  <Send size={20} />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
