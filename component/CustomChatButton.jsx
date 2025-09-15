'use client'
import { FaRobot } from 'react-icons/fa';
import { useEffect, useState } from 'react';

const CustomChatButton = () => {
  const [tawkLoaded, setTawkLoaded] = useState(false);
  const [isOnline, setIsOnline] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Function to check if Tawk.to is fully loaded
    const checkTawkLoaded = () => {
      if (typeof window !== 'undefined' &&
        window.Tawk_API &&
        typeof window.Tawk_API.maximize === 'function') {
        setTawkLoaded(true);
        return true;
      }
      return false;
    };

    // Listen for the custom tawkToReady event
    const handleTawkReady = () => {
      setTawkLoaded(true);
      // Check initial status
      if (window.TawkToStatus) {
        setIsOnline(window.TawkToStatus === 'online');
      }
    };

    // Check immediately
    if (checkTawkLoaded()) {
      handleTawkReady();
    }

    // Listen for the ready event
    window.addEventListener('tawkToReady', handleTawkReady);

    // Set up periodic check as fallback
    const interval = setInterval(() => {
      if (checkTawkLoaded() && !tawkLoaded) {
        handleTawkReady();
        clearInterval(interval);
      }
    }, 1000);

    // Monitor status changes
    const statusInterval = setInterval(() => {
      if (typeof window !== 'undefined' && window.TawkToStatus) {
        setIsOnline(window.TawkToStatus === 'online');
      }
    }, 2000);

    // Clean up after 30 seconds
    const timeout = setTimeout(() => {
      clearInterval(interval);
    }, 30000);

    return () => {
      window.removeEventListener('tawkToReady', handleTawkReady);
      clearInterval(interval);
      clearInterval(statusInterval);
      clearTimeout(timeout);
    };
  }, [tawkLoaded]);

  const handleChatClick = () => {
    if (tawkLoaded && typeof window.Tawk_API?.maximize === 'function') {
      // Show the widget first (in case it was hidden)
      if (typeof window.Tawk_API.showWidget === 'function') {
        window.Tawk_API.showWidget();
      }
      // Then maximize it
      window.Tawk_API.maximize();
    } else {
      // If Tawk.to isn't loaded yet, show a friendly message
      const message = tawkLoaded ?
        'Opening chat...' :
        'Chat is loading, please wait a moment and try again.';
      alert(message);

      // Try again in a moment if not loaded
      if (!tawkLoaded) {
        setTimeout(() => {
          if (typeof window.Tawk_API?.maximize === 'function') {
            window.Tawk_API.showWidget();
            window.Tawk_API.maximize();
          }
        }, 2000);
      }
    }
  };

  // Show the button (we're keeping it visible as requested)
  if (!isVisible) {
    return null;
  }

  return (
    <button
      onClick={handleChatClick}
      className={`fixed bottom-6 right-6 p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-50 group ${tawkLoaded
          ? 'bg-[#1ba5af] hover:bg-[#158892] text-white'
          : 'bg-gray-400 hover:bg-gray-500 text-white cursor-wait'
        }`}
      data-custom-chat="true"
      aria-label="Open chat"
      disabled={!tawkLoaded}
    >
      <FaRobot
        size={24}
        className={`relative z-10 transition-transform duration-300 ${tawkLoaded ? 'group-hover:rotate-12' : 'animate-pulse'
          }`}
      />
      <span className={`absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3 py-1 rounded-lg text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap shadow-lg ${tawkLoaded
          ? 'bg-white text-[#1ba5af]'
          : 'bg-gray-100 text-gray-600'
        }`}>
        {tawkLoaded
          ? `Chat with us! ${isOnline ? '🟢' : '🔴'}`
          : 'Loading chat...'
        }
      </span>
    </button>
  );
};

export default CustomChatButton;