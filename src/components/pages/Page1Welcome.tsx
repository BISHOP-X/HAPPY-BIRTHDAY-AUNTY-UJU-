import React from 'react';
import { Gift, Cake } from 'lucide-react';
import TypewriterText from '../animations/TypewriterText';
import birthdayImage from '@/assets/birthday-celebration.jpg';

const Page1Welcome = () => {
  return (
    <div className="space-y-6 sm:space-y-8 animate-fade-in px-2 sm:px-4">
      {/* Main Title */}
      <div className="space-y-3 sm:space-y-4">
        <div className="relative inline-block">
          <Gift className="w-12 h-12 sm:w-16 sm:h-16 text-gold mx-auto mb-3 sm:mb-4 pulse-glow" />
        </div>
        
        <h1 className="tribute-title break-words">
          <TypewriterText text="Happy Birthday" delay={500} speed={100} />
        </h1>
        
        <h2 className="tribute-title text-peach break-words">
          <TypewriterText text="Aunt Uju!" delay={2000} speed={100} />
        </h2>
      </div>

      {/* Birthday Image */}
      <div className="relative mx-auto max-w-sm sm:max-w-md">
        <div className="golden-border overflow-hidden">
          <img 
            src={birthdayImage} 
            alt="Beautiful birthday celebration with cake and balloons"
            className="w-full h-48 sm:h-56 md:h-64 object-cover rounded-lg pulse-glow"
          />
        </div>
        
        {/* Floating cake icon */}
        <Cake className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 w-8 h-8 sm:w-12 sm:h-12 text-gold animate-bounce" />
      </div>

      {/* Welcome Message */}
      <div className="space-y-3 sm:space-y-4 px-2">
        <p className="tribute-subtitle max-w-lg sm:max-w-xl mx-auto">
          <TypewriterText 
            text="Today we celebrate the most amazing woman God has blessed our family with..." 
            delay={3500} 
            speed={60} 
          />
        </p>
        
        <div className="flex justify-center gap-2 mt-6">
          <div className="w-3 h-3 bg-gold rounded-full animate-pulse" />
          <div className="w-3 h-3 bg-rose rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
          <div className="w-3 h-3 bg-peach rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
        </div>
      </div>
    </div>
  );
};

export default Page1Welcome;