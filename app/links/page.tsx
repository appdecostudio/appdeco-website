import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { apps } from '@/lib/apps';

export const metadata: Metadata = {
  title: 'Links',
  description: 'Get the App Deco Studio apps on the App Store: Söka, Sift, Classifier, Sunwise, and Ceramispace.',
};

export default function LinksPage() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Subtle radial glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 90% 40% at 50% 0%, rgba(152,122,43,0.14) 0%, transparent 70%)',
        }}
      />
      <div className="relative max-w-md mx-auto px-4 py-12 flex flex-col gap-8">
        <header className="flex flex-col items-center text-center gap-3">
          <Link href="/" aria-label="App Deco Studio home">
            <Image src="/images/logo.png" alt="App Deco Studio" width={114} height={50} loading="eager" className="h-12 w-auto" />
          </Link>
          <p className="text-brand-cream/60 text-sm leading-relaxed">
            Simple, beautiful apps for Apple platforms. Tap one to open it on the App Store.
          </p>
        </header>

        <ul className="flex flex-col gap-3">
          {apps.map((app) => (
            <li key={app.url}>
              <a
                href={app.downloadUrl}
                className="group flex items-center gap-4 p-4 rounded-2xl bg-brand-card border border-brand-gold/10 hover:border-brand-gold/40 active:border-brand-gold/40 transition-colors"
              >
                <div className="w-14 h-14 rounded-[22%] overflow-hidden flex-shrink-0">
                  <Image src={app.iconSrc} alt="" width={56} height={56} loading="eager" className="w-full h-full object-cover" />
                </div>
                <div className="flex flex-col gap-0.5 flex-1 min-w-0">
                  <h2 className="font-semibold text-brand-cream leading-snug group-hover:text-brand-gold-light transition-colors">
                    {app.name}
                  </h2>
                  <p className="text-brand-cream/50 text-sm leading-snug">{app.description}</p>
                </div>
                <span
                  aria-hidden="true"
                  className="text-brand-gold text-lg font-semibold group-hover:text-brand-gold-light transition-colors"
                >
                  →
                </span>
              </a>
            </li>
          ))}
        </ul>

        <footer className="flex flex-col items-center gap-2 text-sm">
          <Link href="/" className="text-brand-cream/50 hover:text-brand-cream transition-colors">
            appdeco.ca
          </Link>
          <a href="https://support.appdeco.ca" className="text-brand-cream/50 hover:text-brand-cream transition-colors">
            Help &amp; support
          </a>
          <a href="mailto:hello@appdeco.ca" className="text-brand-cream/50 hover:text-brand-cream transition-colors">
            hello@appdeco.ca
          </a>
        </footer>
      </div>
    </main>
  );
}
