import {useEffect, useState} from 'react';
import {useAccessibility} from '../context/AccessibilityContext';

const SCROLL_THRESHOLD = 240;

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const {settings} = useAccessibility();

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > SCROLL_THRESHOLD);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function handleClick() {
    window.scrollTo({
      top: 0,
      behavior: settings.reduceMotion ? 'auto' : 'smooth', //ako je ukljucen reduce motion, scrolluje se automatski, inace glatko
    });
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Back to top"
      className={`fixed bottom-16 left-5 z-50 flex h-11 w-11 items-center justify-center rounded-full shadow-lg transition-all 
        ${settings.darkTheme ? 'bg-white text-neutral-900' : 'bg-neutral-900 text-white'
      } ${visible
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <ArrowUpIcon className="h-5 w-5" />
    </button>
  );
}

function ArrowUpIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 19V5" />
      <path d="M5 12l7-7 7 7" />
    </svg>
  );
}
