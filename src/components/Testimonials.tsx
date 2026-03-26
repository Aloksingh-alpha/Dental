import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, Star, Video, Play, X, User } from 'lucide-react';
import { db, collection, onSnapshot, query, orderBy, where, handleFirestoreError, OperationType } from '../firebase';
import VideoRecorder from './VideoRecorder';

interface VideoTestimonial {
  id: string;
  patientName: string;
  videoData: string;
  createdAt: any;
  status: string;
}

const textTestimonials = [
  {
    name: "Rajesh Kumar",
    role: "Patient",
    text: "Dr. Pallavi is exceptional. I was terrified of root canals, but she made the entire process painless and quick. Highly recommended for anyone in Lucknow.",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=rajesh"
  },
  {
    name: "Anjali Singh",
    role: "Patient",
    text: "The clinic is very clean and modern. Dr. Pallavi explained everything clearly before starting the treatment. The staff is also very polite.",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=anjali"
  },
  {
    name: "Vikram Mehra",
    role: "Patient",
    text: "Got my dental implants done here. The results are amazing and look completely natural. Truly a world-class dental experience.",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=vikram"
  }
];

export default function Testimonials() {
  const [videoTestimonials, setVideoTestimonials] = useState<VideoTestimonial[]>([]);
  const [isRecorderOpen, setIsRecorderOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<VideoTestimonial | null>(null);

  useEffect(() => {
    // Fetch approved video testimonials
    const q = query(
      collection(db, 'videoTestimonials'),
      where('status', '==', 'approved'),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const testimonials = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as VideoTestimonial[];
      setVideoTestimonials(testimonials);
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, 'videoTestimonials');
    });

    return () => unsubscribe();
  }, []);

  return (
    <section id="testimonials" className="py-24 bg-surface-container-lowest overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold text-primary uppercase tracking-[0.2em] mb-4">Patient Stories</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-on-surface editorial-spacing mb-6">
              Trusted by <span className="text-primary">Thousands.</span>
            </h3>
            <p className="text-lg text-on-surface-variant font-medium">
              Read and watch what our patients have to say about their experience at Nirmal Dental Clinic.
            </p>
          </div>
          <button 
            onClick={() => setIsRecorderOpen(true)}
            className="bg-primary text-white px-8 py-4 rounded-2xl font-bold text-lg clinical-shadow hover:bg-primary-container transition-all flex items-center gap-3"
          >
            <Video size={24} />
            Record Your Story
          </button>
        </div>

        {/* Video Testimonials Grid */}
        {videoTestimonials.length > 0 && (
          <div className="mb-16">
            <h4 className="text-xl font-bold text-on-surface mb-8 flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                <Video size={20} />
              </div>
              Video Testimonials
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {videoTestimonials.map((video) => (
                <motion.div
                  key={video.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="group relative aspect-[9/16] bg-on-surface rounded-[2rem] overflow-hidden clinical-shadow cursor-pointer"
                  onClick={() => setSelectedVideo(video)}
                >
                  <video 
                    src={video.videoData} 
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-on-surface via-transparent to-transparent flex flex-col justify-end p-6">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white">
                        <User size={16} />
                      </div>
                      <p className="font-bold text-white text-sm">{video.patientName}</p>
                    </div>
                    <div className="flex items-center gap-2 text-white/60 text-xs font-bold uppercase tracking-widest">
                      <Play size={12} fill="currentColor" />
                      Watch Story
                    </div>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-primary shadow-2xl">
                      <Play size={32} fill="currentColor" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Text Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {textTestimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-[2.5rem] border border-outline-variant/30 clinical-shadow flex flex-col justify-between relative"
            >
              <div className="absolute top-8 right-8 text-primary/10">
                <Quote size={48} />
              </div>
              
              <div>
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-tertiary text-tertiary" />
                  ))}
                </div>
                <p className="text-lg text-on-surface-variant font-medium italic leading-relaxed mb-8">
                  "{testimonial.text}"
                </p>
              </div>

              <div className="flex items-center gap-4">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name} 
                  className="w-12 h-12 rounded-full object-cover border-2 border-primary/20"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <p className="font-bold text-on-surface">{testimonial.name}</p>
                  <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Video Recorder Modal */}
      <AnimatePresence>
        {isRecorderOpen && (
          <VideoRecorder onClose={() => setIsRecorderOpen(false)} />
        )}
      </AnimatePresence>

      {/* Video Player Modal */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center p-6 bg-on-surface/90 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="relative w-full max-w-lg aspect-[9/16] bg-black rounded-[3rem] overflow-hidden shadow-2xl"
            >
              <button 
                onClick={() => setSelectedVideo(null)}
                className="absolute top-6 right-6 z-20 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
              >
                <X size={24} />
              </button>
              <video 
                src={selectedVideo.videoData} 
                controls 
                autoPlay 
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-10 left-10 right-10">
                <p className="text-2xl font-extrabold text-white mb-1">{selectedVideo.patientName}</p>
                <p className="text-white/60 font-medium">Patient Testimonial</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
