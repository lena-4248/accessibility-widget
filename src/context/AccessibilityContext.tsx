import {
createContext,
useCallback,
useContext,
useEffect,
useState,
type CSSProperties,
type ReactNode,
} from 'react';
import {
defaultAccessibilitySettings,
type AccessibilitySettings,
} from '../types/accessibility';

const STORAGE_KEY = 'a11y-settings';
const MIN_SCALE = 0.8;
const MAX_SCALE = 1.5;
const SCALE_STEP = 0.1;

function round1(value: number): number{
return Math.round(value * 10) / 10;
}

function loadSettings(): AccessibilitySettings {
if (typeof window ==='undefined') return defaultAccessibilitySettings;
try {
  const stored =window.localStorage.getItem(STORAGE_KEY);
  return stored
    ? { ...defaultAccessibilitySettings, ...JSON.parse(stored) }
    : defaultAccessibilitySettings;
} catch {
  return defaultAccessibilitySettings;
}
}

function isTextEntry(el: Element | null): boolean {
if (!el) return false;
const tag =el.tagName;
return (
  tag === 'INPUT' ||
  tag === 'TEXTAREA' ||
  tag === 'SELECT' ||
  (el as HTMLElement).isContentEditable
);
}

// citanje url-a, i da li je konekcija secure
function formatUrlForSpeech(href: string): string {
try {
  const url = new URL(href);
  let spoken = `You are on ${url.hostname}`;
  if (url.pathname && url.pathname !== '/') {
    spoken += `, at ${url.pathname}`;
  }
  spoken += url.protocol === 'https:' ? '. Connection is secure.' : '. Connection is not secure.';
  return spoken;
} catch {
  return href;
}
}

interface AccessibilityContextValue {
settings: AccessibilitySettings;
increaseFontSize: () => void;
decreaseFontSize: () => void;
resetFontSize: () => void;
toggleDarkTheme: () => void;
toggleDyslexiaFont: () => void;
toggleReduceMotion: () => void;
toggleUnderlineLinks: () => void;
resetAll: () => void;
isSpeechSupported: boolean;
speakingTarget: 'page' | 'url' | null;
speakPage: () => void;
speakUrl: () => void;
stopSpeaking: () => void;
}

const AccessibilityContext = createContext<AccessibilityContextValue | undefined>(
undefined
);

export function AccessibilityProvider({ children }: { children: ReactNode }) {
const [settings, setSettings] = useState<AccessibilitySettings>(loadSettings);
const [speakingTarget, setSpeakingTarget] = useState<'page' | 'url' | null>(null);
const isSpeechSupported =
  typeof window !== 'undefined' && 'speechSynthesis' in window;

useEffect(() => {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch {}
}, [settings]);

useEffect(() => {
  return () => {
    if (isSpeechSupported) window.speechSynthesis.cancel();
  };
}, [isSpeechSupported]);


//za speakPage i speakUrl, da se ne preklapaju, ako se opet pritisne ili pokrene drugi
const speak = useCallback(
  (text: string, target: 'page' | 'url') => {
    if (!isSpeechSupported || !text) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.onstart = () => setSpeakingTarget(target);
    utterance.onend = () => setSpeakingTarget(null);
    utterance.onerror = () => setSpeakingTarget(null);
    window.speechSynthesis.speak(utterance);
  },
  [isSpeechSupported]
);

const speakPage = useCallback(() => {
  const target = document.querySelector('main');
  if (!target) return;

  const clone = target.cloneNode(true) as HTMLElement;
  clone
    .querySelectorAll('[aria-hidden="true"], style, script')
    .forEach((el) => el.remove());
  clone.querySelectorAll('img').forEach((img) => {
    const alt = img.getAttribute('alt');
    img.replaceWith(document.createTextNode(alt ? `Photo: ${alt}. ` : ''));
  });
  speak(clone.textContent?.trim() ?? '', 'page');
}, [speak]);

const speakUrl = useCallback(() => {
  speak(formatUrlForSpeech(window.location.href), 'url');
}, [speak]);

const stopSpeaking = useCallback(() => {
  if (!isSpeechSupported) return;
  window.speechSynthesis.cancel();
  setSpeakingTarget(null);
}, [isSpeechSupported]);

//precice preko tastature i miša
useEffect(() => {
  function onKeyDown(e: KeyboardEvent) {
    if (!e.altKey || !e.shiftKey) return;
    if (isTextEntry(document.activeElement)) return;

    switch (e.key.toLowerCase()) {
      case 'd':
        e.preventDefault();
        setSettings((s) => ({ ...s, darkTheme: !s.darkTheme }));
        break;
      case 'f':
        e.preventDefault();
        setSettings((s) => ({ ...s, dyslexiaFont: !s.dyslexiaFont }));
        break;
      case 'm':
        e.preventDefault();
        setSettings((s) => ({ ...s, reduceMotion: !s.reduceMotion }));
        break;
      case 'u':
        e.preventDefault();
        setSettings((s) => ({ ...s, underlineLinks: !s.underlineLinks }));
        break;
      case 'r':
        e.preventDefault();
        if (speakingTarget === 'page') stopSpeaking();
        else speakPage();
        break;
      case 'l':
        e.preventDefault();
        if (speakingTarget === 'url') stopSpeaking();
        else speakUrl();
        break;
      case 'arrowup':
        e.preventDefault();
        setSettings((s) => ({
          ...s,
          fontScale: Math.min(MAX_SCALE, round1(s.fontScale + SCALE_STEP)),
        }));
        break;
      case 'arrowdown':
        e.preventDefault();
        setSettings((s) => ({
          ...s,
          fontScale: Math.max(MIN_SCALE, round1(s.fontScale - SCALE_STEP)),
        }));
        break;
      default:
        break;
    }
  }

  function onWheel(e: WheelEvent) {
    if (!e.altKey) return;
    e.preventDefault();
    setSettings((s) => ({
      ...s,
      fontScale:
        e.deltaY < 0
          ? Math.min(MAX_SCALE, round1(s.fontScale + SCALE_STEP))
          : Math.max(MIN_SCALE, round1(s.fontScale - SCALE_STEP)),
    }));
  }

  document.addEventListener('keydown', onKeyDown);
  document.addEventListener('wheel', onWheel, { passive: false });
  return () => {
    document.removeEventListener('keydown', onKeyDown);
    document.removeEventListener('wheel', onWheel);
  };
}, [speakingTarget, speakPage, speakUrl, stopSpeaking]);

const value: AccessibilityContextValue = {
  settings,
  increaseFontSize: () =>
    setSettings((s) => ({
      ...s,
      fontScale: Math.min(MAX_SCALE, round1(s.fontScale + SCALE_STEP)),
    })),
  decreaseFontSize: () =>
    setSettings((s) => ({
      ...s,
      fontScale: Math.max(MIN_SCALE, round1(s.fontScale - SCALE_STEP)),
    })),
  resetFontSize: () => setSettings((s) => ({ ...s, fontScale: 1 })),
  toggleDarkTheme: () => setSettings((s) => ({ ...s, darkTheme: !s.darkTheme })),
  toggleDyslexiaFont: () =>
    setSettings((s) => ({ ...s, dyslexiaFont: !s.dyslexiaFont })),
  toggleReduceMotion: () =>
    setSettings((s) => ({ ...s, reduceMotion: !s.reduceMotion })),
  toggleUnderlineLinks: () =>
    setSettings((s) => ({ ...s, underlineLinks: !s.underlineLinks })),
  resetAll: () => {
    setSettings(defaultAccessibilitySettings);
    stopSpeaking();
  },
  isSpeechSupported,
  speakingTarget,
  speakPage,
  speakUrl,
  stopSpeaking,
};


const rootClassName = [
  'min-h-screen transition-colors',
  settings.darkTheme ? 'bg-neutral-950 text-neutral-50' : 'bg-white text-neutral-900',
  settings.reduceMotion && 'a11y-no-motion',
  settings.dyslexiaFont && 'a11y-dyslexia',
  settings.underlineLinks && 'a11y-underline-links',
]
  .filter(Boolean)
  .join(' ');

const rootStyle = { '--a11y-scale': settings.fontScale } as CSSProperties;

return (
  <AccessibilityContext.Provider value={value}>
    <div className={rootClassName} style={rootStyle}>
      {children}
    </div>
  </AccessibilityContext.Provider>
);
}

export function useAccessibility(): AccessibilityContextValue{
const ctx = useContext(AccessibilityContext);
if (!ctx) {
  throw new Error('useAccessibility must be used within an AccessibilityProvider');
}
return ctx;
}