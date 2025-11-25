import { ReactNode, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

interface PageTransitionProps {
  children: ReactNode;
}

export const PageTransition = ({ children }: PageTransitionProps) => {
  const location = useLocation();
  const [displayLocation, setDisplayLocation] = useState(location);
  const [transitionStage, setTransitionStage] = useState<'enter' | 'exit'>('enter');

  useEffect(() => {
    if (location !== displayLocation) {
      setTransitionStage('exit');
    }
  }, [location, displayLocation]);

  return (
    <div
      className={`page-transition-wrapper ${transitionStage === 'enter' ? 'page-enter' : 'page-exit'}`}
      onAnimationEnd={() => {
        if (transitionStage === 'exit') {
          setDisplayLocation(location);
          setTransitionStage('enter');
        }
      }}
    >
      {/* Anime shimmer swipe overlay */}
      <div className="shimmer-overlay" />
      
      {/* Cinematic fade/zoom content */}
      <div className="page-content">
        {children}
      </div>
    </div>
  );
};
