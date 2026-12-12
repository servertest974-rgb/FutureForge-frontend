import { Inter, Noto_Sans_Devanagari } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/context/LanguageContext';
import { ThemeProvider } from '@/context/ThemeContext';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-inter',
  display: 'swap',
});

const devanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari', 'latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-devanagari',
  display: 'swap',
});

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('fff_theme');if(t==='dark'){var r=document.documentElement;r.classList.add('dark');r.setAttribute('data-theme','dark');r.style.colorScheme='dark';}}catch(e){}})();`;

export const metadata = {
  title: 'फ्यूचर फोर्ज| भविष्य बनता है , बनाया भी जाता है।',
  description:
    'श्री हरिओम वर्मा जी की पहल — युवा शिक्षा, कौशल विकास, रोजगार, महिला सशक्तिकरण एवं ग्रामीण विकास के लिए फ्यूचर फोर्ज।',
};

export default function RootLayout({ children }) {
  return (
    <html lang="hi" suppressHydrationWarning className={`${inter.variable} ${devanagari.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#F4F7FA] text-slate-900 dark:bg-[#0B1220] dark:text-slate-100 antialiased transition-colors duration-200"
      >
        <ThemeProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
