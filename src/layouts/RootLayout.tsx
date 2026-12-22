import { type ReactElement } from 'react';
import { ScrollRestoration } from 'react-router';

import Seo from '@/components/Seo';
import Footer from '@/layouts/parts/Footer';
import Header from '@/layouts/parts/Header';
import Website from '@/layouts/Website';
import { MotionConfig } from 'motion/react';
import SmoothScroll from '@/components/motion/SmoothScroll';
import ScrollProgress from '@/components/motion/ScrollProgress';
import Preloader from '@/components/motion/Preloader';
import PageTransition from '@/components/motion/PageTransition';
import CursorFollower from '@/components/motion/CursorFollower';

/**
 * Root layout component that wraps all pages with consistent header and footer.
 *
 * To customize the header or footer, directly edit the Header.tsx and Footer.tsx
 * files in the layouts/parts directory.
 *
 * Titles, descriptions and structured data for every page live in src/lib/seo.ts.
 */
interface RootLayoutProps {
  children: ReactElement;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <MotionConfig reducedMotion="user">
    <Website>
      <Seo />
      <ScrollRestoration />
      <SmoothScroll />
      <Preloader />
      <ScrollProgress />
      <CursorFollower />
      <Header />
      <PageTransition>{children}</PageTransition>
      <Footer />
    </Website>
    </MotionConfig>
  );
}

