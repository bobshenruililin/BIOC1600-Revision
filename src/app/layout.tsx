import type { Metadata } from 'next';
import 'katex/dist/katex.min.css';
import './globals.css';
import { Navbar } from '@/components/Navbar';

export const metadata: Metadata = {
  title: 'BIOC1600 Atlas — Visual Revision & Past Paper Studio',
  description:
    'Zero-prerequisite interactive visual revision atlas for HKU BIOC1600 / BBMS1003 Perspectives in Biochemistry, covering all 10 modules, 54 Learning Outcomes, interactive molecular visualizers, inline plain-English glossary, infinite calculation drills, and all 350 verified 2019–2025 past paper MCQs.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=JetBrains+Mono:wght@400;500;600;700&family=Source+Sans+3:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 w-full">{children}</main>
        <footer className="no-print border-t border-[#dcd5c5] bg-[#faf7f0] mt-16">
          <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between text-xs text-[#50686d]">
            <div>
              <span className="font-editorial font-semibold text-[#16333a]">
                BIOC1600 / BBMS1003 Visual Atlas
              </span>{' '}
              · Built from all 2026 HKU lecture decks, Lab 1 &amp; Lab 3 manuals, and 2019–2025 past papers.
            </div>
            <div>
              Model solutions are independently verified for learning — not an official HKU answer key. Progress saves locally in your browser.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
