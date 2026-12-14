import './globals.css';

export const metadata = {
  title: 'ระบบบริหารจัดการการลาเรียนออนไลน์ | BUU Take A Leave',
  description: 'ระบบบริหารจัดการการลาเรียนออนไลน์ มหาวิทยาลัยบูรพา',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'BUU Leave',
  },
  icons: {
    icon: '/icons/icon-192.png',
    apple: [
      { url: '/icons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  openGraph: {
    title: 'ระบบบริหารจัดการการลาเรียนออนไลน์ | BUU Take A Leave',
    description: 'ระบบบริหารจัดการการลาเรียนออนไลน์ มหาวิทยาลัยบูรพา',
    siteName: 'BUU Take A Leave',
    locale: 'th_TH',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'ระบบบริหารจัดการการลาเรียนออนไลน์ | BUU Take A Leave',
    description: 'ระบบบริหารจัดการการลาเรียนออนไลน์ มหาวิทยาลัยบูรพา',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#090d16' },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="th" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Dancing+Script:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Prompt:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');var isDark=t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(isDark){document.documentElement.classList.add('dark');document.documentElement.classList.remove('light');}else{document.documentElement.classList.remove('dark');document.documentElement.classList.add('light');}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="bg-neutral-50 dark:bg-slate-950 text-neutral-900 dark:text-neutral-100 antialiased selection:bg-amber-100 selection:text-amber-900 transition-colors duration-150">
        {children}
      </body>
    </html>
  );
}
