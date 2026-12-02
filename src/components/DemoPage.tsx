import {useAccessibility} from '../context/AccessibilityContext';

export function DemoPage() {
  const {settings} = useAccessibility();
  const {darkTheme} = settings;

  return (
    <article
      className={`overflow-hidden rounded-2xl border transition-colors ${
        darkTheme
          ? 'border-neutral-800 bg-neutral-900 text-neutral-50'
          : 'border-neutral-200 bg-white text-neutral-900'
      }`}
    >
      {/*dekoracije za motion, sakrivene od screen readera*/}
      <style>{`
        @keyframes hue-cycle {
          from { filter: hue-rotate(0deg); }
          to { filter: hue-rotate(360deg); }
        }
        @keyframes float-y {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>

      <div className="relative h-44 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'conic-gradient(from 0deg, #0d9488, #f97316, #0891b2, #f59e0b, #0d9488)',
            animation: 'hue-cycle 10s linear infinite',
          }}
        />
        <div aria-hidden="true" className="absolute inset-0 bg-black/25"/>
        {[0, 1, 2].map((i) =>(
          <span
            key={i}
            aria-hidden="true"
            className="absolute rounded-full bg-white/20 backdrop-blur-sm"
            style={{
              width: 40 + i * 18,
              height: 40 + i * 18,
              left: `${18 + i * 28}%`,
              top: `${20 + (i % 2) * 30}%`,
              animation: `float-y ${4 + i}s ease-in-out infinite`,
              animationDelay: `${i * 0.6}s`,
            }}
          />
        ))}
        <div className="absolute inset-x-0 bottom-0 p-5">
          <span
            aria-hidden="true"
            className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[calc(0.6875rem*var(--a11y-scale))] font-semibold text-neutral-900"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-orange-500" />
            TRENDING · ANIMAL BEHAVIOR
          </span>
        </div>
      </div>

      <div className="px-6 pb-6 pt-5">
        <h1 className="mb-2 text-[calc(1.75rem*var(--a11y-scale))] font-bold leading-tight">
          Do Octopuses Dream in Color? New Footage Says Maybe
        </h1>
        <p
          className={`mb-5 text-[calc(0.75rem*var(--a11y-scale))] ${
            darkTheme ? 'text-neutral-400' : 'text-neutral-500'
          }`}
        >
          Field Notes Staff · August 18, 2026 · 4 min read
        </p>

        <p className="mb-4 text-[calc(1rem*var(--a11y-scale))] leading-relaxed">
          A dozing octopus at a marine research tank does something no one
          quite expected: her skin ripples through waves of red, gold, and
          violet, cycling faster than any camouflage display recorded while
          she's awake. To the researchers watching on a night-vision feed, it
          looked uncannily like she was dreaming — and acting it out in
          color.
        </p>

        <ArticlePhoto
          darkTheme={darkTheme}
          src="https://commons.wikimedia.org/wiki/Special:FilePath/Octopus_vulgaris_02.JPG?width=800"
          alt="A common octopus swimming just above the seafloor, its mottled reddish-brown skin blending with the rocks below."
          credit="Common octopus (Octopus vulgaris) · Wikimedia Commons, CC BY-SA 3.0"
        />

        <p
          className={`mb-4 text-[calc(0.9375rem*var(--a11y-scale))] leading-relaxed ${
            darkTheme ? 'text-neutral-300' : 'text-neutral-600'
          }`}
        >
          Octopuses are known to cycle through an "active sleep" phase —
          brief stretches where their skin flushes with color and texture
          much like it does while hunting or fending off a rival. Whether
          that counts as dreaming in any sense we'd recognize is still an
          open question, but the color patterns during active sleep are
          strikingly similar to the ones octopuses use while wide awake and
          reacting to something right in front of them.
        </p>
        <p
          className={`mb-6 text-[calc(0.9375rem*var(--a11y-scale))] leading-relaxed ${
            darkTheme ? 'text-neutral-300' : 'text-neutral-600'
          }`}
        >
          Part of what makes the footage so striking is just how much
          hardware an octopus has for the job. Close to two-thirds of its
          neurons sit out in its eight arms rather than in its central
          brain — part of why each arm can taste, grip, and react almost on
          its own, awake or not.
        </p>

        <ArticlePhoto
          darkTheme={darkTheme}
          src="https://commons.wikimedia.org/wiki/Special:FilePath/Octopus_vulgaris_3.JPG?width=800"
          alt="A common octopus resting on a rocky seabed with its arms curled beneath its body."
          credit="Photo: Matthieu Sontag · Wikimedia Commons, CC BY-SA 2.5"
        />


        <p
          className={`mb-6 border-l-2 pl-4 text-[calc(1rem*var(--a11y-scale))] italic ${
            darkTheme
              ? 'border-neutral-700 text-neutral-300'
              : 'border-neutral-200 text-neutral-600'
          }`}
        >
          "It's the closest thing we've seen to a toddler talking in their
          sleep," says the lab's lead behavioral researcher.
        </p>
      </div>

      <footer
        className={`flex gap-4 border-t px-6 py-4 text-[calc(0.75rem*var(--a11y-scale))] ${
          darkTheme ? 'border-neutral-800 text-neutral-400' : 'border-neutral-100 text-neutral-500'
        }`}
      >
        <a href="#" className="hover:opacity-70">
          Share
        </a>
        <a href="#" className="hover:opacity-70">
          Save
        </a>
        <a href="#" className="hover:opacity-70">
          More animal stories
        </a>
      </footer>
    </article>
  );
}

function ArticlePhoto({
  src,
  alt,
  credit,
  darkTheme,
}: {
  src: string;
  alt: string;
  credit: string;
  darkTheme: boolean;
}) {
  return (
    <figure className="mb-5">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="h-52 w-full rounded-xl object-cover"
      />
      <figcaption
        className={`mt-1.5 text-[calc(0.6875rem*var(--a11y-scale))] ${
          darkTheme ? 'text-neutral-500' : 'text-neutral-400'
        }`}
      >
        {credit}
      </figcaption>
    </figure>
  );
}