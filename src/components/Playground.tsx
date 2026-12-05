import { useState } from 'react';
import { ArrowRight, Check, Copy, DoorClosed, DoorOpen, ExternalLink, Mail, Volume2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageMeta from './PageMeta';
import bloomBookImg from '../assets/projects/creative experiments/bloombookprev.png';
import { visualCollections } from '../data/visualCollections';
import { useLanguage } from '../context/LanguageContext';

const CHIME_SNIPPET = `const ctx = new AudioContext();
[261.63, 329.63, 392.0].forEach((freq, i) => {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.08, ctx.currentTime + i * 0.08);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.1);
  osc.connect(gain).connect(ctx.destination);
  osc.start(ctx.currentTime + i * 0.08);
  osc.stop(ctx.currentTime + 1.2);
});`;

const TOKEN_SNIPPET = `:root {
  --portfolio-navy: #002d69;
  --portfolio-cloud: #bfe4ff;
  --portfolio-sky: #f4f9ff;
}`;

interface DoorItem {
  id: string;
  number: string;
  title: string;
  titleAr: string;
  teaser: string;
  teaserAr: string;
  access: 'free' | 'paid-soon';
}

const DOORS: DoorItem[] = [
  {
    id: 'bloombook',
    number: '01',
    title: 'BloomBook 3D',
    titleAr: 'BloomBook ثلاثي الأبعاد',
    teaser: 'Interactive 3D scrapbook gift card',
    teaserAr: 'بطاقة إهداء تفاعلية ثلاثية الأبعاد',
    access: 'free',
  },
  {
    id: 'chime',
    number: '02',
    title: 'C-Major Focus Chime',
    titleAr: 'نغمة تركيز دو الكبيرة',
    teaser: 'Zero-dependency Web Audio timer sound',
    teaserAr: 'نغمة مؤقت بدون ملفات صوتية خارجية',
    access: 'free',
  },
  {
    id: 'tokens',
    number: '03',
    title: 'Cloud Palette Tokens',
    titleAr: 'ألوان السحاب والبحرية',
    teaser: 'The navy, white, and sky CSS variables',
    teaserAr: 'متغيرات الألوان المستخدمة في هذا الموقع',
    access: 'free',
  },
  {
    id: 'planner',
    number: '04',
    title: 'Study Planner & Sticker Pack',
    titleAr: 'مخطط مذاكرة وحزمة ملصقات',
    teaser: 'Printable daily pages and original characters',
    teaserAr: 'صفحات يومية للطباعة وملصقات بشخصيات أصلية',
    access: 'paid-soon',
  },
];

export default function Playground() {
  const { isRTL, t } = useLanguage();
  const [openDoors, setOpenDoors] = useState<Record<string, boolean>>({});
  const [statusMessage, setStatusMessage] = useState('');

  const charactersCover =
    visualCollections.find(collection => collection.id === 'character-digital-illustration')?.cover ?? bloomBookImg;
  const editorialCover =
    visualCollections.find(collection => collection.id === 'editorial-magazine-design')?.cover ?? bloomBookImg;

  const toggleDoor = (id: string) => {
    setOpenDoors(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const playChime = () => {
    if (typeof window === 'undefined') return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) {
      setStatusMessage(t('Web Audio is not supported in this browser.', 'متصفحك لا يدعم Web Audio.'));
      return;
    }
    try {
      const ctx = new AudioCtx();
      [261.63, 329.63, 392.0].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.08, ctx.currentTime + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.1);
        osc.connect(gain).connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.08);
        osc.stop(ctx.currentTime + 1.2);
      });
      setStatusMessage(t('Played the C-major focus chime.', 'تم تشغيل نغمة دو الكبيرة.'));
    } catch {
      setStatusMessage(t('Could not start audio playback.', 'تعذر تشغيل الصوت.'));
    }
  };

  const copySnippet = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setStatusMessage(label);
    } catch {
      setStatusMessage(t('Could not copy automatically. Select the code text to copy it.', 'تعذر النسخ تلقائياً. يمكنك تحديد النص ونسخه.'));
    }
  };

  return (
    <div className="portfolio-container inner-page tinker-page">
      <PageMeta
        title={t('Tinker · Nadia Hossny', 'تجارب · نادية حسني')}
        description={t(
          'Small things I made because I wanted to see them exist: Little Doors, BloomBook 3D, characters, lettering, and graphic design.',
          'أشياء صغيرة صنعتها لأنني أردت أن أراها موجودة: أبواب صغيرة، وBloomBook ثلاثي الأبعاد، وشخصيات، وتصميم جرافيكي.',
        )}
      />

      <header className="section-heading">
        <h1>{t('Tinker', 'تجارب')}</h1>
        <p>{t('Small things I made because I wanted to see them exist.', 'أشياء صغيرة صنعتها لأنني أردت أن أراها موجودة.')}</p>
      </header>

      <section id="doors" className="case-section" aria-labelledby="doors-title">
        <div className="section-heading">
          <h2 id="doors-title">{t('Little Doors', 'أبواب صغيرة')}</h2>
          <p>
            {t(
              'Open a door to find something I made—a live widget, a code snippet, or a small planner. Free or paid is marked on every door before you click.',
              'افتح باباً لتجد شيئاً صنعته—أداة تفاعلية أو كوداً صغيراً أو مخططاً. يظهر على كل باب إن كان مجانياً أم مدفوعاً قبل النقر.',
            )}
          </p>
        </div>

        <p role="status" aria-live="polite" className="sr-only">
          {statusMessage}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {DOORS.map(door => {
            const isOpen = Boolean(openDoors[door.id]);
            const isPaid = door.access === 'paid-soon';
            return (
              <article
                key={door.id}
                className="rounded-3xl border border-[#dceafa] bg-[#f4f9ff]/60 p-6 flex flex-col justify-between gap-4 transition-colors hover:border-[#b8d8f8]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <span className="text-sm font-bold tracking-wider uppercase text-cta block mb-1">
                      {t(`Door ${door.number}`, `الباب ${door.number}`)}
                    </span>
                    <h3 className="text-xl font-heading font-bold text-headline">{t(door.title, door.titleAr)}</h3>
                    <p className="text-base text-bodytext mt-1">{t(door.teaser, door.teaserAr)}</p>
                  </div>
                  <span
                    className={`shrink-0 inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold border ${
                      isPaid
                        ? 'bg-white text-headline border-headline/20'
                        : 'bg-white text-cta border-[#b8d8f8]'
                    }`}
                  >
                    {isPaid ? t('Paid · Soon', 'مدفوع · قريباً') : t('Free', 'مجاني')}
                  </span>
                </div>

                <div>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`door-panel-${door.id}`}
                    onClick={() => toggleDoor(door.id)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-headline/15 text-headline font-heading font-semibold text-base hover:border-cta hover:text-cta transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta cursor-pointer"
                  >
                    {isOpen ? <DoorOpen size={18} aria-hidden="true" /> : <DoorClosed size={18} aria-hidden="true" />}
                    <span>{isOpen ? t('Close door', 'أغلق الباب') : t('Open door', 'افتح الباب')}</span>
                  </button>
                </div>

                {isOpen && (
                  <div
                    id={`door-panel-${door.id}`}
                    className="rounded-2xl bg-white border border-[#e1eefb] p-4 space-y-3"
                  >
                    {door.id === 'bloombook' && (
                      <>
                        <img
                          src={bloomBookImg}
                          alt={t('BloomBook 3D interactive scrapbook preview', 'معاينة BloomBook ثلاثي الأبعاد')}
                          className="w-full h-44 object-cover rounded-xl border border-[#e6f0fa]"
                          loading="lazy"
                        />
                        <p className="text-base text-bodytext">
                          {t(
                            'A customizable 3D page-turning gift book with JSON import/export.',
                            'كتاب إهداء تفاعلي ثلاثي الأبعاد بصفحات قابلة للتقليب وتخصيص المحتوى عبر JSON.',
                          )}
                        </p>
                        <a
                          href="https://my-bloom-gift.vercel.app/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-link"
                        >
                          {t('Open BloomBook 3D', 'افتح BloomBook ثلاثي الأبعاد')}
                          <ExternalLink size={15} aria-hidden="true" />
                        </a>
                      </>
                    )}

                    {door.id === 'chime' && (
                      <>
                        <p className="text-base text-bodytext">
                          {t(
                            'A gentle C-major triad synthesized in code—the same chime I built for AuraLeaf.',
                            'نغمة دو كبيرة تُولّد برمجياً بالكود—النغمة نفسها التي صممتها في AuraLeaf.',
                          )}
                        </p>
                        <div className="flex flex-wrap gap-3">
                          <button
                            type="button"
                            onClick={playChime}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-headline text-white text-base font-heading font-semibold hover:bg-headline/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta cursor-pointer"
                          >
                            <Volume2 size={16} aria-hidden="true" />
                            <span>{t('Play chime', 'شغّل النغمة')}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => copySnippet(CHIME_SNIPPET, t('Copied Web Audio snippet.', 'تم نسخ كود الصوت.'))}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#f4f9ff] border border-[#cfe3f7] text-headline text-base font-heading font-semibold hover:border-cta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta cursor-pointer"
                          >
                            <Copy size={15} aria-hidden="true" />
                            <span>{t('Copy snippet', 'انسخ الكود')}</span>
                          </button>
                        </div>
                        <pre dir="ltr" className="text-sm bg-[#f4f9ff] p-3 rounded-xl overflow-x-auto text-headline border border-[#e6f0fa]">
                          <code>{CHIME_SNIPPET}</code>
                        </pre>
                      </>
                    )}

                    {door.id === 'tokens' && (
                      <>
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="inline-flex items-center gap-2 text-sm font-medium text-headline">
                            <span className="w-6 h-6 rounded-full bg-headline inline-block border border-headline/15" aria-hidden="true" />
                            <span dir="ltr">#002D69</span>
                          </span>
                          <span className="inline-flex items-center gap-2 text-sm font-medium text-headline">
                            <span className="w-6 h-6 rounded-full bg-[#BFE4FF] inline-block border border-headline/15" aria-hidden="true" />
                            <span dir="ltr">#BFE4FF</span>
                          </span>
                          <span className="inline-flex items-center gap-2 text-sm font-medium text-headline">
                            <span className="w-6 h-6 rounded-full bg-[#F4F9FF] inline-block border border-headline/15" aria-hidden="true" />
                            <span dir="ltr">#F4F9FF</span>
                          </span>
                        </div>
                        <pre dir="ltr" className="text-sm bg-[#f4f9ff] p-3 rounded-xl overflow-x-auto text-headline border border-[#e6f0fa]">
                          <code>{TOKEN_SNIPPET}</code>
                        </pre>
                        <button
                          type="button"
                          onClick={() => copySnippet(TOKEN_SNIPPET, t('Copied CSS color tokens.', 'تم نسخ متغيرات الألوان.'))}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#f4f9ff] border border-[#cfe3f7] text-headline text-base font-heading font-semibold hover:border-cta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta cursor-pointer"
                        >
                          <Check size={15} aria-hidden="true" />
                          <span>{t('Copy CSS tokens', 'انسخ المتغيرات')}</span>
                        </button>
                      </>
                    )}

                    {door.id === 'planner' && (
                      <p className="text-base text-bodytext">
                        {t(
                          'Finishing the printable daily pages and original character stickers before opening this door.',
                          'أنهي حالياً صفحات المخطط اليومي القابلة للطباعة وملصقات الشخصيات الأصلية قبل فتح هذا الباب.',
                        )}
                      </p>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <section className="case-section" aria-labelledby="tinker-made-title">
        <div className="section-heading">
          <h2 id="tinker-made-title">{t('Characters, lettering & builds', 'شخصيات وحروف وتجارب')}</h2>
          <p>{t('Playful experiments, custom characters, and editorial spreads.', 'تجارب مرحة وشخصيات مرسومة وتنسيقات مطبوعة.')}</p>
        </div>

        <div className="visual-preview-grid">
          <a href="https://my-bloom-gift.vercel.app/" target="_blank" rel="noopener noreferrer">
            <span className="home-visual-frame">
              <img src={bloomBookImg} alt={t('BloomBook 3D Scrapbook', 'BloomBook ثلاثي الأبعاد')} loading="lazy" />
            </span>
            <h3>BloomBook 3D</h3>
            <p>{t('Interactive 3D keepsake book built to customize and share.', 'كتاب تذكاري ثلاثي الأبعاد قابل للتخصيص والمشاركة.')}</p>
            <span className="text-link">
              {t('Open live build', 'افتح التطبيق الحي')}
              <ExternalLink size={15} aria-hidden="true" />
            </span>
          </a>

          <Link to="/visuals?collection=character-digital-illustration">
            <span className="home-visual-frame">
              <img src={charactersCover} alt={t('Characters & Digital Illustration', 'الشخصيات والرسوم الرقمية')} loading="lazy" />
            </span>
            <h3>{t('Characters & illustration', 'الشخصيات والرسوم الرقمية')}</h3>
            <p>{t('Original character poses, expressions, and hand-drawn sketches.', 'شخصيات أصلية بتعابير ووضعيات متنوعة ورسومات يدوية.')}</p>
            <span className="text-link">
              {t('View characters', 'شاهد الشخصيات')}
              <ArrowRight size={16} aria-hidden="true" className={isRTL ? 'rotate-180' : ''} />
            </span>
          </Link>

          <Link to="/visuals?collection=editorial-magazine-design">
            <span className="home-visual-frame">
              <img src={editorialCover} alt={t('Magazine covers & editorial lettering', 'أغلفة المجلات وتنسيق النصوص')} loading="lazy" />
            </span>
            <h3>{t('Covers & editorial spreads', 'الأغلفة وتصميم الصفحات')}</h3>
            <p>{t('Magazine covers, custom headlines, and bilingual spreads.', 'أغلفة مجلات وعناوين مخصصة وصفحات عربية وإنجليزية.')}</p>
            <span className="text-link">
              {t('View spreads', 'شاهد الصفحات')}
              <ArrowRight size={16} aria-hidden="true" className={isRTL ? 'rotate-180' : ''} />
            </span>
          </Link>
        </div>
      </section>

      <section className="case-section" aria-labelledby="tinker-gallery-title">
        <div className="rounded-3xl border border-[#dceafa] bg-gradient-to-br from-[#f4f9ff] to-white p-7 md:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 id="tinker-gallery-title" className="text-2xl font-heading font-bold text-headline mb-2">
              {t('Graphic design gallery', 'معرض التصميم الجرافيكي')}
            </h2>
            <p className="text-base text-bodytext">
              {t(
                'Browse all 7 collections (92 pieces) covering social campaigns, print banners, magazine spreads, slide decks, and illustrations.',
                'تصفح المجموعات السبع كاملة (٩٢ عملاً) من حملات التواصل والمطبوعات والمجلات والعروض التقديمية والرسوم.',
              )}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link to="/visuals" className="button-primary">
              {t('Open graphic design gallery', 'افتح معرض الجرافيك')}
              <ArrowRight size={16} aria-hidden="true" className={isRTL ? 'rotate-180' : ''} />
            </Link>
            <a
              href="mailto:nadiahossny.design@gmail.com?subject=Tinker%20note"
              className="button-secondary"
            >
              <Mail size={16} aria-hidden="true" />
              <span>{t('Say hi', 'أرسل رسالة')}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
