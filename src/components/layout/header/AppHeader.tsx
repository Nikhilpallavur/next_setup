'use client';

import { useState, useEffect } from 'react';
import clsx from 'clsx';
import { Button, Text } from '@/components/ui';
import { PADDING } from '@/styles/common';

export function Header() {
  const [isVisible, setIsVisible] = useState(true);
  const [isAtTop, setIsAtTop] = useState(true);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let rafId: number;

    const handleScroll = () => {
      rafId = window.requestAnimationFrame(() => {
        const currentScrollY = window.scrollY;
        
        // Check if at top of page
        setIsAtTop(currentScrollY < 10);
        
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
          // Scrolling down past threshold - hide
          setIsVisible(false);
        } else if (currentScrollY < lastScrollY) {
          // Scrolling up - show
          setIsVisible(true);
        }
        
        lastScrollY = currentScrollY;
      });
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []); // Empty dependency array since we're using local variable

  return (
    <>
      {/* Spacer to prevent content jump */}
      <div className="w-full h-16" />
      
      <header
        className={clsx(
          'fixed top-0 left-0 right-0 z-50 flex items-center justify-between transition-all duration-300 ease-in-out',
          PADDING.appVerticalPadding,
          PADDING.appHorizontalPadding,
          ' backdrop-blur-sm border-b',
          {
            'translate-y-0 opacity-100 shadow-sm': isVisible || isAtTop,
            '-translate-y-full opacity-0': !isVisible && !isAtTop,
          }
        )}
        style={{ height: '64px' }}
      >
        <Text variant="heading">MyApp</Text>
        <Button as="link" href="/login" variant="ghost">
          Login
        </Button>
      </header>
    </>
  );
}