'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { flushSync } from 'react-dom';

export type ThemePreference = 'light' | 'dark' | 'system';
export type ResolvedTheme = 'light' | 'dark';
export type ThemeTransitionOrigin = { x: number; y: number } | HTMLElement | null;

const STORAGE_KEY = 'gitrabbit-theme';
const TRANSITION_DURATION_MS = 560;
const TRANSITION_EASING = 'cubic-bezier(0.22, 1, 0.36, 1)';

interface ViewTransitionLike {
  ready: Promise<void>;
  finished: Promise<void>;
}

type DocumentWithViewTransition = Document & {
  startViewTransition?: (updateCallback: () => void) => ViewTransitionLike;
};

interface ThemeContextValue {
  preference: ThemePreference;
  resolvedTheme: ResolvedTheme;
  setPreference: (pref: ThemePreference, origin?: ThemeTransitionOrigin) => void;
  toggleTheme: (origin?: ThemeTransitionOrigin) => void;
  mounted: boolean;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function getSystemTheme(): ResolvedTheme {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyThemeToDocument(theme: ResolvedTheme) {
  const root = document.documentElement;
  root.classList.toggle('dark', theme === 'dark');
  root.style.colorScheme = theme;
}

function persistPreference(pref: ThemePreference) {
  try {
    window.localStorage.setItem(STORAGE_KEY, pref);
  } catch {
    // ignore storage access errors
  }
}

function resolveOrigin(origin?: ThemeTransitionOrigin): {
  x: number;
  y: number;
  endRadius: number;
} {
  let x = window.innerWidth - 96;
  let y = 32;

  const targetEl =
    origin instanceof HTMLElement
      ? origin
      : !origin
      ? document.querySelector<HTMLElement>('[data-theme-toggle="true"]')
      : null;

  if (targetEl) {
    const rect = targetEl.getBoundingClientRect();
    x = rect.left + rect.width / 2;
    y = rect.top + rect.height / 2;
  } else if (origin && 'x' in origin && 'y' in origin) {
    x = origin.x;
    y = origin.y;
  }

  const endRadius =
    Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    ) + 2;

  return { x, y, endRadius };
}

function runFallbackCircleReveal(
  nextResolved: ResolvedTheme,
  origin: { x: number; y: number; endRadius: number },
  commitState: () => void,
  onDone: () => void
) {
  const veil = document.createElement('div');
  veil.setAttribute('aria-hidden', 'true');
  veil.style.position = 'fixed';
  veil.style.inset = '0';
  veil.style.zIndex = '99999';
  veil.style.pointerEvents = 'none';
  veil.style.backgroundColor = nextResolved === 'dark' ? '#111110' : '#FFFFFF';
  veil.style.clipPath = `circle(0px at ${origin.x}px ${origin.y}px)`;
  document.body.appendChild(veil);

  const expand = veil.animate(
    [
      { clipPath: `circle(0px at ${origin.x}px ${origin.y}px)` },
      { clipPath: `circle(${origin.endRadius}px at ${origin.x}px ${origin.y}px)` },
    ],
    {
      duration: 340,
      easing: TRANSITION_EASING,
      fill: 'forwards',
    }
  );

  expand.finished
    .then(() => {
      commitState();
      return veil.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 220,
        easing: TRANSITION_EASING,
        fill: 'forwards',
      }).finished;
    })
    .catch(() => {
      commitState();
    })
    .finally(() => {
      veil.remove();
      onDone();
    });
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [preference, setPreferenceState] = useState<ThemePreference>('light');
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>('light');
  const [mounted, setMounted] = useState(false);
  const isTransitioningRef = useRef(false);

  // Hydrate saved preference from localStorage (defaults to 'light' for new visitors)
  useEffect(() => {
    let stored: ThemePreference = 'light';
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw === 'light' || raw === 'dark' || raw === 'system') {
        stored = raw;
      }
    } catch {
      // ignore storage access errors
    }
    const nextResolved = stored === 'system' ? getSystemTheme() : stored;
    setPreferenceState(stored);
    setResolvedTheme(nextResolved);
    applyThemeToDocument(nextResolved);
    setMounted(true);
  }, []);

  // Listen to live OS / browser theme changes only when explicitly set to 'system'
  useEffect(() => {
    if (preference !== 'system') return;
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (event: MediaQueryListEvent) => {
      const next: ResolvedTheme = event.matches ? 'dark' : 'light';
      setResolvedTheme(next);
      applyThemeToDocument(next);
    };
    media.addEventListener('change', handleChange);
    return () => media.removeEventListener('change', handleChange);
  }, [preference]);

  const setPreference = useCallback(
    (pref: ThemePreference, origin?: ThemeTransitionOrigin) => {
      const nextResolved = pref === 'system' ? getSystemTheme() : pref;
      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      // No visual theme change needed or reduced motion requested
      if (nextResolved === resolvedTheme || prefersReducedMotion) {
        setPreferenceState(pref);
        setResolvedTheme(nextResolved);
        applyThemeToDocument(nextResolved);
        persistPreference(pref);
        return;
      }

      // Prevent overlapping transitions from rapid repeated clicks
      if (isTransitioningRef.current) {
        return;
      }

      isTransitioningRef.current = true;
      const coords = resolveOrigin(origin);
      const root = document.documentElement;
      const doc = document as DocumentWithViewTransition;

      const commitState = () => {
        applyThemeToDocument(nextResolved);
        flushSync(() => {
          setPreferenceState(pref);
          setResolvedTheme(nextResolved);
        });
        persistPreference(pref);
      };

      const finish = () => {
        root.classList.remove('theme-transitioning');
        isTransitioningRef.current = false;
      };

      if (typeof doc.startViewTransition === 'function') {
        root.classList.add('theme-transitioning');
        try {
          const transition = doc.startViewTransition(commitState);

          transition.ready
            .then(() => {
              const anim = root.animate(
                {
                  clipPath: [
                    `circle(0px at ${coords.x}px ${coords.y}px)`,
                    `circle(${coords.endRadius}px at ${coords.x}px ${coords.y}px)`,
                  ],
                },
                {
                  duration: TRANSITION_DURATION_MS,
                  easing: TRANSITION_EASING,
                  pseudoElement: '::view-transition-new(root)',
                }
              );
              return anim.finished;
            })
            .catch(() => {
              // Ensure state stays consistent if transition is skipped
            });

          transition.finished.catch(() => {}).finally(finish);
        } catch {
          runFallbackCircleReveal(nextResolved, coords, commitState, finish);
        }
      } else {
        root.classList.add('theme-transitioning');
        runFallbackCircleReveal(nextResolved, coords, commitState, finish);
      }
    },
    [resolvedTheme]
  );

  const toggleTheme = useCallback(
    (origin?: ThemeTransitionOrigin) => {
      const next: ResolvedTheme = resolvedTheme === 'dark' ? 'light' : 'dark';
      setPreference(next, origin);
    },
    [resolvedTheme, setPreference]
  );

  const value = useMemo<ThemeContextValue>(
    () => ({ preference, resolvedTheme, setPreference, toggleTheme, mounted }),
    [preference, resolvedTheme, setPreference, toggleTheme, mounted]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return ctx;
}
