export interface AccessibilitySettings {
  fontScale: number;
  darkTheme: boolean;
  dyslexiaFont: boolean;
  reduceMotion: boolean;
  underlineLinks: boolean;
}

export const defaultAccessibilitySettings: AccessibilitySettings = {
  fontScale: 1,
  darkTheme: false,
  dyslexiaFont: false,
  reduceMotion: false,
  underlineLinks: false,
};
