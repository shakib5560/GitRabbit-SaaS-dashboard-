import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

const customTwMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [
        {
          text: [
            'headline-lg',
            'headline-md',
            'title-md',
            'body-md',
            'body-sm',
            'label-lg',
            'label-md',
            'label-sm',
            'mono-lg',
            'mono-md',
            'mono-sm',
            'mono-xs',
            'mono-2xs',
          ],
        },
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return customTwMerge(clsx(inputs));
}

export function formatCoins(value: number): string {
  return Number.isInteger(value) ? `${value}.0` : value.toFixed(1);
}
