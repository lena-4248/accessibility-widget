# Accessibility toolbar

A floating accessibility widget (text size, high contrast, dyslexia-friendly
font, reduce motion, underline links) plus a demo page that exercises every
setting, built with React + TypeScript + Tailwind.

## Files

```
src/
  types/accessibility.ts          # AccessibilitySettings shape + defaults
  context/AccessibilityContext.tsx # state, localStorage persistence, global toggles
  styles/accessibility.css         # the 3 settings that apply globally via CSS
  components/AccessibilityWidget.tsx # the floating button + panel
  components/DemoPage.tsx          # sample content wired to the settings
  App.tsx                          # wires it all together
```

## Install into an existing Vite + React + Tailwind project

1. Copy the five files under `src/` into your own `src/` folder, keeping the
   same relative paths (or adjust the `import` paths if you rename folders).
2. Import the CSS once, high up in your app (already done in `App.tsx`):
   `import './styles/accessibility.css'`
3. Wrap whatever you want covered in `<AccessibilityProvider>`, and drop
   `<AccessibilityWidget />` anywhere inside it — it's `position: fixed`, so
   placement in the tree doesn't matter, only that it's inside the provider.
4. No Tailwind config changes needed. The font-size scaling uses arbitrary
   values like `text-[calc(1rem*var(--a11y-scale))]`, which Tailwind's JIT
   engine already understands.

## Don't have Tailwind set up yet?

```
npm create vite@latest my-app -- --template react-ts
cd my-app
npm install -D tailwindcss @tailwindcss/vite
```

Then follow Tailwind's current Vite install guide for wiring the plugin into
`vite.config.ts` (this changed between Tailwind v3 and v4, so it's worth
checking whichever version you install).

## Extending it

- **New toggle**: add a field to `AccessibilitySettings`, a setter in
  `AccessibilityContext`, a `ToggleRow` in `AccessibilityWidget`, and either a
  global CSS rule (if it should apply everywhere) or a per-component check
  (if it needs different treatment in different places, like `highContrast`
  does here).
- **shadcn**: if your project already has shadcn installed, swap the custom
  `ToggleRow` switch for shadcn's `<Switch>` — same `checked`/`onCheckedChange`
  API, better keyboard/screen-reader behavior out of the box since it's built
  on Radix.
- **Icon**: the widget button uses a hand-drawn placeholder SVG so this stays
  dependency-free. If you use `lucide-react`, swap it for their `Accessibility`
  icon.
