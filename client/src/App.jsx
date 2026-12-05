const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import OrganizationPage from './OrganizationPages.jsx';
import {
  ArrowDown, ArrowLeft, ArrowUpLeft, Award, BookOpen, CalendarDays, Check,
  ChevronDown, ChevronLeft, Clock3, FileCheck2, FileText, HeartHandshake,
  Hospital, Menu, MessageCircle, Search, ShieldCheck, Stethoscope, Users, X,
  Bell, Building2, Grid2X2, Headphones, HeartPulse, Megaphone, Plus,
  Scale, ClipboardCheck, Play, ChevronRight, UserRound,
} from 'lucide-react';

const services = [
  { icon: FileCheck2, title: 'صدور و تمدید پروانه', text: 'راهنمای مراحل، مدارک و پیگیری درخواست‌های پروانه فعالیت.', color: 'mint' },
  { icon: Award, title: 'گواهی حسن انجام کار', text: 'درخواست و پیگیری گواهی‌های حرفه‌ای و استعلام‌های موردنیاز.', color: 'lavender' },
  { icon: BookOpen, title: 'آموزش مداوم', text: 'دوره‌ها، کارگاه‌ها و برنامه‌های بازآموزی جامعه پزشکی ایلام.', color: 'peach' },
  { icon: HeartHandshake, title: 'حمایت و رفاه اعضا', text: 'آشنایی با تسهیلات، خدمات حمایتی و برنامه‌های رفاهی اعضا.', color: 'blue' },
  { icon: MessageCircle, title: 'رسیدگی به شکایات', text: 'راهنمای ثبت درخواست و آشنایی با مسیر رسیدگی و پیگیری.', color: 'rose' },
  { icon: FileText, title: 'قوانین و تعرفه‌ها', text: 'دسترسی ساده به آیین‌نامه‌ها، ضوابط و اطلاعیه‌های رسمی.', color: 'sand' },
];

const newsDate = new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'Asia/Tehran',
}).format(new Date());

const news = [
  { category: 'خبر سازمان', date: newsDate, title: 'در اینجا اخبار مهم سازمان قرار خواهد گرفت', image: asset(asset('/images/placeholder-news.jpg')) },
  { category: 'خبر سازمان', date: newsDate, title: 'در اینجا اخبار مهم سازمان قرار خواهد گرفت', image: asset(asset('/images/placeholder-news.jpg')) },
  { category: 'خبر سازمان', date: newsDate, title: 'در اینجا اخبار مهم سازمان قرار خواهد گرفت', image: asset(asset('/images/placeholder-news.jpg')) },
];

const showcaseSlides = [
  { image: asset(asset('/images/placeholder-banner.jpg')), alt: 'جای تصویر بنر سازمان', eyebrow: 'دسترسی آسان و شفاف', title: 'خدمات حرفه‌ای برای جامعه پزشکی', text: 'راهنمای خدمات، مسیر پیگیری و اطلاعات موردنیاز اعضای سازمان در یک نگاه.', action: 'مشاهده خدمات', href: '#services' },
  { image: asset(asset('/images/placeholder-banner.jpg')), alt: 'جای تصویر بنر سازمان', eyebrow: 'ارکان سازمان', title: 'آشنایی با هیئت‌مدیره', text: 'اطلاعات و سوابق اعضا در صفحه اختصاصی هر عضو، پس از تأیید سازمان.', action: 'مشاهده هیئت‌مدیره', href: '#/board' },
  { image: asset(asset('/images/placeholder-banner.jpg')), alt: 'جای تصویر بنر سازمان', eyebrow: 'ابلاغیه‌های ۱۴۰۵', title: 'تعرفه‌های خدمات پزشکی', text: 'جدول تعرفه و تصویر اسناد ارسالی را در قالبی خوانا و قابل بررسی ببینید.', action: 'مشاهده تعرفه‌ها', href: '#/tariffs' },
  { image: asset(asset('/images/placeholder-banner.jpg')), alt: 'جای تصویر بنر سازمان', eyebrow: 'ساختار سازمان', title: 'معاونت‌ها و شرح وظایف', text: 'معرفی معاونت‌های سازمان، حوزه مسئولیت و مسیر ارتباط برای دریافت راهنمایی.', action: 'معرفی معاونت‌ها', href: '#/deputies' },
  { image: asset(asset('/images/placeholder-banner.jpg')), alt: 'جای تصویر بنر سازمان', eyebrow: 'همراه جامعه پزشکی', title: 'ثبت‌نام پزشکان', text: 'پروفایل حرفه‌ای خود را ثبت کنید؛ نمایش عمومی پس از بررسی مدارک انجام می‌شود.', action: 'ثبت‌نام پزشک', href: '#/doctor-register' },
];

const events = [
  { day: '۰۶', month: 'آذر', title: 'کارگاه اصول ارتباط حرفه‌ای با بیمار', kind: 'کارگاه آموزشی', time: 'پنجشنبه، ساعت ۹:۰۰' },
  { day: '۱۲', month: 'آذر', title: 'نشست بررسی چالش‌های جامعه پزشکی استان', kind: 'نشست تخصصی', time: 'چهارشنبه، ساعت ۱۷:۰۰' },
  { day: '۲۰', month: 'آذر', title: 'دوره بازآموزی مدیریت مطب و مسئولیت حرفه‌ای', kind: 'دوره بازآموزی', time: 'پنجشنبه، ساعت ۸:۳۰' },
];

const specialties = ['همه تخصص‌ها', 'پزشک عمومی', 'دندان‌پزشکی', 'داروسازی', 'مامایی', 'آزمایشگاه'];

function normalizeDigits(value) {
  return value.replace(/[۰-۹٠-٩]/g, (digit) => {
    const code = digit.charCodeAt(0);
    return String(code >= 0x06f0 ? code - 0x06f0 : code - 0x0660);
  });
}

function Logo() {
  return <a className="brand" href="#home" aria-label="صفحه اصلی نظام پزشکی ایلام">
    <img className="brand-emblem" src={asset(asset(asset('/images/IRIMC_logo.png')))} width="56" height="56" alt="نشان سازمان نظام پزشکی جمهوری اسلامی ایران" />
    <span className="brand-divider" aria-hidden="true" />
    <span className="brand-copy"><strong>سازمان نظام پزشکی</strong><small>جمهوری اسلامی ایران</small><b>استان ایلام</b></span>
  </a>;
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('صفحه اصلی');
  const [redirecting, setRedirecting] = useState(false);
  const [redirectExit, setRedirectExit] = useState(false);
  const links = [
    ['صفحه اصلی', '#home'],
    ['خدمات سازمان', '#services'],
    ['اخبار', '#news', true],
    ['هیئت‌مدیره', '#/board'],
    ['معاونت‌ها', '#/deputies'],
    ['تعرفه‌ها', '#/tariffs'],
  ];
  useEffect(() => {
    if (!redirecting) return undefined;
    const exitTimer = window.setTimeout(() => setRedirectExit(true), 4000);
    const redirectTimer = window.setTimeout(() => window.location.assign('https://www.irimc.org/'), 4450);
    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(redirectTimer);
    };
  }, [redirecting]);

  return <header className="header">
    <div className="container header-inner">
      <Logo />
      <nav id="primary-navigation" className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="ناوبری اصلی">
        {links.map(([label, href, news]) => <a className={activeLink === label ? 'active' : ''} key={label} href={href} aria-current={activeLink === label ? 'page' : undefined} onClick={() => { setActiveLink(label); setMenuOpen(false); }}>
          {activeLink === label && <motion.span className="nav-active-bubble" layoutId="nav-active-bubble" transition={{ type: 'spring', stiffness: 430, damping: 32 }} />}
          <span className="nav-label">{news && <Megaphone size={15} />}{label}</span>
        </a>)}
      </nav>
      <div className="header-actions">
        <a className="header-search" href="#doctors" aria-label="جست‌وجو"><Search size={18} /><span>جستجو</span></a>
        <button className="header-login" type="button" onClick={() => setRedirecting(true)} disabled={redirecting}><UserRound size={17} /><span className="login-label-wide">ورود کاربران</span><span className="login-label-compact">ورود</span></button>
        <button className="menu-toggle" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="primary-navigation" aria-label={menuOpen ? 'بستن منو' : 'باز کردن منو'}>{menuOpen ? <X /> : <Menu />}</button>
      </div>
    </div>
    {redirecting && <motion.div className="redirect-overlay" initial={{ opacity: 0 }} animate={{ opacity: redirectExit ? 0 : 1 }} transition={{ duration: .42, ease: 'easeInOut' }} role="status" aria-live="polite">
      <motion.div className="redirect-card" initial={{ opacity: 0, y: 22, scale: .96 }} animate={{ opacity: redirectExit ? 0 : 1, y: redirectExit ? -12 : 0, scale: redirectExit ? .97 : 1 }} transition={{ duration: .42, ease: 'easeOut' }}>
        <img src={asset(asset(asset('/images/IRIMC_logo.png')))} width="104" height="104" alt="لوگوی سازمان نظام پزشکی" />
        <span className="redirect-orbit" aria-hidden="true" />
        <h2>در حال انتقال</h2>
        <p>به صفحه اصلی سازمان نظام پزشکی کل کشور ارجاع داده شدید ...</p>
        <div className="redirect-progress"><span /></div>
      </motion.div>
    </motion.div>}
  </header>;
}

function Hero() {
  return <section className="hero" id="home">
    <div className="hero-glow hero-glow-one" /><div className="hero-glow hero-glow-two" />
    <div className="hero-wave hero-wave-top" aria-hidden="true" />
    <div className="container hero-grid">
      <motion.div className="hero-copy" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65 }}>
        <div className="eyebrow"><span className="eyebrow-line" /> به وب‌سایت رسمی <span className="eyebrow-line" /></div>
        <h1><span className="title-navy">سازمان نظام پزشکی</span> <span className="title-indigo">استان ایلام</span></h1>
        <div className="hero-slogan"><strong>سلامت مردم، رسالت ماست ...</strong><span /></div>
        <p>ارائه خدمات حرفه‌ای، نظارت بر امور پزشکی و حمایت از جامعه سلامت استان ایلام</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#services"><Grid2X2 size={19} /> مشاهده خدمات</a>
          <a className="button button-secondary" href="#news"><Bell size={18} /> اطلاع از آخرین اخبار</a>
        </div>
      </motion.div>
      <motion.div className="hero-visual" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .75, delay: .12 }}>
        <picture className="castle-picture">
          <source srcSet={asset(asset(asset('/images/hero-castle.svg')))} type="image/svg+xml" />
          <img src={asset(asset(asset('/images/hero-castle.svg')))} width="760" height="540" alt="قلعه فلک‌الافلاک و کوه‌های ایلام" fetchpriority="high" />
        </picture>
        <div className="castle-calligraphy"><b>استان ایلام</b><strong>سرزمین مهر و محبت</strong><svg viewBox="0 0 230 24" aria-hidden="true"><path d="M8 14c50 12 118 12 212-7" /></svg></div>
      </motion.div>
      <motion.div className="stethoscope-visual" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .8, delay: .18 }} aria-hidden="true">
        <div className="hex-tiles">
          <span className="hex hex-pulse"><HeartPulse size={31} /></span>
          <span className="hex hex-plus"><Plus size={38} /></span>
          <span className="hex hex-users"><Users size={33} /></span>
        </div>
        <img src={asset(asset(asset('/images/hero-stethoscope.svg')))} width="700" height="430" alt="" />
      </motion.div>
    </div>
  </section>;
}

function QuickBar() {
  const items = [
    { icon: Scale, title: 'قوانین و مقررات', text: 'مقررات و ضوابط مرتبط', link: 'مشاهده قوانین', href: '#services' },
    { icon: Megaphone, title: 'اخبار و اطلاعیه‌ها', text: 'بروزترین اخبار سازمان', link: 'مشاهده اخبار', href: '#news' },
    { icon: Users, title: 'اعضای سازمان', text: 'مشاهده اطلاعات اعضا', link: 'مشاهده لیست', href: '#doctors' },
    { icon: ClipboardCheck, title: 'خدمات الکترونیک', text: 'دسترسی آسان به خدمات', link: 'ورود به سامانه', href: 'https://desktop.irimc.org/', external: true },
    { icon: Headphones, title: 'پشتیبانی و پاسخگویی', text: 'در سریع‌ترین زمان ممکن', link: 'پشتیبانی آنلاین', href: '#contact' },
  ];
  return <div className="container quickbar-wrap"><div className="quickbar">
    {items.map(({ icon: Icon, title, text, link, href, external }) => <motion.a href={href} key={title} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} className="quick-card" whileHover={{ y: -6 }}>
      <span className="quick-icon"><Icon size={23} strokeWidth={2} /></span><strong>{title}</strong><small>{text}</small><span className="quick-link"><i />{link}<ChevronLeft size={14} /></span>
    </motion.a>)}
  </div></div>;
}

function PresidentMessage() {
  return <section className="president-message container" aria-labelledby="president-message-title">
    <div className="president-seal"><ShieldCheck size={30} /></div>
    <div className="president-copy">
      <span className="president-kicker">پیام مهم</span>
      <h2 id="president-message-title">پیام ریاست سازمان نظام پزشکی استان ایلام</h2>
      <p>متن پیام مهم ریاست سازمان در این بخش منتشر خواهد شد.</p>
    </div>
    <span className="president-glow" aria-hidden="true" />
  </section>;
}

function OrganizationShowcase() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const slide = showcaseSlides[activeSlide];
  const changeSlide = (direction) => setActiveSlide((current) => (current + direction + showcaseSlides.length) % showcaseSlides.length);
  useEffect(() => {
    if (paused) return undefined;
    const timer = window.setInterval(() => changeSlide(1), 7000);
    return () => window.clearInterval(timer);
  }, [paused]);

  return <section className="showcase-section" aria-labelledby="showcase-title">
    <div className="container">
      <div className="showcase-heading">
        <div><span className="section-tag">با سازمان بیشتر آشنا شوید</span><h2 id="showcase-title">از ساختار تا خدمات سازمان</h2></div>
        <span className="showcase-counter">{String(activeSlide + 1).padStart(2, '0')} / {String(showcaseSlides.length).padStart(2, '0')}</span>
      </div>
      <div className="showcase-banner" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false); }}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.article className="showcase-slide" key={slide.href} initial={{ opacity: 0, x: 28 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -28 }} transition={{ duration: .42, ease: 'easeInOut' }}>
            <div className="showcase-content"><span className="showcase-eyebrow">{slide.eyebrow}</span><h3>{slide.title}</h3><p>{slide.text}</p><a className="button showcase-button" href={slide.href}>{slide.action}<ArrowLeft size={17} /></a></div>
            <div className="showcase-image"><img src={slide.image} alt={slide.alt} /><span className="showcase-image-wash" /></div>
          </motion.article>
        </AnimatePresence>
        <div className="showcase-controls" dir="ltr">
          <button type="button" className="showcase-arrow" onClick={() => changeSlide(-1)} aria-label="بنر قبلی"><ChevronLeft size={19} /></button>
          <div className="showcase-dots" role="group" aria-label="انتخاب بنر">{showcaseSlides.map((item, index) => <button key={item.href} type="button" className={index === activeSlide ? 'active' : ''} onClick={() => setActiveSlide(index)} aria-label={`رفتن به بنر ${index + 1}`} aria-current={index === activeSlide ? 'true' : undefined} />)}</div>
          <button type="button" className="showcase-arrow" onClick={() => changeSlide(1)} aria-label="بنر بعدی"><ChevronRight size={19} /></button>
        </div>
      </div>
    </div>
  </section>;
}

function SectionHeading({ tag, title, description, link, href }) {
  return <div className="section-heading">
    <div><span className="section-tag">{tag}</span><h2>{title}</h2>{description && <p>{description}</p>}</div>
    {link && <a className="text-link" href={href}>{link}<ArrowLeft size={16} /></a>}
  </div>;
}

function Services() {
  return <section className="section services-section" id="services">
    <div className="container">
      <SectionHeading tag="خدمات سازمان" title={<>خدماتی برای <span className="text-accent">هر قدم</span> حرفه‌ای</>} description="راهکارهای سازمان برای همراهی با اعضا و ارتقای سلامت جامعه." link="راهنمای کامل خدمات" href="https://www.irimc.org/" />
      <div className="services-grid">{services.map(({ icon: Icon, title, text, color }, index) => <motion.a href={index === 4 ? '#contact' : 'https://www.irimc.org/'} target={index === 4 ? undefined : '_blank'} rel={index === 4 ? undefined : 'noreferrer'} className="service-card" key={title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .18 }} transition={{ delay: index * .06, duration: .4 }}>
        <span className={`service-icon ${color}`}><Icon size={22} strokeWidth={1.8} /></span><span className="service-arrow"><ArrowUpLeft size={17} /></span><h3>{title}</h3><p>{text}</p><span className="service-more">اطلاعات بیشتر <ArrowLeft size={14} /></span>
      </motion.a>)}</div>
    </div>
  </section>;
}

function Directory() {
  const [query, setQuery] = useState('');
  const [specialty, setSpecialty] = useState('همه تخصص‌ها');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searched, setSearched] = useState(false);

  async function search(event) {
    event.preventDefault();
    setLoading(true); setError(''); setSearched(true);
    try {
      const params = new URLSearchParams();
      if (query.trim()) params.set('q', query.trim());
      if (specialty !== 'همه تخصص‌ها') params.set('specialty', specialty);
      const response = await fetch(`/api/doctors?${params}`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'دریافت اطلاعات پزشکان ممکن نشد.');
      setResults(data.doctors);
    } catch (err) {
      setError(err.message || 'ارتباط با سامانه برقرار نشد.');
    } finally { setLoading(false); }
  }

  return <section className="section directory-section" id="doctors">
    <div className="container directory-grid">
      <div className="directory-intro">
        <span className="section-tag">سامانه جست‌وجو</span><h2>پزشک موردنظرتان<br />را <span className="text-accent">پیدا کنید</span></h2>
        <p>اطلاعات پزشکان عضو را بر اساس نام یا تخصص جست‌وجو کنید. برای اطمینان از آخرین وضعیت پروانه، نتیجه را با سامانه رسمی سازمان تطبیق دهید.</p>
        <div className="verified-note"><ShieldCheck size={19} /><span><b>اطلاعات قابل استعلام</b><small>پیوند به سامانه رسمی جست‌وجوی پزشک</small></span></div>
        <a className="text-link external-link" href="https://searchdoctor.irimc.org/" target="_blank" rel="noreferrer">جست‌وجوی رسمی در سامانه کشوری <ArrowUpLeft size={16} /></a>
        <a className="button doctor-register-link" href="#/doctor-register"><UserRound size={16} /> ثبت‌نام پزشک در سامانه ایلام</a>
      </div>
      <div className="directory-panel">
        <div className="panel-top"><span className="panel-icon"><Hospital size={21} /></span><span><b>جست‌وجوی اعضا</b><small>نام، شماره نظام یا تخصص را وارد کنید</small></span><span className="panel-live"><i /> سامانه اعضا</span></div>
        <form className="doctor-search" onSubmit={search}>
          <label className="search-field"><Search size={19} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="مثلاً نام پزشک یا شماره نظام پزشکی" aria-label="نام یا شماره نظام پزشکی" /></label>
          <label className="select-field"><span className="sr-only">تخصص</span><select value={specialty} onChange={(e) => setSpecialty(e.target.value)}>{specialties.map((item) => <option key={item}>{item}</option>)}</select><ChevronDown size={16} /></label>
          <button className="button button-primary search-submit" disabled={loading}>{loading ? 'در حال جست‌وجو…' : 'جست‌وجو'} <Search size={16} /></button>
        </form>
        {error && <div className="search-message error-message">{error} <a href="https://searchdoctor.irimc.org/" target="_blank" rel="noreferrer">رفتن به سامانه رسمی</a></div>}
        {!error && results && results.length > 0 && <div className="doctor-results">{results.map((doctor) => <div className="doctor-result" key={doctor._id}>{doctor.photoUrl ? <img className="doctor-avatar" src={doctor.photoUrl} alt={`تصویر ${doctor.name}`} /> : <span className="doctor-avatar"><Stethoscope size={20} /></span>}<span><b>{doctor.name}</b><small>{doctor.title || doctor.specialty} · شماره نظام {doctor.membershipNumber}</small></span><span className="doctor-status"><Check size={14} /> عضو</span></div>)}</div>}
        {!error && searched && results?.length === 0 && <div className="search-message">موردی در فهرست محلی پیدا نشد. برای اطلاعات کامل و به‌روز، سامانه کشوری را بررسی کنید. <a href="https://searchdoctor.irimc.org/" target="_blank" rel="noreferrer">جست‌وجوی کشوری <ArrowUpLeft size={14} /></a></div>}
        {!searched && <div className="directory-foot"><span><ShieldCheck size={15} /> حریم خصوصی شما محفوظ است</span><span>جست‌وجو در فهرست اعضای ثبت‌شده استان</span></div>}
      </div>
    </div>
  </section>;
}

function TrustBand() {
  const stats = [{ icon: Users, value: 'حمایت', label: 'از جامعه پزشکی' }, { icon: Hospital, value: 'تخصصی', label: 'خدمات حرفه‌ای' }, { icon: CalendarDays, value: 'پیوسته', label: 'آموزش و بازآموزی' }, { icon: ShieldCheck, value: 'پاسخ‌گو', label: 'به مردم و اعضا' }];
  return <section className="trust-band"><div className="container trust-inner"><div className="trust-title"><span>یک سازمان،<br />همراه شما</span><small>مسئولانه در مسیر اعتماد</small></div>{stats.map(({ icon: Icon, value, label }) => <div className="trust-stat" key={label}><span className="stat-icon"><Icon size={20} /></span><b>{value}</b><small>{label}</small></div>)}</div></section>;
}

function News() {
  return <section className="section news-section" id="news">
    <div className="container"><SectionHeading tag="از تازه‌های سازمان" title={<>اخبار مهم <span className="text-accent">سازمان</span></>} description="اطلاعیه‌ها و خبرهای رسمی جامعه پزشکی استان ایلام." link="آرشیو اخبار" href="https://www.irimc.org/" />
      <div className="news-grid">{news.map((item, index) => <motion.a className={`news-card ${index === 0 ? 'news-featured' : ''}`} key={`${item.category}-${index}`} href="https://www.irimc.org/" target="_blank" rel="noreferrer" initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .07 }}>
        <div className="news-image"><img src={item.image} alt="جای عکس خبر سازمان" loading="lazy" /><span className="news-category">{item.category}</span><span className="news-image-arrow"><ArrowUpLeft size={18} /></span></div>
        <div className="news-copy"><span className="news-date"><CalendarDays size={14} />{item.date}</span><h3>{item.title}</h3><span className="news-read">ادامه مطلب <ArrowLeft size={14} /></span></div>
      </motion.a>)}</div>
    </div>
  </section>;
}

function Events() {
  return <section className="section events-section" id="events"><div className="container events-layout">
    <div className="events-intro"><span className="section-tag">یادگیری و همراهی</span><h2>با هم،<br /><span className="text-accent">به‌روز بمانیم</span></h2><p>برنامه‌های علمی و حرفه‌ای برای رشد و توانمندسازی جامعه پزشکی استان.</p><a className="button button-dark" href="https://learn.irimc.org/" target="_blank" rel="noreferrer">ورود به سامانه آموزش <ArrowUpLeft size={16} /></a><div className="events-ornament"><BookOpen size={42} strokeWidth={1.2} /><span>دانش، سرمایه سلامت</span></div></div>
    <div className="events-list">{events.map((event) => <article className="event-card" key={event.title}><div className="event-date"><b>{event.day}</b><span>{event.month}</span></div><div className="event-info"><span className="event-kind">{event.kind}</span><h3>{event.title}</h3><small><Clock3 size={14} />{event.time}</small></div><a className="event-action" href="https://learn.irimc.org/" target="_blank" rel="noreferrer" aria-label={`رفتن به سامانه آموزش برای ${event.title}`}><ArrowUpLeft size={18} /></a></article>)}</div>
  </div></section>;
}

function About() {
  return <section className="about-section" id="about"><div className="container about-grid">
    <div className="stats-card" aria-label="آمار سازمان">
      <div className="stat-item"><HeartHandshake size={29} /><strong>+۹۰٪</strong><span>رضایت مردمی</span></div>
      <div className="stat-item"><Building2 size={29} /><strong>+۱۲</strong><span>شعبه و نمایندگی</span></div>
      <div className="stat-item"><Users size={29} /><strong>+۵۰۰۰</strong><span>عضو فعال</span></div>
    </div>
    <div className="about-copy"><h2><span />درباره سازمان نظام پزشکی ایلام</h2><p>سازمان نظام پزشکی استان ایلام به عنوان نهاد صنفی و نظارتی، با هدف ارتقاء سطح سلامت جامعه و حمایت از جامعه پزشکی، در راستای توسعه خدمات بهداشتی و درمانی در استان فعالیت می‌نماید.</p><a className="button about-button" href="https://www.irimc.org/" target="_blank" rel="noreferrer">بیشتر بدانید <ChevronLeft size={16} /></a></div>
    <div className="about-image">
      <img src={asset(asset(asset('/images/building.webp')))} width="600" height="215" alt="ساختمان سازمان نظام پزشکی ایلام" loading="lazy" />
      <button className="slider-prev" type="button" aria-label="تصویر قبلی"><ChevronRight size={21} /></button>
      <button className="slider-play" type="button" aria-label="پخش تصاویر"><Play size={21} fill="currentColor" /></button>
    </div>
  </div></section>;
}

function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', category: 'راهنمایی خدمات', message: '' });
  const [status, setStatus] = useState({ loading: false, text: '', error: false });
  async function submit(event) {
    event.preventDefault(); setStatus({ loading: true, text: '', error: false });
    try {
      const response = await fetch('/api/requests', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'ارسال درخواست انجام نشد.');
      setStatus({ loading: false, text: `درخواست شما ثبت شد. کد پیگیری: ${data.ticketId}`, error: false });
      setForm({ name: '', phone: '', category: 'راهنمایی خدمات', message: '' });
    } catch (error) { setStatus({ loading: false, text: error.message || 'ارتباط با سامانه برقرار نشد. لطفاً بعداً دوباره تلاش کنید.', error: true }); }
  }
  return <section className="section contact-section" id="contact"><div className="container contact-grid">
    <div className="contact-copy"><span className="section-tag">در ارتباط باشیم</span><h2>پرسشی دارید؟<br /><span className="text-accent">کنارتان هستیم</span></h2><p>برای راهنمایی درباره خدمات سازمان، پیام بگذارید. همکاران ما در اولین فرصت با شما تماس می‌گیرند.</p><div className="contact-details"><span><span className="contact-detail-icon"><Hospital size={17} /></span><span><b>نشانی</b><small>ایلام، اطلاعات نشانی در حال تکمیل</small></span></span><span><span className="contact-detail-icon"><Clock3 size={17} /></span><span><b>ساعات پاسخ‌گویی</b><small>شنبه تا چهارشنبه، ۸ تا ۱۴</small></span></span></div></div>
    <form className="contact-form" onSubmit={submit}><div className="form-heading"><span className="form-heading-icon"><MessageCircle size={20} /></span><span><b>ارسال درخواست</b><small>فرم کوتاه زیر را تکمیل کنید</small></span></div>
      <div className="form-row"><label>نام و نام خانوادگی<input required minLength="2" maxLength="100" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="نام شما" /></label>      <label>شماره همراه<input required pattern="09[0-9]{9}" inputMode="numeric" value={form.phone} onChange={(e) => setForm({ ...form, phone: normalizeDigits(e.target.value) })} placeholder="۰۹۱۲۳۴۵۶۷۸۹" /></label></div>
      <label>موضوع درخواست<select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}><option>راهنمایی خدمات</option><option>آموزش و بازآموزی</option><option>امور اعضا</option><option>پیشنهاد و انتقاد</option><option>پیگیری شکایت</option></select></label>
      <label>متن پیام<textarea required minLength="10" maxLength="1500" rows="3" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="چطور می‌توانیم کمکتان کنیم؟" /></label>
      <p className="privacy-note"><ShieldCheck size={15} /> از درج اطلاعات پزشکی یا اطلاعات حساس در این فرم خودداری کنید.</p>
      {status.text && <div className={status.error ? 'form-status form-error' : 'form-status'}>{status.text}</div>}
      <button className="button button-primary form-submit" disabled={status.loading}>{status.loading ? 'در حال ارسال…' : 'ارسال درخواست'} <ArrowLeft size={16} /></button>
    </form>
  </div></section>;
}

function Footer() {
  return <footer className="footer">
    <div className="container footer-main">
      <div className="footer-brand"><Logo /><p>همراه جامعه پزشکی ایلام<br />در مسیر سلامت، اخلاق و اعتماد.</p></div>
      <div className="footer-links"><b>دسترسی سریع</b><a href="#services">خدمات اعضا</a><a href="#doctors">جست‌وجوی پزشک</a><a href="#/doctor-register">ثبت‌نام پزشکان</a><a href="#/board">هیئت‌مدیره</a></div>
      <div className="footer-links"><b>ساختار سازمان</b><a href="#/deputies">معاونت‌ها و شرح وظایف</a><a href="#/tariffs">تعرفه‌های خدمات</a><a href="https://desktop.irimc.org/" target="_blank" rel="noreferrer">پرتال اعضای نظام پزشکی</a><a href="https://searchdoctor.irimc.org/" target="_blank" rel="noreferrer">جست‌وجوی کشوری پزشک</a></div>
      <div className="footer-contact"><b>راه‌های ارتباطی</b><p>ایلام، نشانی سازمان</p><p>شماره تماس سازمان · در حال تکمیل</p><p>شنبه تا چهارشنبه · ۸ تا ۱۴</p><a href="#contact" className="footer-contact-link">ارسال پیام <ArrowLeft size={14} /></a></div>
    </div>
    <div className="container footer-bottom"><span>© ۱۴۰۵ سازمان نظام پزشکی شهرستان ایلام. تمامی حقوق محفوظ است.</span><span>طراحی‌شده برای دسترسی آسان همه</span></div>
  </footer>;
}

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [siteLoading, setSiteLoading] = useState(true);
  const scrollProgressRef = useRef(null);
  const [route, setRoute] = useState(() => window.location.hash.startsWith('#/') ? window.location.hash.slice(2) : '');
  useEffect(() => {
    const timer = window.setTimeout(() => setSiteLoading(false), 2200);
    return () => window.clearTimeout(timer);
  }, []);
  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;
      setScrolled(current > 300);
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollableHeight > 0 ? Math.max(0, Math.min(current / scrollableHeight, 1)) : 0;
      scrollProgressRef.current?.style.setProperty('--scroll-progress', String(progress));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);
  useEffect(() => {
    const syncRoute = () => {
      const nextHash = window.location.hash;
      const isRoute = nextHash.startsWith('#/');
      setRoute(isRoute ? nextHash.slice(2) : '');
      if (isRoute) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (nextHash.length > 1) {
        const targetId = decodeURIComponent(nextHash.slice(1));
        window.requestAnimationFrame(() => window.requestAnimationFrame(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
        }));
      }
    };
    window.addEventListener('hashchange', syncRoute);
    return () => window.removeEventListener('hashchange', syncRoute);
  }, []);
  return <div className={scrolled ? 'app is-scrolled' : 'app'}>
    <div className="scroll-progress" ref={scrollProgressRef} aria-hidden="true"><span /></div>
    <AnimatePresence>
      {siteLoading && <motion.div className="site-loading" role="status" aria-live="polite" initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .85, ease: 'easeInOut' }}>
        <motion.div className="site-loading-card" initial={{ opacity: 0, y: 16, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: .98 }} transition={{ duration: .65, ease: 'easeInOut' }}>
          <img src={asset(asset(asset('/images/IRIMC_logo.png')))} width="112" height="112" alt="لوگوی سازمان نظام پزشکی" />
          <h1>سازمان نظام پزشکی استان ایلام</h1>
          <div className="site-loading-bar" aria-hidden="true"><span /></div>
        </motion.div>
      </motion.div>}
    </AnimatePresence>
    <Header />{route ? <OrganizationPage path={route} /> : <main><Hero /><OrganizationShowcase /><PresidentMessage /><QuickBar /><About /><Services /><Directory /><News /><Events /><Contact /></main>}<Footer /><a className="back-top" href="#home" aria-label="بازگشت به بالای صفحه"><ArrowDown size={20} /></a>
  </div>;
}

export default App;


