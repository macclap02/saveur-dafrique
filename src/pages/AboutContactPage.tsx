import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ArrowLeft,
    Mail,
    Send,
    CheckCircle2,
    ShieldAlert,
    Store,
    Lock,
    Scale,
    ChevronDown,
    Globe2,
    Leaf,
    Sparkles,
    Copy,
    Check,
    ExternalLink,
    Loader2,
    MessageSquare,
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useAuth } from '../context/AuthContext';
import { useLocalizedRecipes } from '../lib/localizedData';
import { partners } from '../data/partners';
import {
    TONOO_CONTACT_EMAIL,
    isWeb3FormsConfigured,
    submitTonooMessage,
} from '../lib/contactService';
import { SocialLinks } from '../components/ui/SocialLinks';

type ContactTopic = 'feedback' | 'recipe' | 'partner' | 'other';
type LegalSectionId = 'allergens' | 'partners' | 'privacy' | 'copyright';

export function AboutContactPage() {
    const { t } = useTranslation();
    const { user } = useAuth();
    const localizedRecipes = useLocalizedRecipes();
    const [searchParams] = useSearchParams();

    const [topic, setTopic] = useState<ContactTopic>('feedback');
    const [senderName, setSenderName] = useState(user?.name || '');
    const [senderEmail, setSenderEmail] = useState(user?.email || '');
    const [message, setMessage] = useState('');
    const [isSending, setIsSending] = useState(false);
    const [submittedResult, setSubmittedResult] = useState<{
        deliveredVia: 'web3forms' | 'mailto_fallback';
        mailtoUrl: string;
    } | null>(null);
    const [copiedEmail, setCopiedEmail] = useState(false);

    const [openLegal, setOpenLegal] = useState<LegalSectionId | null>(() => {
        const section = searchParams.get('section');
        return section === 'legal' ? 'allergens' : null;
    });

    useEffect(() => {
        const section = searchParams.get('section');
        if (section === 'contact') {
            document.getElementById('tonoo-contact')?.scrollIntoView({ behavior: 'smooth' });
        } else if (section === 'legal') {
            setOpenLegal('allergens');
            document.getElementById('tonoo-legal')?.scrollIntoView({ behavior: 'smooth' });
        }
    }, [searchParams]);

    const topics: { id: ContactTopic; label: string; emoji: string }[] = [
        { id: 'feedback', label: t('about.topic_feedback'), emoji: '💬' },
        { id: 'recipe', label: t('about.topic_recipe'), emoji: '🍲' },
        { id: 'partner', label: t('about.topic_partner'), emoji: '🏪' },
        { id: 'other', label: t('about.topic_other'), emoji: '🤝' },
    ];

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(TONOO_CONTACT_EMAIL);
            setCopiedEmail(true);
            setTimeout(() => setCopiedEmail(false), 2200);
        } catch {
            // ignore
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!message.trim()) return;
        setIsSending(true);
        const topicLabel = topics.find((item) => item.id === topic)?.label || topic;
        const result = await submitTonooMessage({
            category: topic === 'partner' ? 'partner_pro' : 'contact',
            subject: `[Tonoo • ${topicLabel}] ${senderName.trim() || 'Message utilisateur'}`,
            senderName: senderName.trim() || undefined,
            senderEmail: senderEmail.trim() || undefined,
            message: message.trim(),
            metadata: {
                Sujet: topicLabel,
            },
        });
        setIsSending(false);
        setSubmittedResult({
            deliveredVia: result.deliveredVia,
            mailtoUrl: result.mailtoUrl,
        });
    };

    const handleResetForm = () => {
        setSubmittedResult(null);
        setMessage('');
    };

    const legalItems: {
        id: LegalSectionId;
        title: string;
        icon: typeof ShieldAlert;
        iconBg: string;
        iconColor: string;
        paragraphs: string[];
    }[] = [
        {
            id: 'allergens',
            title: t('about.legal_allergens_title'),
            icon: ShieldAlert,
            iconBg: 'bg-amber-50',
            iconColor: 'text-amber-600',
            paragraphs: [
                t('about.legal_allergens_p1'),
                t('about.legal_allergens_p2'),
                t('about.legal_allergens_p3'),
            ],
        },
        {
            id: 'partners',
            title: t('about.legal_partners_title'),
            icon: Store,
            iconBg: 'bg-orange-50',
            iconColor: 'text-primary',
            paragraphs: [
                t('about.legal_partners_p1'),
                t('about.legal_partners_p2'),
                t('about.legal_partners_p3'),
            ],
        },
        {
            id: 'privacy',
            title: t('about.legal_privacy_title'),
            icon: Lock,
            iconBg: 'bg-emerald-50',
            iconColor: 'text-emerald-600',
            paragraphs: [
                t('about.legal_privacy_p1'),
                t('about.legal_privacy_p2'),
            ],
        },
        {
            id: 'copyright',
            title: t('about.legal_copyright_title'),
            icon: Scale,
            iconBg: 'bg-blue-50',
            iconColor: 'text-blue-600',
            paragraphs: [
                t('about.legal_copyright_p1'),
                t('about.legal_copyright_p2'),
            ],
        },
    ];

    return (
        <div className="min-h-screen bg-gray-50/50 pb-32">
            {/* Compact Top Header */}
            <header className="bg-white border-b border-gray-100 px-5 sm:px-6 pt-5 pb-4 sticky top-0 z-30 backdrop-blur-md bg-white/95">
                <div className="max-w-2xl mx-auto flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                        <Link
                            to="/profile"
                            className="p-2.5 rounded-2xl bg-gray-100 hover:bg-gray-200 text-gray-800 transition-colors shrink-0"
                            aria-label={t('common.back')}
                        >
                            <ArrowLeft className="w-4 h-4" />
                        </Link>
                        <div className="min-w-0">
                            <h1 className="text-lg sm:text-xl font-serif font-black text-gray-900 leading-tight break-words">
                                {t('about.page_title')}
                            </h1>
                            <p className="text-[11px] text-gray-500 leading-snug">
                                {t('about.page_subtitle')}
                            </p>
                        </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-orange-50 border border-orange-200 text-primary text-[10px] font-black uppercase tracking-wider shrink-0">
                        Tonoo v1.5
                    </span>
                </div>
            </header>

            <div className="max-w-2xl mx-auto px-5 sm:px-6 pt-6 space-y-8">
                {/* SECTION 1 — PRESENTATION & MISSION */}
                <section className="bg-gray-900 text-white rounded-[2rem] p-6 sm:p-7 relative overflow-hidden shadow-lg">
                    <div className="absolute -top-16 -right-16 w-48 h-48 bg-primary/25 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute -bottom-16 -left-16 w-40 h-40 bg-amber-400/15 rounded-full blur-3xl pointer-events-none" />

                    <div className="relative z-10 space-y-4">
                        <div className="flex items-center gap-3.5">
                            <img
                                src="/tonoo-icon.png"
                                alt="Tonoo"
                                className="w-14 h-14 rounded-2xl object-cover shadow-md border border-white/15 shrink-0"
                            />
                            <div>
                                <span className="inline-block text-[10px] font-black uppercase tracking-widest text-amber-300 mb-0.5">
                                    {t('about.brand_eyebrow')}
                                </span>
                                <h2 className="text-2xl font-serif font-black leading-tight">
                                    {t('about.hero_title')}
                                </h2>
                            </div>
                        </div>

                        <p className="text-sm text-white/85 leading-relaxed break-words">
                            {t('about.story_text')}
                        </p>

                        {/* 3 Mission Pillars */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
                            <div className="p-3.5 rounded-2xl bg-white/10 border border-white/10 space-y-1">
                                <Globe2 className="w-4 h-4 text-amber-300" />
                                <p className="text-xs font-bold text-white">{t('about.pillar_1_title')}</p>
                                <p className="text-[11px] text-white/75 leading-relaxed break-words">
                                    {t('about.pillar_1_desc')}
                                </p>
                            </div>
                            <div className="p-3.5 rounded-2xl bg-white/10 border border-white/10 space-y-1">
                                <Leaf className="w-4 h-4 text-emerald-300" />
                                <p className="text-xs font-bold text-white">{t('about.pillar_2_title')}</p>
                                <p className="text-[11px] text-white/75 leading-relaxed break-words">
                                    {t('about.pillar_2_desc')}
                                </p>
                            </div>
                            <div className="p-3.5 rounded-2xl bg-white/10 border border-white/10 space-y-1">
                                <Sparkles className="w-4 h-4 text-orange-300" />
                                <p className="text-xs font-bold text-white">{t('about.pillar_3_title')}</p>
                                <p className="text-[11px] text-white/75 leading-relaxed break-words">
                                    {t('about.pillar_3_desc')}
                                </p>
                            </div>
                        </div>

                        {/* Live Key Figures */}
                        <div className="grid grid-cols-4 gap-2 pt-2 border-t border-white/10 text-center">
                            <div>
                                <p className="text-lg font-serif font-black text-amber-300">{localizedRecipes.length}</p>
                                <p className="text-[10px] text-white/70 font-semibold">{t('about.kpi_recipes')}</p>
                            </div>
                            <div>
                                <p className="text-lg font-serif font-black text-amber-300">5</p>
                                <p className="text-[10px] text-white/70 font-semibold">{t('about.kpi_regions')}</p>
                            </div>
                            <div>
                                <p className="text-lg font-serif font-black text-amber-300">{partners.length}</p>
                                <p className="text-[10px] text-white/70 font-semibold">{t('about.kpi_places')}</p>
                            </div>
                            <div>
                                <p className="text-lg font-serif font-black text-amber-300">3</p>
                                <p className="text-[10px] text-white/70 font-semibold">{t('about.kpi_langs')}</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* SOCIAL NETWORKS CARD (YouTube, Instagram, TikTok) */}
                <section className="bg-white rounded-[2rem] p-5 sm:p-6 border border-gray-100 shadow-sm">
                    <div className="mb-3">
                        <h2 className="text-lg font-serif font-bold text-gray-900">
                            {t('social.section_title', 'Rejoignez la communauté Tonoo')}
                        </h2>
                        <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                            {t('social.section_sub', 'Recettes filmées, astuces cuisine et découvertes culturelles sur nos réseaux :')}
                        </p>
                    </div>
                    <SocialLinks variant="light" />
                </section>

                {/* SECTION 2 — CONTACT FORM (Web3Forms + Direct Brand Email) */}
                <section id="tonoo-contact" className="bg-white rounded-[2rem] p-6 border border-gray-100 shadow-sm space-y-5">
                    <div className="flex items-start justify-between gap-3">
                        <div>
                            <div className="flex items-center gap-2">
                                <MessageSquare className="w-5 h-5 text-primary" />
                                <h2 className="text-xl font-serif font-bold text-gray-900">
                                    {t('about.contact_title')}
                                </h2>
                            </div>
                            <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                                {t('about.contact_sub')}
                            </p>
                        </div>
                    </div>

                    {/* Direct Brand Email Bar */}
                    <div className="p-3.5 rounded-2xl bg-orange-50/70 border border-orange-200/70 flex flex-wrap items-center justify-between gap-2.5">
                        <div className="flex items-center gap-2.5 min-w-0">
                            <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                                <Mail className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                                <p className="text-[10px] font-bold uppercase tracking-wider text-orange-900/70">
                                    {t('about.direct_email_label')}
                                </p>
                                <a
                                    href={`mailto:${TONOO_CONTACT_EMAIL}`}
                                    className="text-xs sm:text-sm font-bold text-gray-900 hover:text-primary break-all"
                                >
                                    {TONOO_CONTACT_EMAIL}
                                </a>
                            </div>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                            <button
                                type="button"
                                onClick={handleCopyEmail}
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white hover:bg-orange-100/70 border border-orange-200 text-xs font-bold text-gray-800 transition-colors"
                            >
                                {copiedEmail ? (
                                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                                ) : (
                                    <Copy className="w-3.5 h-3.5 text-primary" />
                                )}
                                <span>{copiedEmail ? t('common.copied') : t('common.copy')}</span>
                            </button>
                            <a
                                href={`mailto:${TONOO_CONTACT_EMAIL}?subject=${encodeURIComponent('[Tonoo] Contact')}`}
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-gray-900 hover:bg-gray-800 text-white text-xs font-bold transition-colors"
                            >
                                <ExternalLink className="w-3.5 h-3.5" />
                                <span>{t('about.open_mail_btn')}</span>
                            </a>
                        </div>
                    </div>

                    {submittedResult ? (
                        <div className="p-5 rounded-3xl bg-emerald-50/70 border border-emerald-200 text-center space-y-3">
                            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                                <CheckCircle2 className="w-7 h-7" />
                            </div>
                            <h3 className="text-base font-serif font-bold text-gray-900">
                                {submittedResult.deliveredVia === 'web3forms'
                                    ? t('about.sent_title')
                                    : t('about.mailto_ready_title')}
                            </h3>
                            <p className="text-xs text-gray-600 leading-relaxed max-w-sm mx-auto">
                                {submittedResult.deliveredVia === 'web3forms'
                                    ? t('about.sent_desc')
                                    : t('about.mailto_ready_desc', { email: TONOO_CONTACT_EMAIL })}
                            </p>
                            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                                {submittedResult.deliveredVia === 'mailto_fallback' && (
                                    <a
                                        href={submittedResult.mailtoUrl}
                                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary hover:bg-orange-600 text-white text-xs font-bold shadow-sm transition-colors"
                                    >
                                        <Mail className="w-4 h-4" />
                                        {t('about.send_via_mail_app')}
                                    </a>
                                )}
                                <button
                                    type="button"
                                    onClick={handleResetForm}
                                    className="px-4 py-2.5 rounded-xl bg-white border border-gray-200 text-gray-700 text-xs font-bold hover:bg-gray-50 transition-colors"
                                >
                                    {t('about.new_message_btn')}
                                </button>
                            </div>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* Topic Selector */}
                            <div>
                                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2">
                                    {t('about.topic_label')}
                                </label>
                                <div className="grid grid-cols-2 gap-2">
                                    {topics.map((item) => {
                                        const active = topic === item.id;
                                        return (
                                            <button
                                                key={item.id}
                                                type="button"
                                                onClick={() => setTopic(item.id)}
                                                className={cn(
                                                    'flex items-center gap-2 p-2.5 rounded-xl border text-left text-xs font-bold transition-all',
                                                    active
                                                        ? 'bg-orange-50 border-primary text-primary shadow-2xs'
                                                        : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-white'
                                                )}
                                            >
                                                <span className="text-base leading-none shrink-0">{item.emoji}</span>
                                                <span className="leading-snug break-words">{item.label}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-xs font-bold text-gray-700 mb-1">
                                        {t('about.field_name')}
                                    </label>
                                    <input
                                        type="text"
                                        value={senderName}
                                        onChange={(e) => setSenderName(e.target.value)}
                                        placeholder={t('about.field_name_placeholder')}
                                        className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:border-primary focus:bg-white transition-colors"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-700 mb-1">
                                        {t('about.field_email')}
                                    </label>
                                    <input
                                        type="email"
                                        required
                                        value={senderEmail}
                                        onChange={(e) => setSenderEmail(e.target.value)}
                                        placeholder={t('about.field_email_placeholder')}
                                        className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:border-primary focus:bg-white transition-colors"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-700 mb-1">
                                    {t('about.field_message')}
                                </label>
                                <textarea
                                    required
                                    rows={4}
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    placeholder={t('about.field_message_placeholder')}
                                    className="w-full px-3.5 py-3 rounded-xl bg-gray-50 border border-gray-200 text-sm leading-relaxed focus:outline-none focus:border-primary focus:bg-white transition-colors resize-none"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isSending || !message.trim()}
                                className="w-full py-3.5 px-4 rounded-2xl bg-primary hover:bg-orange-600 disabled:opacity-50 text-white text-sm font-bold flex items-center justify-center gap-2 shadow-md shadow-primary/20 active:scale-98 transition-all"
                            >
                                {isSending ? (
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                ) : (
                                    <Send className="w-4 h-4" />
                                )}
                                <span>
                                    {isWeb3FormsConfigured()
                                        ? t('about.submit_direct_btn')
                                        : t('about.submit_prepare_btn')}
                                </span>
                            </button>
                        </form>
                    )}
                </section>

                {/* SECTION 3 — DISCLAIMERS, ALLERGENS & LEGAL MENTIONS (Collapsible Accordions) */}
                <section id="tonoo-legal" className="space-y-3">
                    <div className="px-1">
                        <h2 className="text-lg font-serif font-bold text-gray-900">
                            {t('about.legal_section_title')}
                        </h2>
                        <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                            {t('about.legal_section_sub')}
                        </p>
                    </div>

                    <div className="space-y-2.5">
                        {legalItems.map((item) => {
                            const Icon = item.icon;
                            const isOpen = openLegal === item.id;
                            return (
                                <div
                                    key={item.id}
                                    className="bg-white rounded-2xl border border-gray-100 shadow-2xs overflow-hidden"
                                >
                                    <button
                                        type="button"
                                        aria-expanded={isOpen}
                                        onClick={() => setOpenLegal(isOpen ? null : item.id)}
                                        className="w-full p-4 flex items-center justify-between gap-3 text-left hover:bg-gray-50/70 transition-colors"
                                    >
                                        <div className="flex items-center gap-3 min-w-0">
                                            <div
                                                className={cn(
                                                    'w-9 h-9 rounded-xl flex items-center justify-center shrink-0',
                                                    item.iconBg,
                                                    item.iconColor
                                                )}
                                            >
                                                <Icon className="w-4 h-4" />
                                            </div>
                                            <span className="text-sm font-serif font-bold text-gray-900 leading-snug break-words">
                                                {item.title}
                                            </span>
                                        </div>
                                        <ChevronDown
                                            className={cn(
                                                'w-4 h-4 text-gray-400 shrink-0 transition-transform duration-200',
                                                isOpen && 'rotate-180 text-primary'
                                            )}
                                        />
                                    </button>

                                    <AnimatePresence initial={false}>
                                        {isOpen && (
                                            <motion.div
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: 'auto' }}
                                                exit={{ opacity: 0, height: 0 }}
                                                transition={{ duration: 0.2 }}
                                                className="overflow-hidden"
                                            >
                                                <div className="px-4 pb-4 pt-1 border-t border-gray-100 space-y-2.5">
                                                    {item.paragraphs.map((paragraph, idx) => (
                                                        <p
                                                            key={idx}
                                                            className="text-xs sm:text-sm text-gray-600 leading-relaxed break-words"
                                                        >
                                                            {paragraph}
                                                        </p>
                                                    ))}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            );
                        })}
                    </div>

                    <p className="text-center text-[11px] text-gray-400 pt-2">
                        © {new Date().getFullYear()} Tonoo — {t('about.footer_tagline')}
                    </p>
                </section>
            </div>
        </div>
    );
}
