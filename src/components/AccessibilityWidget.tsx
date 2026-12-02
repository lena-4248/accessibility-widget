import {useEffect, useRef, useState, type ReactNode} from 'react';
import {useAccessibility} from '../context/AccessibilityContext';
import {SHORTCUTS} from '../constants/shortcuts';

export function AccessibilityWidget() {
  const [open,setOpen] = useState(false);
  const wrapperRef =useRef<HTMLDivElement>(null);
  const {
    settings,
    increaseFontSize,
    decreaseFontSize,
    resetFontSize,
    toggleDarkTheme,
    toggleDyslexiaFont,
    toggleReduceMotion,
    toggleUnderlineLinks,
    resetAll,
    isSpeechSupported,
    speakingTarget,
    speakPage,
    speakUrl,
    stopSpeaking,
  }= useAccessibility();
  const {darkTheme}=settings;

  // zatvaranje widgeta van njega klikom ili esc
  useEffect(() => {
    if (!open) return;

    function onPointerDown(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key=== 'Escape') setOpen(false);
    }

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown',onKeyDown);
    return () => { 
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown',onKeyDown);
    };
  }, [open]);

  return (
    <div ref={wrapperRef} className="fixed bottom-16 right-5 z-50">
      {open && (
        <div
          role="dialog"
          aria-label="Accessibility settings"
          className={`absolute bottom-16 right-0 w-64 rounded-2xl border p-4 shadow-lg ${
            darkTheme ? 'border-neutral-700 bg-neutral-900' : 'border-neutral-200 bg-white'
          }`}
        >
          <p
            className={`mb-3 text-sm font-semibold ${
              darkTheme ? 'text-neutral-100' : 'text-neutral-900'
            }`}
          >
            Accessibility
          </p>

          <div className="group relative mb-3">
            <ShortcutHint label={SHORTCUTS.fontSize} darkTheme={darkTheme} />
            <p className={`mb-1.5 text-xs ${darkTheme ? 'text-neutral-400' : 'text-neutral-500'}`}>
              Text size
            </p>
            <div className="flex gap-1.5"> 
              <SizeButton darkTheme={darkTheme} onClick={decreaseFontSize} label="Decrease text size" textClass="text-xs">
                A−
              </SizeButton>
              <SizeButton darkTheme={darkTheme} onClick={resetFontSize} label="Reset text size" textClass="text-sm">
                A
              </SizeButton>
              <SizeButton darkTheme={darkTheme} onClick={increaseFontSize} label="Increase text size" textClass="text-base">
                A+
              </SizeButton>
            </div>
          </div>

          {isSpeechSupported ? (
            <>
              <div className="group relative mb-2">
                <ShortcutHint label={SHORTCUTS.readAloud} darkTheme ={darkTheme} />
                <button
                  type="button"
                  onClick={speakingTarget === 'page' ? stopSpeaking : speakPage}
                  aria-pressed={speakingTarget === 'page'} 
                  className={`flex w-full items-center justify-center gap-2 rounded-lg border py-1.5 text-xs ${
                    darkTheme
                      ? 'border-neutral-700 hover:bg-neutral-800'
                      : 'border-neutral-200 hover:bg-neutral-50'
                  }`}
                > 
                  <SpeakerIcon className="h-3.5 w-3.5" />
                  {speakingTarget === 'page' ? 'Stop reading' : 'Read page aloud'}
                </button>
              </div>

              <div className="group relative mb-3">
                <ShortcutHint label={SHORTCUTS.readUrl} darkTheme={darkTheme} />
                <button
                  type="button"
                  onClick={speakingTarget === 'url' ? stopSpeaking : speakUrl}
                  aria-pressed={speakingTarget === 'url'}
                  className={`flex w-full items-center justify-center gap-2 rounded-lg border py-1.5 text-xs ${
                    darkTheme
                      ? 'border-neutral-700 hover:bg-neutral-800'
                      : 'border-neutral-200 hover:bg-neutral-50'
                  }`}
                >
                  <GlobeIcon className="h-3.5 w-3.5" />
                  {speakingTarget ==='url' ? 'Stop reading' : 'Read website address'}
                </button>
              </div>
            </>
          ) : (
            <p className={`mb-3 text-xs ${darkTheme ? 'text-neutral-500' : 'text-neutral-400'}`}>
              Read aloud isn't supported in this browser.
            </p>
          )}

          <ToggleRow
            label="Dark theme"
            shortcut={SHORTCUTS.darkTheme}
            checked={settings.darkTheme}
            onChange={toggleDarkTheme}
            darkTheme={darkTheme}
          /> 
          <ToggleRow
            label="Dyslexia-friendly font"
            shortcut={SHORTCUTS.dyslexiaFont}
            checked={settings.dyslexiaFont}
            onChange={toggleDyslexiaFont}
            darkTheme={darkTheme}
          />
          <ToggleRow
            label="Reduce motion"
            shortcut={SHORTCUTS.reduceMotion}
            checked={settings.reduceMotion}
            onChange={toggleReduceMotion}
            darkTheme={darkTheme}
          />
          <ToggleRow
            label="Underline links"
            shortcut={SHORTCUTS.underlineLinks}
            checked={settings.underlineLinks}
            onChange={toggleUnderlineLinks}
            darkTheme={darkTheme}
          />

          <button
            type="button"
            onClick= {resetAll}
            className={`mt-2 w-full rounded-lg border py-1.5 text-xs  ${
              darkTheme
                ? 'border-neutral-700 text-neutral-400 hover:bg-neutral-800'
                : 'border-neutral-200 text-neutral-500 hover:bg-neutral-50'
            }`}
          >
            Reset all
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Accessibility settings"
        aria-expanded={open}
        className={`flex h-12 w-12 items-center justify-center rounded-full shadow-lg ${
          darkTheme
            ? 'bg-white text-neutral-900 hover:bg-neutral-200'
            : 'bg-neutral-900 text-white hover:bg-neutral-700'
        }`}
      >
        <AccessibilityIcon className="h-6 w-6" />
      </button>
    </div>
  );
}

function SizeButton ({
  onClick,
  label,
  textClass,
  darkTheme,
  children,
}: {
  onClick: () => void;
  label: string;
  textClass: string;
  darkTheme: boolean;
  children: ReactNode;
}) {
  return (
    
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`flex-1 rounded-lg border py-1.5 ${textClass} ${
        darkTheme
          ? 'border-neutral-700 hover:bg-neutral-800'
          : 'border-neutral-200 hover:bg-neutral-50'
      }`}
    >
      {children}
    </button>
  );
}

function ToggleRow({
  label,
  shortcut,
  checked,
  onChange,
  darkTheme,
}: {
  label: string;
  shortcut: string;
  checked: boolean;
  onChange: () => void;
  darkTheme: boolean;
}) {
  return (
    <label
      className={`group relative mb-2 flex cursor-pointer items-center justify-between text-xs ${
        darkTheme ? 'text-neutral-300' : 'text-neutral-700'
      }`}
    >
      <ShortcutHint label={shortcut} darkTheme ={darkTheme} />
      <span>{label}</span>
      <span
        role="switch"
        aria-checked={checked}
        tabIndex={0}
        onClick={onChange}
        onKeyDown={(e) => {
          if (e.key=== 'Enter' || e.key=== ' ') {
            e.preventDefault();
            onChange();
          }
        }}
        className={`relative h-5 w-9 rounded-full transition-colors ${
          checked
            ? darkTheme
              ? 'bg-white'
              : 'bg-neutral-900'
            : darkTheme
              ? 'bg-neutral-700'
              : 'bg-neutral-200'
        }`}
      >
        <span
          className={`absolute top-0.5 h-4 w-4 rounded-full transition-transform ${
            darkTheme ? 'bg-neutral-900' : 'bg-white'
          } ${checked ? 'translate-x-4' : 'translate-x-0.5'}`}
        />
      </span>
    </label>
  );
}

// hover over prikaz precica
function ShortcutHint({ label, darkTheme }: { label: string; darkTheme: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute -top-1 left-1/2 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded border px-1.5 py-0.5 font-mono text-[10px] opacity-0 transition-opacity group-hover:opacity-100 ${
        darkTheme
          ? 'border-neutral-700 bg-neutral-800 text-neutral-300'
          : 'border-neutral-200 bg-white text-neutral-500'
      }`}
    >
      {label}
    </span>
  );
}

// ikonice
function AccessibilityIcon({ className }: { className?: string }) {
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
      <circle cx="12" cy="4.5" r="1.75" />
      <path d="M4.5 8.5c2.6 1.2 5 1.8 7.5 1.8s4.9-.6 7.5-1.8" />
      <path d="M12 10.3V14" />
      <path d="M8.5 21l1.8-6.8h3.4L15.5 21" />
      <path d="M9 12.8L6 15" />
      <path d="M15 12.8l3 2.2" />
    </svg>
  );
}

function SpeakerIcon({ className }: { className?: string }) {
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
      <path d="M4 9v6h4l5 4V5L8 9H4z" />
      <path d="M16.5 8.5a5 5 0 0 1 0 7" />
      <path d="M19 6a8.5 8.5 0 0 1 0 12" />
    </svg>
  );
}

function GlobeIcon({ className }: { className?: string }) {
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
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3c2.5 2.7 3.8 5.9 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.9-3.8-9s1.3-6.3 3.8-9z" />
    </svg>
  );
}
