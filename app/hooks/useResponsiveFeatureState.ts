import { useState, useCallback } from 'react';

export function useResponsiveFeatureState(initialIndex: number = 0) {
  const [activeIndex, setActiveIndex] = useState<number>(initialIndex);

  // Expose a stable setter function for context locking
  const setFeatureActive = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  return {
    activeIndex,
    setFeatureActive,
  };
}
