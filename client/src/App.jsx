const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import OrganizationPage from './OrganizationPages.jsx';
import AdminPage from './AdminPages.jsx';
import {
  ArrowDown, ArrowLeft, ArrowUpLeft, Award, BookOpen, CalendarDays, Check,
  ChevronDown, ChevronLeft, Clock3, FileCheck2, FileText, HeartHandshake,
  Hospital, Menu, MessageCircle, Phone, Search, ShieldCheck, Stethoscope, Users, X,
  Bell, Building2, Grid2X2, Headphones, Megaphone,
  Scale, ClipboardCheck, ChevronRight, UserRound,
} from 'lucide-react';

const services = [
  { icon: FileCheck2, title: 'صدور و تمدید پروانه', text: 'راهنمای مراحل، مدارک و پیگیری درخواست‌های پروانه فعالیت.', color: 'mint', href: 'https://desktop.irimc.org/', external: true },
  { icon: Award, title: 'گواهی حسن انجام کار', text: 'درخواست و پیگیری گواهی‌های حرفه‌ای و استعلام‌های موردنیاز.', color: 'lavender', href: 'https://desktop.irimc.org/', external: true },
  { icon: BookOpen, title: 'آموزش مداوم', text: 'دوره‌ها، کارگاه‌ها و برنامه‌های بازآموزی جامعه پزشکی ایلام.', color: 'peach', href: 'https://learn.irimc.org/', external: true },
  { icon: HeartHandshake, title: 'حمایت و رفاه اعضا', text: 'آشنایی با تسهیلات، خدمات حمایتی و برنامه‌های رفاهی اعضا.', color: 'blue', href: 'https://desktop.irimc.org/', external: true },
  { icon: MessageCircle, title: 'رسیدگی به شکایات', text: 'راهنمای ثبت درخواست و آشنایی با مسیر رسیدگی و پیگیری.', color: 'rose', href: '#/complaints' },
  { icon: FileText, title: 'قوانین و تعرفه‌ها', text: 'دسترسی ساده به آیین‌نامه‌ها، ضوابط و اطلاعیه‌های رسمی.', color: 'sand', href: '#/tariffs' },
];

const heroShortcuts = [
  { icon: UserRound, title: 'ثبت‌نام پزشک', text: 'ارسال درخواست ثبت‌نام', href: '#/doctor-register' },
  { icon: Megaphone, title: 'تبلیغات پزشکی', text: 'ثبت یا پیگیری درخواست', href: '#/advertising' },
  { icon: MessageCircle, title: 'ثبت و پیگیری شکایت', text: 'پیگیری سازمانی', href: '#/complaints' },
  { icon: BookOpen, title: 'آموزش مداوم', text: 'سامانه رسمی آموزش', href: 'https://learn.irimc.org/', external: true },
];

const showcaseSlides = [
  { icon: Stethoscope, eyebrow: 'دسترسی آسان و شفاف', title: 'خدمات حرفه‌ای برای جامعه پزشکی', text: 'راهنمای خدمات، مسیر پیگیری و اطلاعات موردنیاز اعضای سازمان در یک نگاه.', action: 'مشاهده خدمات', href: '#services' },
  { icon: Users, eyebrow: 'ارکان سازمان', title: 'آشنایی با هیئت‌مدیره', text: 'فهرست و سوابق اعضا پس از دریافت و تأیید اطلاعات رسمی منتشر می‌شود.', action: 'مشاهده هیئت‌مدیره', href: '#/board' },
  { icon: FileText, eyebrow: 'ابلاغیه‌ها', title: 'تعرفه‌های خدمات پزشکی', text: 'جدول تعرفه‌ها و اسناد رسمی را در صفحهٔ تعرفه‌ها ببینید.', action: 'مشاهده تعرفه‌ها', href: '#/tariffs' },
  { icon: Building2, eyebrow: 'ساختار سازمان', title: 'واحدها و شرح وظایف', text: 'اطلاعات واحدها و مسئولان پس از تأیید سازمان منتشر می‌شود.', action: 'مشاهده واحدها', href: '#/deputies' },
  { icon: UserRound, eyebrow: 'همراه جامعه پزشکی', title: 'ثبت‌نام پزشکان', text: 'درخواست ثبت پروفایل حرفه‌ای برای بررسی مدارک ارسال کنید.', action: 'ثبت‌نام پزشک', href: '#/doctor-register' },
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
    <img className="brand-emblem" src={asset('/images/IRIMC_logo.png')} width="56" height="56" alt="نشان سازمان نظام پزشکی جمهوری اسلامی ایران" />
    <span className="brand-divider" aria-hidden="true" />
    <span className="brand-copy"><strong>سازمان نظام پزشکی</strong><small>جمهوری اسلامی ایران</small><b>استان ایلام</b></span>
  </a>;
}

function displayPublicSetting(settings, status, key) {
  if (status === 'loading') return 'در حال دریافت اطلاعات رسمی…';
  if (status === 'unavailable') return 'اطلاعات رسمی موقتاً در دسترس نیست';
  const value = settings[key];
  return typeof value === 'string' && value.trim() ? value : 'هنوز اعلام نشده است';
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('صفحه اصلی');
  const links = [
    ['صفحه اصلی', '#home'],
    ['خدمات سازمان', '#services'],
    ['اخبار', '#news', true],
    ['هیئت‌مدیره', '#/board'],
    ['معاونت‌ها', '#/deputies'],
    ['تعرفه‌ها', '#/tariffs'],
    ['شکایات مردمی', '#/complaints'],
  ];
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
        <a className="header-login" href="https://desktop.irimc.org/" target="_blank" rel="noreferrer"><UserRound size={17} /><span className="login-label-wide">ورود به پرتال اعضا</span><span className="login-label-compact">ورود</span></a>
        <button className="menu-toggle" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="primary-navigation" aria-label={menuOpen ? 'بستن منو' : 'باز کردن منو'}>{menuOpen ? <X /> : <Menu />}</button>
      </div>
    </div>
  </header>;
}

function Hero() {
  return <section className="hero" id="home">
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
      <aside className="hero-tools" aria-labelledby="hero-tools-title">
        <div className="hero-tools-heading"><div><span>دسترسی سریع</span><h2 id="hero-tools-title">خدمات پرکاربرد</h2></div><Grid2X2 size={22} aria-hidden="true" /></div>
        <div className="hero-tools-grid">{heroShortcuts.map(({ icon: Icon, title, text, href, external }) => <a className="hero-tool-card" href={href} key={title} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
          <span className="hero-tool-icon"><Icon size={20} /></span><span className="hero-tool-copy"><b>{title}</b><small>{text}</small></span><ArrowUpLeft size={16} className="hero-tool-arrow" />
        </a>)}</div>
        <p className="hero-tools-note"><ShieldCheck size={16} /> مجوز رسمی تبلیغات از مسیرهای رسمی پیگیری می‌شود.</p>
      </aside>
    </div>
  </section>;
}

function QuickBar() {
  const items = [
    { icon: Scale, title: 'تعرفه‌های رسمی', text: 'جدول‌ها و اسناد تعرفه', link: 'مشاهده تعرفه‌ها', href: '#/tariffs' },
    { icon: Megaphone, title: 'اخبار و اطلاعیه‌ها', text: 'بروزترین اخبار سازمان', link: 'مشاهده اخبار', href: '#news' },
    { icon: Users, title: 'اعضای سازمان', text: 'مشاهده اطلاعات اعضا', link: 'مشاهده لیست', href: '#doctors' },
    { icon: ClipboardCheck, title: 'خدمات الکترونیک', text: 'دسترسی آسان به خدمات', link: 'ورود به سامانه', href: 'https://desktop.irimc.org/', external: true },
    { icon: Headphones, title: 'راهنمایی و تماس', text: 'ارسال درخواست به سازمان', link: 'ثبت درخواست', href: '#contact' },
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
      <span className="president-kicker">اطلاعیه</span>
      <h2 id="president-message-title">پیام ریاست سازمان</h2>
      <p>در حال حاضر پیام رسمی برای انتشار در این بخش ثبت نشده است.</p>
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
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = window.setInterval(() => changeSlide(1), 7000);
    return () => window.clearInterval(timer);
  }, [paused]);
  const SlideIcon = slide.icon;

  return <section className="showcase-section" aria-labelledby="showcase-title">
    <div className="container">
      <div className="showcase-heading">
        <div><span className="section-tag">با سازمان بیشتر آشنا شوید</span><h2 id="showcase-title">از ساختار تا خدمات سازمان</h2></div>
        <span className="showcase-counter">{String(activeSlide + 1).padStart(2, '0')} / {String(showcaseSlides.length).padStart(2, '0')}</span>
      </div>
      <div className="showcase-banner" role="region" aria-roledescription="اسلایدر" aria-label="معرفی خدمات و بخش‌های سازمان" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false); }}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.article className="showcase-slide" key={slide.href} aria-roledescription="اسلاید" aria-label={`${activeSlide + 1} از ${showcaseSlides.length}`} initial={{ opacity: 0, x: 28 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -28 }} transition={{ duration: .42, ease: 'easeInOut' }}>
            <div className="showcase-content"><span className="showcase-eyebrow">{slide.eyebrow}</span><h3>{slide.title}</h3><p>{slide.text}</p><a className="button showcase-button" href={slide.href}>{slide.action}<ArrowLeft size={17} /></a></div>
            <div className={`showcase-image showcase-image-${activeSlide + 1}`} aria-hidden="true"><span className="showcase-image-mark"><SlideIcon size={64} strokeWidth={1.4} /></span><span className="showcase-image-label">{slide.eyebrow}</span></div>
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
      <div className="services-grid">{services.map(({ icon: Icon, title, text, color, href, external }, index) => <motion.a href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} className="service-card" key={title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .18 }} transition={{ delay: index * .06, duration: .4 }}>
        <span className={`service-icon ${color}`}><Icon size={22} strokeWidth={1.8} /></span><span className="service-arrow"><ArrowUpLeft size={17} /></span><h3>{title}</h3><p>{text}</p><span className="service-more">اطلاعات بیشتر <ArrowLeft size={14} /></span>
      </motion.a>)}</div>
      <div className="advertising-callout">
        <span className="advertising-callout-icon" aria-hidden="true"><Megaphone size={27} /></span>
        <div className="advertising-callout-copy"><span>تبلیغات پزشکی</span><h3>درخواست بررسی مجوز تبلیغات</h3><p>درخواست خود را برای بررسی داخلی ارسال کنید یا از مسیر رسمی سیتا پیگیری کنید. ثبت در این سایت به‌تنهایی مجوز صادر نمی‌کند.</p></div>
        <div className="advertising-callout-actions"><a className="button button-primary" href="#/advertising">ثبت یا پیگیری درخواست <ArrowLeft size={16} /></a><a href="https://sita.irimc.org/" target="_blank" rel="noreferrer">سامانه رسمی سیتا <ArrowUpLeft size={15} /></a></div>
      </div>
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
  const [items, setItems] = useState([]);
  const [loadState, setLoadState] = useState('loading');
  useEffect(() => {
    let active = true;
    async function loadNews() {
      try {
        const response = await fetch('/api/content/news?limit=6');
        if (!response.ok) throw new Error('دریافت اخبار امکان‌پذیر نشد.');
        const data = await response.json();
        if (!active) return;
        setItems(Array.isArray(data.news) ? data.news : []);
        setLoadState('ready');
      } catch {
        if (active) setLoadState('unavailable');
      }
    }
    loadNews();
    return () => { active = false; };
  }, []);
  return <section className="section news-section" id="news">
    <div className="container"><SectionHeading tag="از تازه‌های سازمان" title={<>اخبار مهم <span className="text-accent">سازمان</span></>} description="اطلاعیه‌ها و خبرهای رسمی جامعه پزشکی استان ایلام." link="سامانه رسمی سازمان" href="https://www.irimc.org/" />
      {loadState === 'loading' && <div className="content-empty" role="status">در حال دریافت خبرهای رسمی…</div>}
      {loadState === 'unavailable' && <div className="content-empty" role="status"><Megaphone size={28} /><div><h3>اخبار موقتاً در دسترس نیست</h3><p>برای مشاهده اطلاعیه‌ها، سامانهٔ رسمی سازمان را بررسی کنید.</p></div><a className="text-link" href="https://www.irimc.org/" target="_blank" rel="noreferrer">سامانهٔ رسمی <ArrowUpLeft size={14} /></a></div>}
      {loadState === 'ready' && items.length > 0 && <div className="news-grid">{items.map((item, index) => <motion.article className={`news-card ${index === 0 ? 'news-featured' : ''}`} key={item._id} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .07 }}>
        <div className="news-image">{item.imageUrl ? <img src={item.imageUrl} alt={item.title} loading="lazy" /> : <span className="news-image-placeholder"><Megaphone size={38} /></span>}<span className="news-category">{item.category}</span></div>
        <div className="news-copy"><span className="news-date"><CalendarDays size={14} />{item.publishedAt ? new Date(item.publishedAt).toLocaleDateString('fa-IR') : 'اطلاعات رسمی'}</span><h3>{item.title}</h3>{item.summary && <p>{item.summary}</p>}</div>
      </motion.article>)}</div>}
      {loadState === 'ready' && items.length === 0 && <div className="content-empty" role="status"><Megaphone size={28} /><div><h3>هنوز خبری منتشر نشده است</h3><p>پس از انتشار خبر رسمی، اطلاعیه‌ها در این بخش نمایش داده می‌شوند.</p></div><a className="text-link" href="https://www.irimc.org/" target="_blank" rel="noreferrer">سامانهٔ رسمی <ArrowUpLeft size={14} /></a></div>}
    </div>
  </section>;
}

function Events() {
  return <section className="section events-section" id="events"><div className="container events-layout">
    <div className="events-intro"><span className="section-tag">یادگیری و همراهی</span><h2>با هم،<br /><span className="text-accent">به‌روز بمانیم</span></h2><p>برنامه‌های علمی و حرفه‌ای برای رشد و توانمندسازی جامعه پزشکی استان.</p><a className="button button-dark" href="https://learn.irimc.org/" target="_blank" rel="noreferrer">ورود به سامانه آموزش <ArrowUpLeft size={16} /></a><div className="events-ornament"><BookOpen size={42} strokeWidth={1.2} /><span>دانش، سرمایه سلامت</span></div></div>
    <div className="content-empty events-empty"><CalendarDays size={28} /><div><h3>رویداد رسمی برای نمایش موجود نیست</h3><p>اطلاعات رویدادها هنوز از منبع رسمی دریافت نشده است.</p></div></div>
  </div></section>;
}

function About() {
  return <section className="about-section" id="about"><div className="container about-grid">
    <div className="stats-card" aria-label="آمار سازمان">
      <div className="stat-item"><HeartHandshake size={29} /><strong>حمایت</strong><span>از جامعه پزشکی</span></div>
      <div className="stat-item"><Building2 size={29} /><strong>نظارت</strong><span>بر امور حرفه‌ای</span></div>
      <div className="stat-item"><Users size={29} /><strong>خدمات</strong><span>برای اعضا و مردم</span></div>
    </div>
    <div className="about-copy"><h2><span />درباره سازمان نظام پزشکی ایلام</h2><p>سازمان نظام پزشکی استان ایلام به عنوان نهاد صنفی و نظارتی، با هدف ارتقاء سطح سلامت جامعه و حمایت از جامعه پزشکی، در راستای توسعه خدمات بهداشتی و درمانی در استان فعالیت می‌نماید.</p><a className="button about-button" href="https://www.irimc.org/" target="_blank" rel="noreferrer">بیشتر بدانید <ChevronLeft size={16} /></a></div>
    <div className="about-visual">
      <div className="about-visual-copy"><span>معرفی سازمان</span><h3>نظام پزشکی استان ایلام</h3><p>درگاه اطلاع‌رسانی و خدمات جامعه پزشکی</p></div>
      <div className="about-visual-emblem"><img src={asset('/images/IRIMC_logo.png')} width="112" height="112" alt="" loading="lazy" /></div>
      <span className="about-visual-caption">سازمان نظام پزشکی جمهوری اسلامی ایران</span>
    </div>
  </div></section>;
}

function Contact({ settings, settingsStatus }) {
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
    <div className="contact-copy"><span className="section-tag">در ارتباط باشیم</span><h2>پرسشی دارید؟<br /><span className="text-accent">کنارتان هستیم</span></h2><p>برای راهنمایی درباره خدمات سازمان، پیام بگذارید. همکاران ما در اولین فرصت با شما تماس می‌گیرند.</p><div className="contact-details"><span><span className="contact-detail-icon"><Hospital size={17} /></span><span><b>نشانی سازمان</b><small>{displayPublicSetting(settings, settingsStatus, 'officialAddress')}</small></span></span><span><span className="contact-detail-icon"><Phone size={17} /></span><span><b>شماره تماس</b><small>{displayPublicSetting(settings, settingsStatus, 'officialPhone')}</small></span></span><span><span className="contact-detail-icon"><Clock3 size={17} /></span><span><b>ساعات پاسخ‌گویی</b><small>{displayPublicSetting(settings, settingsStatus, 'workingHours')}</small></span></span></div></div>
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

function Footer({ settings, settingsStatus }) {
  return <footer className="footer">
    <div className="container footer-main">
      <div className="footer-brand"><Logo /><p>همراه جامعه پزشکی ایلام<br />در مسیر سلامت، اخلاق و اعتماد.</p></div>
      <div className="footer-links"><b>دسترسی سریع</b><a href="#services">خدمات اعضا</a><a href="#doctors">جست‌وجوی پزشک</a><a href="#/doctor-register">ثبت‌نام پزشکان</a><a href="#/board">هیئت‌مدیره</a><a href="#/complaints">ثبت و پیگیری شکایت</a><a href="#/advertising">درخواست بررسی تبلیغات</a></div>
      <div className="footer-links"><b>ساختار سازمان</b><a href="#/deputies">معاونت‌ها و شرح وظایف</a><a href="#/tariffs">تعرفه‌های خدمات</a><a href="https://desktop.irimc.org/" target="_blank" rel="noreferrer">پرتال اعضای نظام پزشکی</a><a href="https://searchdoctor.irimc.org/" target="_blank" rel="noreferrer">جست‌وجوی کشوری پزشک</a></div>
      <div className="footer-contact"><b>راه‌های ارتباطی</b><p>نشانی: {displayPublicSetting(settings, settingsStatus, 'officialAddress')}</p><p>تلفن: {displayPublicSetting(settings, settingsStatus, 'officialPhone')}</p><p>ساعات پاسخ‌گویی: {displayPublicSetting(settings, settingsStatus, 'workingHours')}</p><a href="#contact" className="footer-contact-link">ارسال پیام <ArrowLeft size={14} /></a></div>
    </div>
    <div className="container footer-bottom"><span>© ۱۴۰۵ سازمان نظام پزشکی استان ایلام.</span><span>طراحی‌شده برای دسترسی آسان همه</span></div>
  </footer>;
}

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [siteLoading, setSiteLoading] = useState(true);
  const [publicSettings, setPublicSettings] = useState({});
  const [settingsStatus, setSettingsStatus] = useState('loading');
  const scrollProgressRef = useRef(null);
  const [route, setRoute] = useState(() => window.location.hash.startsWith('#/') ? window.location.hash.slice(2) : '');
  useEffect(() => {
    const timer = window.setTimeout(() => setSiteLoading(false), 2200);
    return () => window.clearTimeout(timer);
  }, []);
  useEffect(() => {
    let active = true;
    async function loadSettings() {
      try {
        const response = await fetch('/api/content/settings/public');
        if (!response.ok) throw new Error('تنظیمات عمومی در دسترس نیست.');
        const data = await response.json();
        if (!active) return;
        setPublicSettings(data.settings && typeof data.settings === 'object' ? data.settings : {});
        setSettingsStatus('ready');
      } catch {
        if (active) setSettingsStatus('unavailable');
      }
    }
    loadSettings();
    return () => { active = false; };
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
          <img src={asset('/images/IRIMC_logo.png')} width="112" height="112" alt="لوگوی سازمان نظام پزشکی" />
          <h1>سازمان نظام پزشکی استان ایلام</h1>
          <div className="site-loading-bar" aria-hidden="true"><span /></div>
        </motion.div>
      </motion.div>}
    </AnimatePresence>
    <Header />{route === 'admin' ? <AdminPage /> : route ? <OrganizationPage path={route} /> : <main><Hero /><OrganizationShowcase /><PresidentMessage /><QuickBar /><About /><Services /><Directory /><News /><Events /><Contact settings={publicSettings} settingsStatus={settingsStatus} /></main>}<Footer settings={publicSettings} settingsStatus={settingsStatus} /><a className="back-top" href="#home" aria-label="بازگشت به بالای صفحه"><ArrowDown size={20} /></a>
  </div>;
}

export default App;


