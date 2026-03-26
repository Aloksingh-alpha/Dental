import { motion } from 'motion/react';
import { Camera, ArrowUpRight } from 'lucide-react';

const galleryItems = [
  {
    title: "Smile Makeover",
    category: "Cosmetic",
    image: "https://picsum.photos/seed/smile-makeover/800/800",
    size: "md:col-span-2 md:row-span-2"
  },
  {
    title: "Dental Implants",
    category: "Restorative",
    image: "https://picsum.photos/seed/dental-implants/800/600",
    size: "md:col-span-1 md:row-span-1"
  },
  {
    title: "Laser Surgery",
    category: "Clinical",
    image: "https://picsum.photos/seed/laser-surgery/800/600",
    size: "md:col-span-1 md:row-span-1"
  },
  {
    title: "Orthodontics",
    category: "Aligners",
    image: "https://picsum.photos/seed/ortho-aligners/800/600",
    size: "md:col-span-1 md:row-span-1"
  },
  {
    title: "Pediatric Care",
    category: "Children",
    image: "https://picsum.photos/seed/pediatric-dental/800/600",
    size: "md:col-span-1 md:row-span-1"
  }
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold text-primary uppercase tracking-[0.2em] mb-4">Clinical Gallery</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-on-surface editorial-spacing">
              Transforming Lives <br />
              <span className="text-primary-container">One Smile at a Time.</span>
            </h3>
          </div>
          <p className="text-on-surface-variant font-medium max-w-sm">
            A glimpse into our clinical results and the state-of-the-art environment at Nirmal Dental Clinic.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[250px]">
          {galleryItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`${item.size} group relative rounded-[2.5rem] overflow-hidden clinical-shadow cursor-pointer`}
            >
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                <span className="text-xs font-bold text-white/70 uppercase tracking-widest mb-2">{item.category}</span>
                <div className="flex items-center justify-between">
                  <h4 className="text-2xl font-bold text-white">{item.title}</h4>
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-primary">
                    <ArrowUpRight size={20} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 flex items-center justify-center">
          <button className="inline-flex items-center gap-2 bg-white text-on-surface px-8 py-4 rounded-2xl font-bold text-lg border border-outline-variant hover:bg-surface-container transition-all">
            <Camera size={20} />
            View Full Gallery
          </button>
        </div>
      </div>
    </section>
  );
}
