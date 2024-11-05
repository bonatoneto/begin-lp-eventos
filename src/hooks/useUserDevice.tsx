import { useEffect, useState, useRef, useCallback } from 'react';

const MOBILE_BREAKPOINT = 768;
const WEB_BREAKPOINT = 1600;
const DEFAULT_WINDOW_WIDTH = 0;

export const useUserDevice = () => {
  const isMounted = useRef(false);
  const [windowWidth, setWindowWidth] = useState(DEFAULT_WINDOW_WIDTH);

  const handleWindowResize = useCallback(() => {
    if (isMounted.current) {
      setWindowWidth(window.innerWidth);
    }
  }, []);

  useEffect(() => {
    isMounted.current = true;
    setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleWindowResize);

    return () => {
      isMounted.current = false;
      window.removeEventListener('resize', handleWindowResize);
    };
  }, [handleWindowResize]);

  return {
    isMobile: windowWidth <= MOBILE_BREAKPOINT || windowWidth <= WEB_BREAKPOINT,
    isDesktop: windowWidth >= WEB_BREAKPOINT,
    width: windowWidth,
  };
};
