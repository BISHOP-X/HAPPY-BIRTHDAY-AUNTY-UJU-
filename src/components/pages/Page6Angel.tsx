import React from 'react';
import { Crown, Sparkles } from 'lucide-react';
import TypewriterText from '../animations/TypewriterText';
import angelImage from '@/assets/guardian-angel.jpg';

const Page6Angel = () => {
  return (
    <div className="space-y-6 sm:space-y-8 animate-fade-in px-2 sm:px-4">
      {/* Icon */}
      <div className="relative inline-block">
        <Crown className="w-12 h-12 sm:w-16 sm:h-16 text-gold mx-auto pulse-glow" />
        <Sparkles className="w-6 h-6 sm:w-8 sm:h-8 text-peach absolute -top-2 -right-2 animate-spin" style={{ animationDuration: '3s' }} />
      </div>

      {/* Main Message */}
      <div className="space-y-4 sm:space-y-6 px-2">
        <h2 className="tribute-message break-words">
          <TypewriterText 
            text="You're not just my aunt," 
            delay={300} 
            speed={80} 
          />
        </h2>
        
        <h3 className="tribute-message text-gold text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold break-words">
          <TypewriterText 
            text="you're my" 
            delay={2500} 
            speed={90} 
          />
        </h3>
        
        <h3 className="tribute-message text-peach text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl break-words">
          <TypewriterText 
            text="guardian angel" 
            delay={3800} 
            speed={70} 
          />
        </h3>
      </div>

      {/* Angel Image */}
      <div className="relative mx-auto max-w-sm sm:max-w-lg">
        <div className="golden-border overflow-hidden">
          <img 
            src={angelImage} 
            alt="Beautiful golden angel wings with divine light"
            className="w-full h-56 sm:h-64 md:h-72 object-cover rounded-lg"
          />
        </div>
        
        {/* Divine light rays */}
        <div className="absolute inset-0 bg-gradient-conic from-gold/30 via-transparent to-gold/30 animate-spin rounded-lg pointer-events-none" style={{ animationDuration: '8s' }} />
        
        {/* Floating sparkles */}
        <Sparkles className="absolute -top-4 sm:-top-6 left-1/4 w-6 h-6 sm:w-8 sm:h-8 text-gold animate-pulse" />
        <Sparkles className="absolute -bottom-4 sm:-bottom-6 right-1/4 w-5 h-5 sm:w-6 sm:h-6 text-peach animate-pulse" style={{ animationDelay: '1s' }} />
        <Sparkles className="absolute top-1/2 -right-4 sm:-right-6 w-4 h-4 sm:w-5 sm:h-5 text-rose animate-pulse" style={{ animationDelay: '0.5s' }} />
      </div>

      {/* Supporting Text */}
      <div className="px-2 sm:px-4">
        <p className="tribute-subtitle max-w-lg sm:max-w-xl lg:max-w-2xl mx-auto leading-relaxed">
          <TypewriterText 
            text="Watching over me, guiding my steps, and blessing my journey with your unconditional love. You are heaven-sent, a true gift from God." 
            delay={5500} 
            speed={45} 
          />
        </p>
      </div>
    </div>
  );
};

export default Page6Angel;