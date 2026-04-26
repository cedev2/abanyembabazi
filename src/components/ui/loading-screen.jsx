import React from 'react';

const LoadingScreen = () => {
  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-background">
      <div className="relative flex items-center justify-center">
        {/* Outer Circular Spinner */}
        <div className="absolute h-32 w-32 sm:h-40 sm:w-40 border-4 border-muted rounded-full"></div>
        <div className="absolute h-32 w-32 sm:h-40 sm:w-40 border-4 border-t-primary border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin"></div>
        
        {/* Inner Secondary Spinner (Opposite direction) */}
        <div className="absolute h-28 w-28 sm:h-36 sm:w-36 border-2 border-primary/20 rounded-full border-b-primary animate-[spin_2s_linear_infinite_reverse]"></div>

        {/* Logo container */}
        <div className="relative h-20 w-20 sm:h-28 sm:w-28 transition-all duration-1000">
          <img 
            src="/logo.png" 
            alt="Abanyembabazi Logo" 
            className="w-full h-full object-contain"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.parentElement.innerHTML = '<div class="w-full h-full bg-primary rounded-full flex items-center justify-center text-white font-bold text-2xl">A</div>';
            }}
          />
        </div>
      </div>
      
      <div className="mt-12 text-center">
        <p className="text-xs font-bold text-primary uppercase tracking-[0.3em] animate-pulse">
          Abanyembabazi
        </p>
        <p className="mt-1 text-[10px] text-muted-foreground uppercase tracking-[0.2em] opacity-60">
          Restoring Hope
        </p>
      </div>
    </div>
  );
};

export default LoadingScreen;
