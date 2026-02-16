
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Balloon from './components/Balloon';
import QRDialog from './components/QRDialog';
import PhotoGallery from './components/PhotoGallery';
import { BalloonData, WishResponse } from './types';
import { BALLOON_COLORS } from './constants';
import { triggerCelebration } from './components/PopConfetti';
import { generateSisterWish } from './services/geminiService';

const App: React.FC = () => {
  const [balloons, setBalloons] = useState<BalloonData[]>([]);
  const [showQR, setShowQR] = useState(false);
  const [wish, setWish] = useState<WishResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [popCount, setPopCount] = useState(0);
  const [showIntro, setShowIntro] = useState(true);
  const [introReady, setIntroReady] = useState(false);
  const introVideoRef = useRef<HTMLVideoElement | null>(null);
  
  // Resilient image loading logic
  const extensions = ['.jpg', '.jpeg', '.png', '.webp'];
  const [heroExtIndex, setHeroExtIndex] = useState(0);
  const [heroStatus, setHeroStatus] = useState<'loading' | 'loaded' | 'error'>('loading');

  useEffect(() => {
    // Initialize Balloons
    const initialBalloons: BalloonData[] = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      x: Math.random() * (window.innerWidth - 60),
      y: 0,
      color: BALLOON_COLORS[Math.floor(Math.random() * BALLOON_COLORS.length)],
      size: 40 + Math.random() * 40,
      speed: 8 + Math.random() * 10
    }));
    setBalloons(initialBalloons);
    
    // Fetch Wish
    const fetchWish = async () => {
      const result = await generateSisterWish("Didi");
      setWish(result);
      setIsLoading(false);
      triggerCelebration();
    };
    fetchWish();
  }, []);

  const handlePop = useCallback((id: number) => {
    setBalloons(prev => prev.filter(b => b.id !== id));
    setPopCount(prev => prev + 1);
    
    setTimeout(() => {
      setBalloons(prev => [
        ...prev,
        {
          id: Date.now() + Math.random(),
          x: Math.random() * (window.innerWidth - 60),
          y: 0,
          color: BALLOON_COLORS[Math.floor(Math.random() * BALLOON_COLORS.length)],
          size: 40 + Math.random() * 40,
          speed: 8 + Math.random() * 10
        }
      ]);
    }, 2000);
  }, []);

  const handleHeroError = () => {
    if (heroExtIndex < extensions.length - 1) {
      setHeroExtIndex(prev => prev + 1);
    } else {
      setHeroStatus('error');
    }
  };

  const heroUrl = `/input_file_4${extensions[heroExtIndex]}`;

  const handleStartIntro = () => {
    const video = introVideoRef.current;
    if (video) {
      video.muted = false;
      video.play();
      setIntroReady(true);
    }
  };

  return (
    <>
      <AnimatePresence>
        {showIntro && (
          <motion.div
            className="fixed inset-0 z-[100] bg-black flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <video
              className="w-full h-full object-cover"
              src="/intro.mp4"
              autoPlay
              playsInline
              onEnded={() => setShowIntro(false)}
              onPlay={() => setIntroReady(true)}
              ref={introVideoRef}
            />
            {!introReady && (
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <button
                  onClick={handleStartIntro}
                  className="bg-white text-black px-6 py-3 rounded-full font-semibold shadow-lg hover:bg-white transition"
                >
                  Tap to play with sound
                </button>
              </div>
            )}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3">
              <button
                onClick={() => setShowIntro(false)}
                className="bg-white/90 text-black px-6 py-3 rounded-full font-semibold shadow-lg hover:bg-white transition"
              >
                Skip
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative min-h-screen w-full flex flex-col items-center justify-start overflow-x-hidden pt-12 pb-32 px-4 select-none">
      
      {/* Background Decor */}
      <div className="absolute inset-0 pointer-events-none opacity-20 overflow-hidden">
        {Array.from({ length: 20 }).map((_, i) => (
          <div 
            key={i} 
            className="absolute rounded-full bg-white" 
            style={{
              width: Math.random() * 10,
              height: Math.random() * 10,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `pulse ${2 + Math.random() * 4}s infinite ease-in-out`
            }} 
          />
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center z-20 mb-8"
      >
        <h2 className="text-pink-600 font-bold uppercase tracking-widest text-sm mb-2 px-4">Celebrating 365 Days of You</h2>
        <h1 className="dancing-font text-5xl md:text-7xl text-pink-700 drop-shadow-sm px-4">Happy Birthday, Sister!</h1>
      </motion.div>

      <div className="relative z-20 flex flex-col items-center max-w-2xl w-full">
        
        {/* Central Picture Frame */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, type: "spring" }}
          className="relative group mb-10"
        >
          <div className="absolute -inset-4 bg-white/40 backdrop-blur-md rounded-[2.5rem] -rotate-3 transition-transform group-hover:rotate-0" />
          <div className="absolute -inset-4 bg-pink-200/50 rounded-[2.5rem] rotate-3 transition-transform group-hover:rotate-0" />
          
          <div className="relative overflow-hidden rounded-[2rem] border-8 border-white shadow-2xl w-72 h-72 md:w-96 md:h-96 bg-pink-100 flex items-center justify-center">
            {heroStatus === 'loading' && (
              <div className="absolute inset-0 flex items-center justify-center bg-pink-50 z-10">
                <div className="w-12 h-12 border-4 border-pink-200 border-t-pink-500 rounded-full animate-spin"></div>
              </div>
            )}
            
            {heroStatus === 'error' ? (
              <div className="flex flex-col items-center justify-center p-8 text-center text-pink-400">
                <svg className="w-24 h-24 mb-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                <p className="dancing-font text-4xl font-bold leading-tight">Birthday Queen</p>
                <p className="text-[10px] uppercase mt-4 tracking-widest opacity-60">Upload photo to see here</p>
              </div>
            ) : (
              <img 
                key={heroUrl}
                src={heroUrl} 
                alt="Birthday Girl"
                onLoad={() => setHeroStatus('loaded')}
                onError={handleHeroError}
                className={`w-full h-full object-cover transition-all duration-700 hover:scale-110 ${heroStatus === 'loaded' ? 'opacity-100' : 'opacity-0'}`}
              />
            )}
          </div>

          <div className="absolute -top-4 -right-4 bg-yellow-400 text-yellow-900 font-bold px-4 py-2 rounded-full shadow-lg text-sm flex items-center gap-2 border-2 border-white animate-bounce z-30">
            <span className="text-lg">🎈</span> {popCount} Popped!
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white/75 backdrop-blur-xl p-8 rounded-[2.5rem] shadow-2xl border border-white/50 w-full text-center relative"
        >
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-pink-500 text-white p-4 rounded-full shadow-lg border-4 border-white">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
          </div>

          {isLoading ? (
            <div className="py-8 space-y-4">
              <div className="h-4 bg-pink-100 rounded-full w-3/4 mx-auto animate-pulse" />
              <div className="h-4 bg-pink-100 rounded-full w-1/2 mx-auto animate-pulse" />
            </div>
          ) : (
            <>
              <p className="text-xl md:text-2xl text-pink-900 leading-relaxed font-semibold italic mb-6 px-4">
                "{wish?.message}"
              </p>
              <p className="dancing-font text-3xl text-pink-600 font-bold">
                — {wish?.author}
              </p>
            </>
          )}
        </motion.div>

        <PhotoGallery />
      </div>

      <AnimatePresence>
        {balloons.map(balloon => (
          <Balloon 
            key={balloon.id} 
            data={balloon} 
            onPop={handlePop} 
          />
        ))}
      </AnimatePresence>

      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 z-40 w-full max-w-xs px-4">
        <button 
          onClick={() => triggerCelebration()}
          className="bg-white text-pink-600 p-5 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all border-2 border-pink-100 group shrink-0"
        >
          <svg className="w-6 h-6 group-hover:rotate-12 transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5.8 11.3 2 22l10.7-3.8Z"/><path d="M4 3h.01"/><path d="M22 8h.01"/><path d="M15 2h.01"/><path d="M22 20h.01"/><path d="m22 2-12.4 12.4"/><path d="M18 11h.01"/></svg>
        </button>
        
        <button 
          onClick={() => setShowQR(true)}
          className="flex-1 bg-pink-600 text-white px-6 py-5 rounded-full shadow-2xl hover:bg-pink-700 active:scale-95 transition-all font-bold flex items-center justify-center gap-2 group border-4 border-pink-200"
        >
          <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16v.01"/><path d="M16 12h1"/><path d="M21 12v.01"/><path d="M12 21v-1"/></svg>
          Share QR
        </button>
      </div>

      <QRDialog isOpen={showQR} onClose={() => setShowQR(false)} />

      <footer className="mt-12 pb-32 text-pink-400 text-xs font-bold uppercase tracking-[0.3em] text-center z-20">
        Created with love for my favorite sister
      </footer>
      </div>
    </>
  );
};

export default App;
