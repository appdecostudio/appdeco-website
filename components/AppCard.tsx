import Image from 'next/image';
import type { AppLink } from '@/lib/apps';

interface AppCardProps {
  name: string;
  description: string;
  url: string;
  iconSrc?: string;
  links?: AppLink[];
}

export default function AppCard({ name, description, url, iconSrc, links }: AppCardProps) {
  return (
    <div
      className="group relative flex flex-col gap-4 p-6 rounded-2xl bg-brand-card border border-brand-gold/10 hover:border-brand-gold/40 transition-all duration-200"
    >
      <div className="w-20 h-20 rounded-[22%] overflow-hidden flex-shrink-0">
        {iconSrc ? (
          <Image src={iconSrc} alt={name} width={80} height={80} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-brand-gold to-brand-gold-light opacity-60" />
        )}
      </div>

      <div className="flex flex-col gap-1 flex-1">
        <h3 className="font-semibold text-brand-cream text-lg leading-snug group-hover:text-brand-gold-light transition-colors">
          {/* Covers the whole card, so a click anywhere but the extra links opens the app's site */}
          <a href={url} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0 after:rounded-2xl">
            {name}
          </a>
        </h3>
        <p className="text-brand-cream/50 text-sm leading-relaxed">{description}</p>
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
        <span
          aria-hidden="true"
          className="text-brand-gold font-semibold group-hover:text-brand-gold-light transition-colors"
        >
          View app →
        </span>
        {links?.map((link) => (
          <a
            key={link.url}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 text-brand-cream/50 hover:text-brand-cream transition-colors"
          >
            {link.label}
          </a>
        ))}
      </div>
    </div>
  );
}
