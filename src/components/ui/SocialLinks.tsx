import { ExternalLink } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '../../lib/utils';

const TONOO_SOCIAL_URLS = {
    youtube:
        (import.meta.env.VITE_SOCIAL_YOUTUBE_URL as string | undefined)?.trim() ||
        'https://www.youtube.com/@tonoo',
    instagram:
        (import.meta.env.VITE_SOCIAL_INSTAGRAM_URL as string | undefined)?.trim() ||
        'https://www.instagram.com/tonoo.app',
    tiktok:
        (import.meta.env.VITE_SOCIAL_TIKTOK_URL as string | undefined)?.trim() ||
        'https://www.tiktok.com/@tonoo',
};

interface SocialLinksProps {
    variant?: 'light' | 'dark';
    compact?: boolean;
    className?: string;
}

function YouTubeIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
    );
}

function InstagramIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
    );
}

function TikTokIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
            <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
        </svg>
    );
}

export function SocialLinks({ variant = 'light', compact = false, className }: SocialLinksProps) {
    const { t } = useTranslation();

    const networks = [
        {
            id: 'youtube',
            name: 'YouTube',
            url: TONOO_SOCIAL_URLS.youtube,
            icon: YouTubeIcon,
            badgeClass: 'bg-[#FF0000] text-white',
            lightBtnClass:
                'bg-white hover:bg-red-50/70 border-gray-200 hover:border-red-200 text-gray-900',
            darkBtnClass:
                'bg-white/10 hover:bg-[#FF0000]/20 border-white/15 hover:border-[#FF0000]/50 text-white',
            subtitle: t('social.youtube_sub', 'Recettes en vidéo'),
        },
        {
            id: 'instagram',
            name: 'Instagram',
            url: TONOO_SOCIAL_URLS.instagram,
            icon: InstagramIcon,
            badgeClass: 'bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white',
            lightBtnClass:
                'bg-white hover:bg-pink-50/70 border-gray-200 hover:border-pink-200 text-gray-900',
            darkBtnClass:
                'bg-white/10 hover:bg-pink-500/20 border-white/15 hover:border-pink-400/50 text-white',
            subtitle: t('social.instagram_sub', 'Coulisses & photos'),
        },
        {
            id: 'tiktok',
            name: 'TikTok',
            url: TONOO_SOCIAL_URLS.tiktok,
            icon: TikTokIcon,
            badgeClass: 'bg-gray-950 text-white ring-1 ring-white/20',
            lightBtnClass:
                'bg-white hover:bg-gray-100 border-gray-200 hover:border-gray-300 text-gray-900',
            darkBtnClass:
                'bg-white/10 hover:bg-white/20 border-white/15 hover:border-white/35 text-white',
            subtitle: t('social.tiktok_sub', 'Astuces express'),
        },
    ];

    return (
        <div className={cn('space-y-2.5', className)}>
            <div className="flex items-center justify-between gap-2">
                <p
                    className={cn(
                        'text-[10px] font-bold uppercase tracking-widest',
                        variant === 'dark' ? 'text-white/60' : 'text-gray-400'
                    )}
                >
                    {t('social.follow_us', 'Suivez Tonoo')}
                </p>
            </div>

            <div className={cn('grid grid-cols-3 gap-2', !compact && 'sm:gap-2.5')}>
                {networks.map((net) => {
                    const Icon = net.icon;
                    return (
                        <a
                            key={net.id}
                            href={net.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={t('social.open_network', { network: net.name })}
                            className={cn(
                                'group flex flex-col items-center justify-center gap-1.5 rounded-2xl border transition-all active:scale-95 text-center',
                                compact ? 'py-2.5 px-2' : 'py-3 px-2.5',
                                variant === 'dark' ? net.darkBtnClass : net.lightBtnClass
                            )}
                        >
                            <span
                                className={cn(
                                    'rounded-xl flex items-center justify-center shadow-sm transition-transform group-hover:scale-110',
                                    compact ? 'w-8 h-8' : 'w-9 h-9',
                                    net.badgeClass
                                )}
                            >
                                <Icon className={compact ? 'w-4 h-4' : 'w-4.5 h-4.5'} />
                            </span>
                            <div className="min-w-0">
                                <span
                                    className={cn(
                                        'inline-flex items-center gap-0.5 font-bold leading-tight',
                                        compact ? 'text-[11px]' : 'text-xs'
                                    )}
                                >
                                    <span>{net.name}</span>
                                    <ExternalLink className="w-2.5 h-2.5 opacity-50 group-hover:opacity-100 transition-opacity shrink-0" />
                                </span>
                                {!compact && (
                                    <span
                                        className={cn(
                                            'block text-[10px] leading-tight mt-0.5 truncate',
                                            variant === 'dark' ? 'text-white/65' : 'text-gray-500'
                                        )}
                                    >
                                        {net.subtitle}
                                    </span>
                                )}
                            </div>
                        </a>
                    );
                })}
            </div>
        </div>
    );
}
