import React, { useState, useEffect } from 'react';

interface PhotoCarouselProps {
  images: string[];
  className?: string;
  autoPlayInterval?: number;
}

const PhotoCarousel: React.FC<PhotoCarouselProps> = ({ 
  images, 
  className = '', 
  autoPlayInterval = 4000 
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    if (images.length <= 1) return;

    const interval = setInterval(() => {
      setIsTransitioning(true);
      
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
        setIsTransitioning(false);
        setImageLoaded(false); // Reset for smooth loading
      }, 300); // Half transition duration for smooth effect
    }, autoPlayInterval);

    return () => clearInterval(interval);
  }, [images.length, autoPlayInterval]);

  if (images.length === 0) return null;

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Main Image Display */}
      <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-br from-cream/30 to-gold/20 rounded-lg">
        <img
          src={images[currentIndex]}
          alt={`Aunt Uju photo ${currentIndex + 1}`}
          onLoad={() => setImageLoaded(true)}
          className={`max-w-full max-h-full object-contain rounded-lg transition-all duration-600 ease-in-out ${
            isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
          } ${imageLoaded ? 'filter-none' : 'blur-sm'}`}
          style={{
            boxShadow: '0 8px 32px rgba(255, 215, 0, 0.2)',
          }}
        />
        
        {/* Elegant frame effect */}
        <div className="absolute inset-2 border border-gold/20 rounded-lg pointer-events-none" />
        
        {/* Subtle golden glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-gold/5 via-transparent to-peach/5 rounded-lg pointer-events-none" />
      </div>

      {/* Carousel Indicators */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setIsTransitioning(true);
              setTimeout(() => {
                setCurrentIndex(index);
                setIsTransitioning(false);
              }, 300);
            }}
            className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? 'bg-gold shadow-lg scale-110'
                : 'bg-white/50 hover:bg-white/70'
            }`}
            aria-label={`View photo ${index + 1}`}
          />
        ))}
      </div>

      {/* Photo counter */}
      <div className="absolute top-4 right-4 bg-black/30 backdrop-blur-sm rounded-full px-3 py-1">
        <span className="text-white text-sm font-medium">
          {currentIndex + 1} / {images.length}
        </span>
      </div>

      {/* Navigation arrows for manual control */}
      {images.length > 1 && (
        <>
          <button
            onClick={() => {
              setIsTransitioning(true);
              setTimeout(() => {
                setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
                setIsTransitioning(false);
              }, 300);
            }}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-black/30 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/50 transition-colors"
            aria-label="Previous photo"
          >
            ←
          </button>
          
          <button
            onClick={() => {
              setIsTransitioning(true);
              setTimeout(() => {
                setCurrentIndex((prev) => (prev + 1) % images.length);
                setIsTransitioning(false);
              }, 300);
            }}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-black/30 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/50 transition-colors"
            aria-label="Next photo"
          >
            →
          </button>
        </>
      )}
    </div>
  );
};

export default PhotoCarousel;