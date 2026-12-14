import type { Metadata } from 'next';
import { Manrope, Plus_Jakarta_Sans, Fira_Code } from 'next/font/google';
import './globals.css';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-manrope',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const firaCode = Fira_Code({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-fira-code',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Mohamed Afridh — Full Stack Developer | Software Engineer',
  description:
    'Personal portfolio of Mohamed Afridh, Full Stack Developer & Software Engineer specializing in React.js, Next.js, Node.js, PostgreSQL, and SAP Business One integrations.',
  openGraph: {
    title: 'Mohamed Afridh — Full Stack Developer | Software Engineer',
    description:
      'Personal portfolio of Mohamed Afridh, Full Stack Developer & Software Engineer specializing in React.js, Next.js, Node.js, PostgreSQL, and SAP Business One integrations.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mohamed Afridh — Full Stack Developer | Software Engineer',
    description:
      'Personal portfolio of Mohamed Afridh, Full Stack Developer & Software Engineer specializing in React.js, Next.js, Node.js, PostgreSQL, and SAP Business One integrations.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${plusJakartaSans.variable} ${firaCode.variable} scroll-smooth`}
    >
      <body
        suppressHydrationWarning
        className="bg-surface text-on-surface font-body antialiased selection:bg-primary-container selection:text-on-primary-container"
      >
        {children}
      </body>
    </html>
  );
}
