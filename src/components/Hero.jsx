//import React from 'react';
import { motion } from 'framer-motion';
import { siteData } from '../config/siteData';

export default function Hero() {
  const hero = siteData?.hero;
  const theme = siteData?.theme;

  return (
    <section className="min-h-screen max-w-7xl mx-auto p-8 flex flex-col md:flex-row gap-8 items-center justify-center">
      
      {/* LEFT BOX: Video or Image Carousel */}
      <div className="w-full md:w-1/2 aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl">
        {hero?.mediaType === "video" ? (
          <video 
            src={hero?.mediaUrl} 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="w-full h-full object-cover"
          />
        ) : (
          <img 
            src={hero?.mediaUrl} 
            alt="Hero Visual" 
            className="w-full h-full object-cover"
          />
        )}
      </div>

      {/* RIGHT SIDE: Text Content & Morphing Box from your sketch */}
      <div className="w-full md:w-1/2 flex flex-col gap-6">
        <div>
          <h1 className={`text-4xl md:text-5xl font-extrabold ${theme?.textColor}`}>
            {hero?.title}
          </h1>
          <p className="mt-4 text-gray-600 text-lg leading-relaxed">
            {hero?.description}
          </p>
        </div>

        {/* The Animated Morph Box */}
        <motion.div 
          layout
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className={`${theme?.primaryBg} text-white p-6 rounded-xl shadow-lg font-semibold text-center cursor-pointer`}
        >
          {hero?.morphBoxText}
        </motion.div>
      </div>

    </section>
  );
}