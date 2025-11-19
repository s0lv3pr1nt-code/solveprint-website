
import { useNavigate, useLocation, type NavigateFunction } from "react-router-dom";
import { useRoutes } from "react-router-dom";
import { useEffect, useRef, useCallback } from "react";
import routes from "./config";

let navigateResolver: (navigate: ReturnType<typeof useNavigate>) => void;

declare global {
  interface Window {
    REACT_APP_NAVIGATE: ReturnType<typeof useNavigate>;
  }
}

export const navigatePromise = new Promise<NavigateFunction>((resolve) => {
  navigateResolver = resolve;
});

export function AppRoutes() {
  const element = useRoutes(routes);
  const navigate = useNavigate();
  const location = useLocation();
  const isInitialMount = useRef(true);
  const scrollTimeoutRef = useRef<NodeJS.Timeout>();
  const isScrolling = useRef(false);

  // Ultra-safe scroll to top function with multiple fallbacks
  const scrollToTop = useCallback(() => {
    // Prevent concurrent scroll operations
    if (isScrolling.current) {
      return;
    }
    
    isScrolling.current = true;

    // Clear any existing timeout
    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }

    // Use multiple fallback methods with error isolation
    scrollTimeoutRef.current = setTimeout(() => {
      try {
        // Method 1: Check if window and document exist
        if (typeof window !== 'undefined' && typeof document !== 'undefined') {
          // Method 2: Modern smooth scroll with safety checks
          if (window.scrollTo && typeof window.scrollTo === 'function') {
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
          } else if (document.documentElement && document.body) {
            // Method 3: Direct DOM manipulation with existence checks
            if (document.documentElement.scrollTop !== undefined) {
              document.documentElement.scrollTop = 0;
            }
            if (document.body.scrollTop !== undefined) {
              document.body.scrollTop = 0;
            }
          } else {
            // Method 4: Legacy fallback
            try {
              window.scrollTo(0, 0);
            } catch (legacyError) {
              console.warn('Legacy scroll failed (non-critical):', legacyError);
            }
          }
        }
      } catch (error) {
        console.warn('Scroll error (non-critical):', error);
      } finally {
        isScrolling.current = false;
      }
    }, 16); // Use 16ms for 60fps timing
  }, []);

  // Setup navigation with enhanced safety
  useEffect(() => {
    try {
      if (navigate && typeof navigate === 'function') {
        window.REACT_APP_NAVIGATE = navigate;
        if (navigateResolver && typeof navigateResolver === 'function') {
          navigateResolver(navigate);
        }
      }
    } catch (error) {
      console.warn('Navigation setup error (non-critical):', error);
    }
  }, [navigate]);

  // Handle route changes with maximum safety
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    
    // Use double requestAnimationFrame for maximum DOM safety
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        scrollToTop();
      });
    });
  }, [location.pathname, scrollToTop]);

  // Enhanced cleanup on unmount
  useEffect(() => {
    return () => {
      try {
        if (scrollTimeoutRef.current) {
          clearTimeout(scrollTimeoutRef.current);
        }
        isScrolling.current = false;
      } catch (error) {
        console.warn('Cleanup error (non-critical):', error);
      }
    };
  }, []);
  
  return element;
}
