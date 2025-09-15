import React from 'react';
import { Home, Heart } from 'lucide-react';
import TypewriterText from '../animations/TypewriterText';
import homeImage from '@/assets/open-heart-home.jpg';

const Page5Home = () => {
  return (
    <div className="space-y-6 sm:space-y-8 animate-fade-in px-2 sm:px-4">
      {/* Icon */}
      <div className="relative inline-block">
        <Home className="w-12 h-12 sm:w-16 sm:h-16 text-gold mx-auto pulse-glow" />
        <Heart className="w-6 h-6 sm:w-8 sm:h-8 text-rose absolute -top-2 -right-2 fill-current animate-pulse" />
      </div>

      {/* Main Message */}
      <div className="space-y-4 sm:space-y-6 px-2">
        <h2 className="tribute-message break-words">
          <TypewriterText 
            text="Even from across the miles," 
            delay={300} 
            speed={80} 
          />
        </h2>
        
        <h3 className="tribute-message text-accent break-words">
          <TypewriterText 
            text="your love reached me" 
            delay={2800} 
            speed={75} 
          />
        </h3>
        
        <h3 className="tribute-message text-peach break-words">
          <TypewriterText 
            text="and became my refuge" 
            delay={4500} 
            speed={90} 
          />
        </h3>
      </div>

      {/* Home Image */}
      <div className="relative mx-auto max-w-sm sm:max-w-lg">
        <div className="golden-border overflow-hidden">
          <img 
            src={homeImage} 
            alt="Warm cozy home with open door and golden light"
            className="w-full h-56 sm:h-64 md:h-72 object-cover rounded-lg"
          />
        </div>
        
        {/* Warm glow effect */}
        <div className="absolute inset-0 bg-gradient-radial from-gold/20 to-transparent rounded-lg pointer-events-none" />
        
        {/* Floating hearts */}
        <Heart className="absolute -top-3 sm:-top-4 left-1/4 w-5 h-5 sm:w-6 sm:h-6 text-rose fill-current animate-float" />
        <Heart className="absolute -bottom-3 sm:-bottom-4 right-1/4 w-4 h-4 sm:w-5 sm:h-5 text-peach fill-current animate-float" style={{ animationDelay: '1s' }} />
      </div>

      {/* Supporting Text */}
      <div className="px-2 sm:px-4">
        <p className="tribute-subtitle max-w-lg sm:max-w-xl lg:max-w-2xl mx-auto leading-relaxed">
          <TypewriterText 
            text="Distance never diminished your care. Through every call, every message, every prayer - you made me feel at home in your heart. God blessed me with you." 
            delay={6000} 
            speed={45} 
          />
        </p>
      </div>
    </div>
  );
};

export default Page5Home;