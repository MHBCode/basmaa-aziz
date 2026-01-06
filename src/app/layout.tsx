
import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { FirebaseProvider } from '@/firebase/provider';
import { initializeFirebase } from '@/firebase';
import { FirebaseClientProvider } from '@/firebase/client-provider';

export const metadata: Metadata = {
  title: 'موقع عبد العزيز الجاسم',
  description: 'الموقع الرسمي للكاتب عبد العزيز الجاسم. استكشف القصص والكتب وصفحات التلوين.',
};

const { app, auth, firestore } = initializeFirebase();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Lalezar&family=Harmattan:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body bg-background text-foreground antialiased">
        <FirebaseProvider app={app} auth={auth} firestore={firestore}>
          <FirebaseClientProvider>
            {children}
          </FirebaseClientProvider>
        </FirebaseProvider>
        <Toaster />
      </body>
    </html>
  );
}
