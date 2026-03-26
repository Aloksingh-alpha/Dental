import React, { useState, useRef, useEffect } from 'react';
import { Camera, StopCircle, Play, Send, CheckCircle, X, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { db, collection, addDoc, Timestamp, handleFirestoreError, OperationType } from '../firebase';

export default function VideoRecorder({ onClose }: { onClose: () => void }) {
  const [isRecording, setIsRecording] = useState(false);
  const [videoBlob, setVideoBlob] = useState<Blob | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [patientName, setPatientName] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [recordingTime, setRecordingTime] = useState(0);

  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    startCamera();
    return () => {
      stopCamera();
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      setError("Camera access denied. Please check your permissions.");
      console.error(err);
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
    }
  };

  const startRecording = () => {
    if (!stream) return;
    chunksRef.current = [];
    const mediaRecorder = new MediaRecorder(stream);
    mediaRecorderRef.current = mediaRecorder;

    mediaRecorder.ondataavailable = (e) => {
      if (e.data.size > 0) {
        chunksRef.current.push(e.data);
      }
    };

    mediaRecorder.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: 'video/webm' });
      setVideoBlob(blob);
      setVideoUrl(URL.createObjectURL(blob));
    };

    mediaRecorder.start();
    setIsRecording(true);
    setRecordingTime(0);
    timerRef.current = setInterval(() => {
      setRecordingTime(prev => {
        if (prev >= 15) { // 15 seconds limit
          stopRecording();
          return prev;
        }
        return prev + 1;
      });
    }, 1000);
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (timerRef.current) clearInterval(timerRef.current);
    }
  };

  const handleUpload = async () => {
    if (!videoBlob || !patientName.trim()) return;
    setIsUploading(true);
    setError(null);

    try {
      // Convert blob to base64
      const reader = new FileReader();
      reader.readAsDataURL(videoBlob);
      reader.onloadend = async () => {
        const base64data = reader.result as string;
        
        // Check size (Firestore 1MB limit)
        if (base64data.length > 1048576) {
          setError("Video is too large. Please record a shorter clip (max 10-15 seconds).");
          setIsUploading(false);
          return;
        }

        try {
          await addDoc(collection(db, 'videoTestimonials'), {
            patientName: patientName.trim(),
            videoData: base64data,
            createdAt: Timestamp.now(),
            status: 'pending' // Default to pending for approval
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, 'videoTestimonials');
        }

        setIsSuccess(true);
        setIsUploading(false);
        setTimeout(onClose, 3000);
      };
    } catch (err) {
      setError("Failed to upload. Please try again.");
      setIsUploading(false);
      console.error(err);
    }
  };

  const reset = () => {
    setVideoBlob(null);
    setVideoUrl(null);
    setRecordingTime(0);
    startCamera();
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-on-surface/80 backdrop-blur-sm"
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="bg-white w-full max-w-2xl rounded-[3rem] overflow-hidden clinical-shadow relative"
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-20 w-10 h-10 bg-white/20 hover:bg-white/40 rounded-full flex items-center justify-center text-on-surface transition-colors"
        >
          <X size={24} />
        </button>

        <div className="p-8">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-extrabold text-on-surface editorial-spacing">Share Your Smile</h3>
            <p className="text-on-surface-variant font-medium">Record a short video testimonial (max 15s)</p>
          </div>

          {isSuccess ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6">
                <CheckCircle size={40} />
              </div>
              <h4 className="text-2xl font-bold text-on-surface mb-2">Thank You!</h4>
              <p className="text-on-surface-variant font-medium">Your testimonial has been sent for approval.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              <div className="relative aspect-video bg-on-surface rounded-[2rem] overflow-hidden border-4 border-surface-container-high shadow-inner">
                {!videoUrl ? (
                  <>
                    <video 
                      ref={videoRef} 
                      autoPlay 
                      muted 
                      playsInline 
                      className="w-full h-full object-cover"
                    />
                    {isRecording && (
                      <div className="absolute top-4 left-4 flex items-center gap-2 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold animate-pulse">
                        <div className="w-2 h-2 bg-white rounded-full" />
                        REC {recordingTime}s / 15s
                      </div>
                    )}
                  </>
                ) : (
                  <video 
                    src={videoUrl} 
                    controls 
                    className="w-full h-full object-cover"
                  />
                )}
                
                {error && (
                  <div className="absolute inset-0 bg-red-500/10 backdrop-blur-sm flex items-center justify-center p-6 text-center">
                    <p className="bg-white text-red-500 px-4 py-2 rounded-xl font-bold text-sm shadow-xl">{error}</p>
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-4">
                {!videoUrl ? (
                  <div className="flex justify-center">
                    {!isRecording ? (
                      <button 
                        onClick={startRecording}
                        className="w-20 h-20 bg-red-500 text-white rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform"
                      >
                        <Camera size={32} />
                      </button>
                    ) : (
                      <button 
                        onClick={stopRecording}
                        className="w-20 h-20 bg-on-surface text-white rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform"
                      >
                        <StopCircle size={32} />
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest px-2">Your Name</label>
                      <input 
                        type="text" 
                        placeholder="Enter your name"
                        className="w-full bg-surface-container-low border border-outline-variant/30 rounded-2xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                        value={patientName}
                        onChange={(e) => setPatientName(e.target.value)}
                      />
                    </div>
                    
                    <div className="flex gap-4">
                      <button 
                        onClick={reset}
                        className="flex-1 bg-surface-container-high text-on-surface py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-surface-container-highest transition-colors"
                      >
                        <RefreshCw size={20} />
                        Re-record
                      </button>
                      <button 
                        onClick={handleUpload}
                        disabled={isUploading || !patientName.trim()}
                        className="flex-[2] bg-primary text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-primary-container transition-all disabled:opacity-50"
                      >
                        {isUploading ? 'Uploading...' : 'Submit Testimonial'}
                        <Send size={20} />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
