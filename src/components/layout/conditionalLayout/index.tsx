'use client';

import { usePathname } from 'next/navigation';
import { Header } from '../header';
import { Footer } from '../footer';
import clsx from 'clsx';

// Define routes that should NOT have header/footer
const ROUTES_WITHOUT_LAYOUT = [
  '/login',
  '/register',
  '/reset-password',
  '/admin',
  '/admin/*',
  '/dashboard',
  '/dashboard/*',
];

export default function ConditionalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  
  const shouldHideLayout = ROUTES_WITHOUT_LAYOUT.some(route => {
    if (route.endsWith('/*')) {
      const baseRoute = route.slice(0, -2);
      return pathname === baseRoute || pathname.startsWith(`${baseRoute}/`);
    }
    return pathname === route || pathname.startsWith(`${route}/`);
  });
  
  const shouldShowLayout = !shouldHideLayout;

  return (
    <>
      {shouldShowLayout && <Header />}
      
      {/* Main content using CSS variables for consistent spacing */}
      <main 
        className={clsx(
          shouldShowLayout && 'min-h-screen',
          !shouldShowLayout && 'min-h-screen'
        )}
        style={shouldShowLayout ? {
          paddingTop: 'var(--header-height, 64px)',
        } : {}}
      >
        {children}
      </main>
      
      {shouldShowLayout && (
        <Footer
          brandName="GlowHer"
          description="Building elegant, scalable, and modern web experiences."
          links={[
            { label: "Home", href: "/" },
            { label: "Docs", href: "/docs" },
            { label: "About", href: "/about" },
          ]}
          secondaryLinks={[
            { label: "Privacy Policy", href: "/privacy" },
            { label: "Terms of Service", href: "/terms" },
          ]}
        />
      )}
    </>
  );
}