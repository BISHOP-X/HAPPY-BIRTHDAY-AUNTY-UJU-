import React from 'react';
import { HeartHandshake, TrendingUp } from 'lucide-react';
import TypewriterText from '../animations/TypewriterText';
import investmentImage from '@/assets/investment-future.jpg';

const Page4Investment = () => {
  return (
    <div className="space-y-6 sm:space-y-8 animate-fade-in px-2 sm:px-4">
      {/* Icon */}
      <div className="relative inline-block">
        <HeartHandshake className="w-12 h-12 sm:w-16 sm:h-16 text-gold mx-auto pulse-glow" />
        <TrendingUp className="w-6 h-6 sm:w-8 sm:h-8 text-peach absolute -bottom-2 -right-2 animate-bounce" />
      </div>

      {/* Main Message */}
      <div className="space-y-4 sm:space-y-6 px-2">
        <h2 className="tribute-message break-words">
          <TypewriterText 
            text="You didn't just help me financially" 
            delay={300} 
            speed={70} 
          />
        </h2>
        
        <div className="text-center">
          <span className="text-2xl sm:text-3xl md:text-4xl">-</span>
        </div>
        
        <h3 className="tribute-message text-accent break-words">
          <TypewriterText 
            text="you invested in my future" 
            delay={3500} 
            speed={80} 
          />
        </h3>
      </div>

      {/* Investment Image */}
      <div className="relative mx-auto max-w-sm sm:max-w-lg">
        <div className="golden-border overflow-hidden">
          <img 
            src={investmentImage} 
            alt="Golden heart with investment and growth symbols"
            className="w-full h-56 sm:h-64 md:h-72 object-cover rounded-lg"
          />
        </div>
        
        {/* Growth indicators */}
        <div className="absolute -top-2 sm:-top-3 left-1/2 transform -translate-x-1/2">
          <TrendingUp className="w-6 h-6 sm:w-8 sm:h-8 text-gold animate-pulse" />
        </div>
        
        {/* Glowing dots */}
        <div className="absolute top-1/4 -left-2 sm:-left-3 w-3 h-3 sm:w-4 sm:h-4 bg-peach rounded-full animate-ping" />
        <div className="absolute bottom-1/4 -right-2 sm:-right-3 w-2.5 h-2.5 sm:w-3 sm:h-3 bg-rose rounded-full animate-ping" style={{ animationDelay: '1s' }} />
      </div>

      {/* Supporting Text */}
      <div className="px-2 sm:px-4">
        <p className="tribute-subtitle max-w-lg sm:max-w-xl lg:max-w-2xl mx-auto leading-relaxed">
          <TypewriterText 
            text="Your investment in me was never about money - it was about believing in potential, nurturing dreams, and creating possibilities. God worked through your kindness." 
            delay={5500} 
            speed={45} 
          />
        </p>
      </div>
    </div>
  );
};

export default Page4Investment;