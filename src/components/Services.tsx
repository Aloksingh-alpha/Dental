import { motion } from 'motion/react';
import { Activity, Heart, Smile, Zap, Layers, Microscope } from 'lucide-react';

const services = [
  {
    title: "Root Canal Treatment",
    description: "Painless, single-sitting RCT using advanced rotary endodontics.",
    icon: <Zap size={32} />,
    color: "bg-primary/10 text-primary",
    size: "md:col-span-2"
  },
  {
    title: "Dental Implants",
    description: "Replace missing teeth with permanent, natural-looking implants.",
    icon: <Layers size={32} />,
    color: "bg-tertiary-fixed text-tertiary",
    size: "md:col-span-1"
  },
  {
    title: "Laser Dentistry",
    description: "Minimally invasive gum treatments and surgeries with lasers.",
    icon: <Microscope size={32} />,
    color: "bg-surface-container-highest text-on-surface",
    size: "md:col-span-1"
  },
  {
    title: "Orthodontics",
    description: "Braces and invisible aligners for a perfectly aligned smile.",
    icon: <Activity size={32} />,
    color: "bg-primary/5 text-primary",
    size: "md:col-span-1"
  },
  {
    title: "Cosmetic Dentistry",
    description: "Teeth whitening, veneers, and smile makeovers.",
    icon: <Smile size={32} />,
    color: "bg-tertiary/10 text-tertiary",
    size: "md:col-span-2"
  },
  {
    title: "Pediatric Care",
    description: "Gentle dental care for children in a friendly environment.",
    icon: <Heart size={32} />,
    color: "bg-surface-container-low text-on-surface-variant",
    size: "md:col-span-1"
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-surface-container-lowest">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold text-primary uppercase tracking-[0.2em] mb-4">Our Expertise</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-on-surface editorial-spacing">
              Specialized Care for <br />
              <span className="text-primary-container">Every Smile.</span>
            </h3>
          </div>
          <p className="text-on-surface-variant font-medium max-w-sm">
            We offer a comprehensive range of dental services using the latest clinical protocols and technology.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`${service.size} group p-8 rounded-[2.5rem] border border-outline-variant/30 hover:border-primary/30 transition-all clinical-shadow bg-white flex flex-col justify-between`}
            >
              <div>
                <div className={`w-16 h-16 ${service.color} rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform`}>
                  {service.icon}
                </div>
                <h4 className="text-2xl font-bold text-on-surface mb-4">{service.title}</h4>
                <p className="text-on-surface-variant font-medium leading-relaxed">
                  {service.description}
                </p>
              </div>
              <div className="mt-8 flex items-center gap-2 text-primary font-bold text-sm cursor-pointer group-hover:gap-4 transition-all">
                Learn More
                <Zap size={16} className="fill-current" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
