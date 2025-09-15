import React from 'react';
import { GraduationCap, BookOpen } from 'lucide-react';
import TypewriterText from '../animations/TypewriterText';
import educationImage from '@/assets/education-dreams.jpg';

const Page2Dreams = () => {
  return (
    <div className="space-y-6 sm:space-y-8 animate-fade-in px-2 sm:px-4">
      {/* Icon */}
      <div className="relative inline-block">
        <GraduationCap className="w-12 h-12 sm:w-16 sm:h-16 text-gold mx-auto pulse-glow" />
        <BookOpen className="w-6 h-6 sm:w-8 sm:h-8 text-peach absolute -bottom-2 -right-2 animate-bounce" />
      </div>

      {/* Main Message */}
      <div className="space-y-4 sm:space-y-6 px-2">
        <h2 className="tribute-message break-words">
          <TypewriterText 
            text="You believed in my dreams" 
            delay={300} 
            speed={80} 
          />
        </h2>
        
        <h3 className="tribute-message text-accent break-words">
          <TypewriterText 
            text="when I couldn't afford to chase them" 
            delay={2500} 
            speed={70} 
          />
        </h3>
      </div>

      {/* Education Image */}
      <div className="relative mx-auto max-w-sm sm:max-w-lg">
        <div className="golden-border overflow-hidden">
          <img 
            src={educationImage} 
            alt="Graduation cap and diploma representing education and dreams"
            className="w-full h-56 sm:h-64 md:h-72 object-cover rounded-lg"
          />
        </div>
        
        {/* Sparkle effects around image */}
        <div className="absolute -top-2 -left-2 w-4 h-4 bg-gold rounded-full animate-ping" />
        <div className="absolute -bottom-2 -right-2 w-3 h-3 bg-rose rounded-full animate-ping" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 -left-4 w-2 h-2 bg-peach rounded-full animate-ping" style={{ animationDelay: '0.5s' }} />
      </div>

      {/* Supporting Text */}
      <div className="px-2 sm:px-4">
        <p className="tribute-subtitle max-w-lg sm:max-w-xl lg:max-w-2xl mx-auto leading-relaxed">
          <TypewriterText 
            text="Your faith in my potential gave me wings to soar beyond what I thought possible. God used you to change my destiny." 
            delay={4000} 
            speed={50} 
          />
        </p>
      </div>
    </div>
  );
};

export default Page2Dreams;