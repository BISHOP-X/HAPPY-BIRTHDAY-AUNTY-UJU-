import React from 'react';
import { Book, Heart } from 'lucide-react';
import TypewriterText from '../animations/TypewriterText';
import booksImage from '@/assets/books-sacrifice.jpg';

const Page3Sacrifice = () => {
  return (
    <div className="space-y-6 sm:space-y-8 animate-fade-in px-2 sm:px-4">
      {/* Icon */}
      <div className="relative inline-block">
        <Book className="w-12 h-12 sm:w-16 sm:h-16 text-gold mx-auto pulse-glow" />
        <Heart className="w-5 h-5 sm:w-6 sm:h-6 text-rose absolute -top-1 -right-1 fill-current animate-pulse" />
      </div>

      {/* Main Message */}
      <div className="space-y-4 sm:space-y-6 px-2">
        <h2 className="tribute-message break-words">
          <TypewriterText 
            text="Every sacrifice you made" 
            delay={300} 
            speed={80} 
          />
        </h2>
        
        <h3 className="tribute-message text-accent break-words">
          <TypewriterText 
            text="for my education" 
            delay={2200} 
            speed={90} 
          />
        </h3>
        
        <h3 className="tribute-message text-peach break-words">
          <TypewriterText 
            text="shaped who I am today" 
            delay={3500} 
            speed={70} 
          />
        </h3>
      </div>

      {/* Books Image */}
      <div className="relative mx-auto max-w-sm sm:max-w-lg">
        <div className="golden-border overflow-hidden">
          <img 
            src={booksImage} 
            alt="Stack of golden books representing educational sacrifices"
            className="w-full h-56 sm:h-64 md:h-72 object-cover rounded-lg"
          />
        </div>
        
        {/* Floating elements */}
        <div className="absolute top-4 right-4 w-8 h-8 bg-gradient-to-br from-gold to-peach rounded-full opacity-60 animate-bounce" />
        <div className="absolute bottom-6 left-6 w-6 h-6 bg-gradient-to-br from-rose to-rose-light rounded-full opacity-70 animate-bounce" style={{ animationDelay: '0.7s' }} />
      </div>

      {/* Supporting Text */}
      <div className="px-2 sm:px-4">
        <p className="tribute-subtitle max-w-lg sm:max-w-xl lg:max-w-2xl mx-auto leading-relaxed">
          <TypewriterText 
            text="Your selfless love paved the path to my success. Every book, every lesson, every opportunity - all gifts from your generous heart. May God bless you abundantly." 
            delay={5000} 
            speed={45} 
          />
        </p>
      </div>
    </div>
  );
};

export default Page3Sacrifice;