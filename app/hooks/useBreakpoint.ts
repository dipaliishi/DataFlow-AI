import { useState, useEffect } from 'react';

export function useBreakpoint(breakpointWidth: number = 767) {
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const [isMounted, setIsMounted] = useState<boolean>(false);

  useEffect(() => {
    setIsMounted(true);
    
    // Create media query list
    const mediaQuery = window.matchMedia(`(max-width: ${breakpointWidth}px)`);
    
    // Set initial value
    setIsMobile(mediaQuery.matches);

    // Event listener for changes
    const handleChange = (e: MediaQueryListEvent) => {
      setIsMobile(e.matches);
    };

    // Use modern addEventListener
    mediaQuery.addEventListener('change', handleChange);

    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, [breakpointWidth]);

  return { isMobile, isMounted };
}
