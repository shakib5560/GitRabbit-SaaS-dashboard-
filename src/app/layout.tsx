import type { Metadata } from 'next';
import { Geist, JetBrains_Mono } from 'next/font/google';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from '@/context/ThemeContext';
import { WorkspaceProvider } from '@/context/WorkspaceContext';
import { WorkspaceShell } from '@/components/shell/WorkspaceShell';
import './globals.css';

const geist = Geist({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-geist',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'GitRabbit — Engineering Workspace',
  description:
    'AI-powered, codebase-aware pull request review and spec verification workspace for engineering leads.',
  icons: {
    icon: '/rabbit-favicon.png',
  },
};

const themeInitScript = `
(function() {
  try {
    var pref = localStorage.getItem('gitrabbit-theme') || 'light';
    var isDark = pref === 'dark' || (pref === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="bg-canvas text-light-on-surface font-body antialiased selection:bg-gold-wash selection:text-light-on-surface">
        <MotionConfig reducedMotion="user">
          <ThemeProvider>
            <WorkspaceProvider>
              <WorkspaceShell>{children}</WorkspaceShell>
            </WorkspaceProvider>
          </ThemeProvider>
        </MotionConfig>
      </body>
    </html>
  );
}
