import './globals.css';
import Script from 'next/script';
import ClientEffects from './components/ClientEffects';
import { CartProvider } from './components/CartContext';
import { AuthProvider } from './components/AuthContext';

const MIDTRANS_CLIENT_KEY = process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY || '';
const MIDTRANS_IS_PRODUCTION = process.env.NEXT_PUBLIC_MIDTRANS_IS_PRODUCTION === 'true';
const SNAP_SRC = MIDTRANS_IS_PRODUCTION
  ? 'https://app.midtrans.com/snap/snap.js'
  : 'https://app.sandbox.midtrans.com/snap/snap.js';

export const metadata = {
  title: 'Semar Chamber & Choir — A Living Orchestra',
  description: 'The single digital home for Semar Chamber & Choir. Discover upcoming concerts, browse past performances, and begin a collaboration.',
  keywords: 'orchestra, classical music, concert, chamber music, choir, Yogyakarta, Indonesia',
  openGraph: {
    title: 'Semar Chamber & Choir — A Living Orchestra',
    description: 'Discover upcoming programs, meet our musicians, and begin a collaboration.',
    type: 'website',
    locale: 'en_US',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script src="https://mcp.figma.com/mcp/html-to-design/capture.js" async></script>
        {MIDTRANS_CLIENT_KEY ? (
          <Script
            src={SNAP_SRC}
            data-client-key={MIDTRANS_CLIENT_KEY}
            strategy="afterInteractive"
          />
        ) : null}
      </head>
      <body>
        <AuthProvider>
          <CartProvider>
            <ClientEffects />
            <div className="grain" />
            <div className="cursor-ring" id="cursorRing" />
            <div className="cursor-dot" id="cursorDot" />
            <div id="app">
              {children}
            </div>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
