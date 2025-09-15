'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function FacebookPixel() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window.fbq !== 'undefined') {
    
      window.fbq('track', 'PageView');

      
      if (pathname === '/thank-you') {
        window.fbq('track', 'Lead');
      }
    }
  }, [pathname]);

  return null;
}
