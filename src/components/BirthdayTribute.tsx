import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronRight, Heart } from 'lucide-react';
import Page1Welcome from './pages/Page1Welcome';
import Page2Dreams from './pages/Page2Dreams';
import Page3Sacrifice from './pages/Page3Sacrifice';
import Page4Investment from './pages/Page4Investment';
import Page5Home from './pages/Page5Home';
import Page6Angel from './pages/Page6Angel';
import Page7Final from './pages/Page7Final';
import FloatingElements from './animations/FloatingElements';

const BirthdayTribute = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [displayPage, setDisplayPage] = useState(1);

  const buttonTexts = [
    "Continue",
    "More", 
    "Keep Reading",
    "Almost There",
    "The Best Part",
    "Celebrate Her"
  ];

  const handleNextPage = () => {
    if (currentPage < 7 && !isTransitioning) {
      setIsTransitioning(true);
      
      // Start fade out
      setTimeout(() => {
        setDisplayPage(currentPage + 1);
        setCurrentPage(currentPage + 1);
      }, 400);
      
      // Complete fade in
      setTimeout(() => {
        setIsTransitioning(false);
      }, 800);
    }
  };

  const renderCurrentPage = () => {
    switch (displayPage) {
      case 1:
        return <Page1Welcome />;
      case 2:
        return <Page2Dreams />;
      case 3:
        return <Page3Sacrifice />;
      case 4:
        return <Page4Investment />;
      case 5:
        return <Page5Home />;
      case 6:
        return <Page6Angel />;
      case 7:
        return <Page7Final />;
      default:
        return <Page1Welcome />;
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background Floating Elements */}
      <FloatingElements />
      
      {/* Main Content */}
      <div className={`min-h-screen flex flex-col transition-all duration-700 ease-in-out ${
        isTransitioning ? 'opacity-0 transform translate-y-4' : 'opacity-100 transform translate-y-0'
      }`}>
        
        {/* Page Content */}
        <div className="flex-1 flex items-center justify-center px-4 sm:px-6 md:px-8 py-6 sm:py-8">
          <div className="w-full max-w-4xl mx-auto text-center overflow-hidden">
            {renderCurrentPage()}
          </div>
        </div>

        {/* Navigation */}
        {currentPage < 7 && (
          <div className="flex justify-center pb-6 sm:pb-8 px-4">
            <Button
              onClick={handleNextPage}
              disabled={isTransitioning}
              className="btn-birthday group relative overflow-hidden"
              size="lg"
            >
              <span className="relative z-10 flex items-center gap-2 text-base sm:text-lg">
                {buttonTexts[currentPage - 1]}
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
              
              {/* Button glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-gold-light to-peach opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
            </Button>
          </div>
        )}

        {/* Page Indicator */}
        <div className="flex justify-center gap-1.5 sm:gap-2 pb-4 sm:pb-6">
          {Array.from({ length: 7 }, (_, i) => (
            <div
              key={i}
              className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full transition-all duration-300 ${
                i + 1 <= currentPage
                  ? 'bg-gold shadow-lg'
                  : 'bg-muted-foreground/30'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default BirthdayTribute;