import { MapPin, Phone, Mail, Instagram, Facebook, Twitter, ExternalLink } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-surface-container-high text-on-surface pt-24 pb-12 overflow-hidden relative border-t border-outline-variant/30">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 asymmetric-shape translate-x-1/4 -translate-y-1/4 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 relative z-10">
        <div className="lg:col-span-4 flex flex-col gap-8">
          <a href="#home" className="flex items-center gap-2">
            <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white font-bold text-2xl">N</div>
            <div className="flex flex-col">
              <span className="font-headline font-extrabold text-2xl leading-none text-on-surface">NIRMAL</span>
              <span className="font-sans text-[11px] tracking-[0.2em] uppercase text-primary font-bold">Dental Clinic</span>
            </div>
          </a>
          <p className="text-on-surface-variant font-medium leading-relaxed max-w-sm">
            Providing world-class dental care in Lucknow for over 20 years. Led by Dr. Pallavi Mittal, we specialize in painless treatments and advanced clinical protocols.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center hover:bg-primary hover:text-white transition-colors border border-outline-variant/30 text-on-surface-variant">
              <Instagram size={20} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center hover:bg-primary hover:text-white transition-colors border border-outline-variant/30 text-on-surface-variant">
              <Facebook size={20} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center hover:bg-primary hover:text-white transition-colors border border-outline-variant/30 text-on-surface-variant">
              <Twitter size={20} />
            </a>
          </div>
        </div>

        <div className="lg:col-span-2 flex flex-col gap-8">
          <h4 className="text-lg font-bold text-on-surface">Quick Links</h4>
          <div className="flex flex-col gap-4 text-on-surface-variant font-medium">
            <a href="#home" className="hover:text-primary transition-colors">Home</a>
            <a href="#about" className="hover:text-primary transition-colors">About Dr. Pallavi</a>
            <a href="#services" className="hover:text-primary transition-colors">Our Services</a>
            <a href="#gallery" className="hover:text-primary transition-colors">Gallery</a>
            <a href="#appointment" className="hover:text-primary transition-colors">Book Appointment</a>
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col gap-8">
          <h4 className="text-lg font-bold text-on-surface">Find Us</h4>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold text-on-surface mb-1">Clinic Address</p>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    Nirmal Dental Clinic, <br />
                    Indira Nagar, Lucknow, <br />
                    Uttar Pradesh - 226016
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold text-on-surface mb-1">Contact Numbers</p>
                  <a href="tel:+919415106191" className="text-sm text-on-surface-variant hover:text-primary transition-colors">+91 94151 06191</a>
                  <br />
                  <a href="tel:+915221234567" className="text-sm text-on-surface-variant hover:text-primary transition-colors">+91 522 123 4567</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold text-on-surface mb-1">Email Address</p>
                  <a href="mailto:info@nirmaldental.com" className="text-sm text-on-surface-variant hover:text-primary transition-colors">info@nirmaldental.com</a>
                </div>
              </div>
            </div>
            
            <div className="rounded-3xl overflow-hidden border border-outline-variant/30 h-48 md:h-full min-h-[200px] relative group">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3558.558356193796!2d80.9954033150443!3d26.885781983138356!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399be28976495555%3A0x6b7a9f7e8e8e8e8e!2sIndira%20Nagar%2C%20Lucknow%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Nirmal Dental Clinic Location"
              ></iframe>
              <a 
                href="https://maps.google.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="absolute bottom-4 right-4 bg-white text-on-surface px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 shadow-xl opacity-0 group-hover:opacity-100 transition-opacity border border-outline-variant/20"
              >
                Get Directions
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-24 mt-12 border-t border-outline-variant/10 flex flex-col md:flex-row items-center justify-between gap-6 text-on-surface-variant/40 text-xs font-bold uppercase tracking-widest">
        <p>© {currentYear} Nirmal Dental Clinic. All Rights Reserved.</p>
        <div className="flex items-center gap-8">
          <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Sitemap</a>
        </div>
      </div>
    </footer>
  );
}
