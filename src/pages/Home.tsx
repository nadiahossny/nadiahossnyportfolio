import { useEffect, useState } from 'react';
import SectionReveal from '../components/SectionReveal';
import { visualCollections } from '../data/visualCollections';
import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta';
import { ArrowRight, Mail } from 'lucide-react';
import { FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { featuredProjects } from '../data/caseStudies';
import { useLanguage } from '../context/LanguageContext';
import ProjectPreview from '../components/ProjectPreview';
import CloudTheatreHero from '../components/CloudTheatreHero';
import Testimonials from '../components/Testimonials';
import bloomBookImg from '../assets/projects/creative experiments/bloombookprev.png';

let entrancePlayed = false;

export default function Home() {
  const [playEntrance] = useState(() => !entrancePlayed);
  useEffect(() => { entrancePlayed = true; }, []);
  const { t, isRTL } = useLanguage();
  const subtitle = t(
    'I design products, then build them. On the side, I tinker.',
    'أصمم المنتجات ثم أبنيها. وفي وقت فراغي، أجرب وأبتكر.',
  );

  const charactersCover =
    visualCollections.find(c => c.id === 'character-digital-illustration')?.cover ?? visualCollections[0].cover;
  const socialCover =
    visualCollections.find(c => c.id === 'social-campaign-design')?.cover ?? visualCollections[0].cover;

  const tinkerHighlights = [
    {
      id: 'doors',
      to: '/tinker#doors',
      image: bloomBookImg,
      title: t('Little Doors & BloomBook', 'أبواب صغيرة وBloomBook'),
      description: t('Small widgets, snippets, and a 3D keepsake book.', 'أدوات صغيرة وأكواد وكتاب ثلاثي الأبعاد.'),
      cta: t('Open Tinker', 'افتح التجارب'),
    },
    {
      id: 'characters',
      to: '/visuals?collection=character-digital-illustration',
      image: charactersCover,
      title: t('Characters & illustration', 'الشخصيات والرسوم'),
      description: t('Original mascots, poses, and hand-drawn sketches.', 'شخصيات أصلية بتعابير متنوعة ورسومات يدوية.'),
      cta: t('View characters', 'شاهد الشخصيات'),
    },
    {
      id: 'gallery',
      to: '/visuals?collection=social-campaign-design',
      image: socialCover,
      title: t('Graphic design gallery', 'معرض التصميم الجرافيكي'),
      description: t('Campaigns, magazine spreads, and print collateral.', 'حملات بصرية وأغلفة مجلات ومطبوعات.'),
      cta: t('Explore gallery', 'استكشف المعرض'),
    },
  ];

  return (
    <div className={`home-page${playEntrance ? ' play-entrance' : ''}`}>
      <PageMeta title={t('Nadia Hossny · Product Designer', 'نادية حسني · مصممة منتجات')} description={subtitle} />
      <CloudTheatreHero />

      <section id="selected-work" className="portfolio-section portfolio-container">
        <SectionReveal>
          <div className="section-heading">
            <h2>{t('Selected work', 'أعمال مختارة')}</h2>
            <p>{t('A study space, a pharmacy system and a task planner.', 'مساحة للمذاكرة، ونظام صيدلية، ومخطط مهام.')}</p>
          </div>
        </SectionReveal>
        <SectionReveal variant="group" stagger>
          <div className="featured-grid">
            {featuredProjects.map(project => (
              <ProjectPreview key={project.id} project={project} featured />
            ))}
          </div>
        </SectionReveal>
        <div className="more-work">
          <Link to="/work" className="button-secondary">
            {t('View more work', 'المزيد من الأعمال')}
            <ArrowRight size={16} className={isRTL ? 'rotate-180' : ''} />
          </Link>
        </div>
      </section>

      <section className="portfolio-section portfolio-container home-personal home-about-compact">
        <div className="personal-intro">
          <div>
            <h2>{t('A little about me', 'نبذة عني')}</h2>
            <p>
              {t(
                'I’m Nadia, a product designer in Egypt with a Computer Science and AI degree with honors. I’ve been making graphics since around 2020, and I like finding out how things work by building them—from framing the problem and designing the interface to building it in React or Flutter.',
                'أنا نادية، مصممة منتجات في مصر وحاصلة على بكالوريوس علوم الحاسب والذكاء الاصطناعي مع مرتبة الشرف. أصمم الجرافيك منذ نحو عام ٢٠٢٠، وأحب فهم كيف تعمل الأشياء ببنائها—من فهم المشكلة وتصميم الواجهة إلى تنفيذها باستخدام React أو Flutter.',
              )}
            </p>
            <Link to="/about" className="text-link">
              {t('More about me', 'المزيد عني')}
              <ArrowRight size={16} className={isRTL ? 'rotate-180' : ''} />
            </Link>
          </div>
        </div>
      </section>

      <Testimonials />

      <section className="portfolio-section portfolio-container home-personal home-visuals">
        <div className="visual-heading">
          <div>
            <h2>{t('Tinker', 'تجارب')}</h2>
            <p>{t('Small things I made because I wanted to see them exist.', 'أشياء صغيرة صنعتها لأنني أردت أن أراها موجودة.')}</p>
          </div>
          <div className="action-row">
            <Link to="/tinker" className="text-link">
              {t('Open Tinker', 'افتح التجارب')}
              <ArrowRight size={16} className={isRTL ? 'rotate-180' : ''} />
            </Link>
            <Link to="/visuals" className="text-link">
              {t('Graphic design gallery', 'معرض الجرافيك')}
              <ArrowRight size={16} className={isRTL ? 'rotate-180' : ''} />
            </Link>
          </div>
        </div>
        <SectionReveal variant="group" stagger>
          <div className="visual-preview-grid">
            {tinkerHighlights.map(item => (
              <Link to={item.to} key={item.id}>
                <span className="home-visual-frame">
                  <img src={item.image} alt={item.title} loading="lazy" />
                </span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="text-link">
                  {item.cta}
                  <ArrowRight size={16} aria-hidden="true" className={isRTL ? 'rotate-180' : ''} />
                </span>
              </Link>
            ))}
          </div>
        </SectionReveal>
      </section>

      <section id="contact" className="portfolio-section home-contact">
        <h2>{t('Let’s talk', 'لنتحدث')}</h2>
        <p>
          {t(
            'Looking for a product designer for your team or a thoughtful partner for your next project? I’m open to roles and selected client work.',
            'تبحث عن مصممة منتجات لفريقك أو شريكة لتصميم مشروعك القادم؟ أرحب بفرص العمل ومشروعات العملاء المناسبة.',
          )}
        </p>
        <div className="action-row justify-center">
          <a className="button-primary" href="mailto:nadiahossny.design@gmail.com">
            <Mail size={16} />
            {t('Email me', 'راسلني')}
          </a>
          <Link className="button-secondary" to="/services">
            {t('Work with me', 'اعمل معي')}
          </Link>
        </div>
        <div className="contact-links">
          <a href="https://linkedin.com/in/nadiahossny" target="_blank" rel="noopener noreferrer">
            <FaLinkedin />
            LinkedIn
          </a>
          <a href="https://wa.me/201556643463" target="_blank" rel="noopener noreferrer">
            <FaWhatsapp />
            WhatsApp
          </a>
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
            {t('Resume', 'السيرة الذاتية')}
          </a>
        </div>
      </section>
    </div>
  );
}
