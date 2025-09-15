import React from 'react';
import { Heart, Sparkles } from 'lucide-react';
import TypewriterText from '../animations/TypewriterText';
import ConfettiEffect from '../animations/ConfettiEffect';
import PhotoCarousel from '../animations/PhotoCarousel';

const Page7Final = () => {
  // Array of Aunt Uju's photos
  const auntUjuPhotos = [
    '/aunt 1.jpg',
    '/aunt 2.jpg',
    '/aunt 3.jpg'
  ];

  return (
    <div className="space-y-6 sm:space-y-8 animate-fade-in relative px-2 sm:px-4">
      {/* Confetti Effect */}
      <ConfettiEffect />
      
      {/* Icon */}
      <div className="relative inline-block">
        <Heart className="w-16 h-16 sm:w-20 sm:h-20 text-rose mx-auto pulse-glow fill-current" />
        <Sparkles className="w-6 h-6 sm:w-8 sm:h-8 text-gold absolute -top-2 -right-2 animate-spin" />
      </div>

      {/* Final Message */}
      <div className="space-y-4 sm:space-y-6 px-2">
        <h1 className="tribute-title text-gold break-words">
          <TypewriterText 
            text="Happy Birthday" 
            delay={300} 
            speed={100} 
          />
        </h1>
        
        <h2 className="tribute-message text-accent break-words">
          <TypewriterText 
            text="to the woman who" 
            delay={2500} 
            speed={80} 
          />
        </h2>
        
        <h2 className="tribute-message text-peach text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold break-words">
          <TypewriterText 
            text="changed my life!" 
            delay={4200} 
            speed={75} 
          />
        </h2>
      </div>

      {/* Aunt Uju Photo Carousel */}
      <div className="relative mx-auto max-w-xs sm:max-w-sm md:max-w-md mt-8 sm:mt-12">
        <div className="golden-border overflow-hidden">
          <PhotoCarousel 
            images={auntUjuPhotos}
            className="h-80 sm:h-96 md:h-[28rem]"
            autoPlayInterval={5000}
          />
        </div>
        
        {/* Decorative elements around carousel */}
        <div className="absolute -top-4 -left-4 w-6 h-6 sm:w-8 sm:h-8 text-gold">
          <Sparkles className="w-full h-full animate-pulse" />
        </div>
        <div className="absolute -top-4 -right-4 w-5 h-5 sm:w-6 sm:h-6 text-peach">
          <Heart className="w-full h-full fill-current animate-pulse" style={{ animationDelay: '0.5s' }} />
        </div>
        <div className="absolute -bottom-4 -left-4 w-5 h-5 sm:w-6 sm:h-6 text-rose">
          <Heart className="w-full h-full fill-current animate-pulse" style={{ animationDelay: '1s' }} />
        </div>
        <div className="absolute -bottom-4 -right-4 w-6 h-6 sm:w-8 sm:h-8 text-gold">
          <Sparkles className="w-full h-full animate-pulse" style={{ animationDelay: '1.5s' }} />
        </div>
        
        {/* Light rays effect */}
        <div className="absolute inset-0 bg-gradient-conic from-gold/20 via-transparent to-peach/20 animate-spin rounded-lg pointer-events-none opacity-30" style={{ animationDuration: '12s' }} />
      </div>

      {/* Final Thank You */}
      <div className="space-y-3 sm:space-y-4 pt-6 sm:pt-8 px-2 sm:px-4">
        <p className="tribute-subtitle text-center max-w-lg sm:max-w-xl lg:max-w-2xl mx-auto">
          <TypewriterText 
            text="Thank you for being my guardian angel, my inspiration, and my greatest blessing. May God continue to bless you with long life, good health, and endless joy. Happy Birthday, Aunt Uju! ✨" 
            delay={6000} 
            speed={40} 
          />
        </p>
        
        {/* Floating hearts around final message */}
        <div className="flex justify-center gap-3 sm:gap-4 mt-6 sm:mt-8">
          <Heart className="w-5 h-5 sm:w-6 sm:h-6 text-rose fill-current animate-bounce" />
          <Heart className="w-6 h-6 sm:w-8 sm:h-8 text-gold fill-current animate-bounce" style={{ animationDelay: '0.5s' }} />
          <Heart className="w-5 h-5 sm:w-6 sm:h-6 text-peach fill-current animate-bounce" style={{ animationDelay: '1s' }} />
        </div>
      </div>
    </div>
  );
};

export default Page7Final;