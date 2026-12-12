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

const DEFAULT_SEO = {
  title: 'फ्यूचर फोर्ज | भविष्य बनता है , बनाया भी जाता है।',
  description:
    'श्री हरिओम वर्मा जी की पहल — युवा शिक्षा, कौशल विकास, रोजगार, महिला सशक्तिकरण एवं ग्रामीण विकास के लिए फ्यूचर फोर्ज।',
  keywords:
    'Future Forge Foundation, Hariom Verma, Youth Empowerment, Rural Development, Skill Development, Employment Opportunities, Career Guidance, Women Empowerment, Digital Education, Viksit Bharat 2047',
  siteUrl: 'https://www.futureforge.in',
  ogImage: '/assets/hero-youth.png',
};

export async function generateMetadata() {
  const apiBase = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000').replace(/\/$/, '');
  let seo = { ...DEFAULT_SEO };
  let verificationCode = '';

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1500);
    const res = await fetch(`${apiBase}/api/site-settings`, {
      next: { revalidate: 300 },
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (res.ok) {
      const data = await res.json();
      const s = data?.settings;
      if (s) {
        seo = {
          title: s.seoTitle || DEFAULT_SEO.title,
          description: s.seoDescription || DEFAULT_SEO.description,
          keywords: s.seoKeywords || DEFAULT_SEO.keywords,
          siteUrl: s.siteUrl || DEFAULT_SEO.siteUrl,
          ogImage: s.ogImage || DEFAULT_SEO.ogImage,
        };
        verificationCode = s.googleVerificationCode || '';
      }
    }
  } catch {
    // Fallback cleanly if API is unavailable during static build
  }

  let safeBase;
  try {
    safeBase = new URL(seo.siteUrl);
  } catch {
    safeBase = new URL(DEFAULT_SEO.siteUrl);
  }

  const meta = {
    metadataBase: safeBase,
    title: {
      default: seo.title,
      template: '%s | Future Forge Foundation',
    },
    description: seo.description,
    keywords: seo.keywords
      .split(',')
      .map((k) => k.trim())
      .filter(Boolean),
    openGraph: {
      type: 'website',
      url: safeBase.toString(),
      siteName: 'Future Forge Foundation',
      title: seo.title,
      description: seo.description,
      images: [
        {
          url: seo.ogImage,
          alt: 'Future Forge Foundation — An Initiative by Shri Hariom Verma',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.title,
      description: seo.description,
      images: [seo.ogImage],
    },
    robots: {
      index: true,
      follow: true,
    },
  };

  if (verificationCode) {
    meta.verification = { google: verificationCode };
  }

  return meta;
}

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
