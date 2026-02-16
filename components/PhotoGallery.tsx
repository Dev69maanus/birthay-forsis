
import React, { useState } from 'react';
import { motion } from 'framer-motion';

const PHOTO_CONFIGS = [
  { base: 'input_file_0', caption: 'Your Radiant Smile' },
  { base: 'input_file_1', caption: 'Early Memories' },
  { base: 'input_file_2', caption: 'Lazy Mornings' },
  { base: 'input_file_3', caption: 'Holi Colors of Joy' },
  { base: 'input_file_4', caption: 'Festival Radiance' },
];

const EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp'];

const GalleryItem: React.FC<{ config: typeof PHOTO_CONFIGS[0], index: number }> = ({ config, index }) => {
  const [extIndex, setExtIndex] = useState(0);
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading');

  const handleError = () => {
    if (extIndex < EXTENSIONS.length - 1) {
      setExtIndex(prev => prev + 1);
    } else {
      setStatus('error');
    }
  };

  const currentUrl = `/${config.base}${EXTENSIONS[extIndex]}`;

  return (
    <motion.div
      whileHover={{ y: -15, rotate: index % 2 === 0 ? 3 : -3, scale: 1.05 }}
      className="flex-shrink-0 bg-white p-4 pb-10 shadow-2xl rounded-sm transform transition-all border border-pink-50"
      style={{ 
        width: '280px',
        rotate: index % 2 === 0 ? '-2deg' : '2deg'
      }}
    >
      <div className="relative w-full aspect-[4/5] overflow-hidden bg-pink-50 mb-5 rounded-sm flex items-center justify-center">
        {status === 'loading' && (
          <div className="absolute inset-0 flex items-center justify-center z-10">
            <div className="w-10 h-10 border-4 border-pink-200 border-t-pink-500 rounded-full animate-spin"></div>
          </div>
        )}
        
        {status === 'error' ? (
          <div className="flex flex-col items-center justify-center text-pink-300 p-4 text-center">
            <svg className="w-16 h-16 opacity-30 mb-2" fill="currentColor" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
            <p className="text-[10px] uppercase font-bold tracking-widest opacity-40">Photo {index + 1}</p>
          </div>
        ) : (
          <img 
            key={currentUrl}
            src={currentUrl} 
            alt={config.caption} 
            onLoad={() => setStatus('loaded')}
            onError={handleError}
            className={`w-full h-full object-cover transition-opacity duration-1000 ${status === 'loaded' ? 'opacity-100' : 'opacity-0'}`}
          />
        )}
      </div>
      <p className="dancing-font text-center text-pink-600 text-3xl leading-tight px-2">
        {config.caption}
      </p>
    </motion.div>
  );
};

const PhotoGallery: React.FC = () => {
  return (
    <div className="w-full mt-16 mb-8">
      <div className="flex items-center gap-2 mb-6 px-4">
        <div className="h-px flex-1 bg-pink-200"></div>
        <h3 className="dancing-font text-4xl text-pink-700 px-6 whitespace-nowrap">Captured Memories</h3>
        <div className="h-px flex-1 bg-pink-200"></div>
      </div>
      
      <div className="flex overflow-x-auto pb-12 pt-4 gap-8 px-6 no-scrollbar scroll-smooth">
        {PHOTO_CONFIGS.map((config, index) => (
          <GalleryItem key={index} config={config} index={index} />
        ))}
      </div>
      
      <div className="flex justify-center mt-4">
        <div className="flex items-center gap-3 text-pink-400 text-sm font-bold uppercase tracking-[0.25em] animate-pulse">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
          Swipe for more magic
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
        </div>
      </div>
    </div>
  );
};

export default PhotoGallery;
