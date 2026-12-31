const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;
import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft, ArrowUpLeft, BadgeCheck, BookOpen, BriefcaseBusiness, Check, ChevronRight,
  ExternalLink, FileCheck2, FileText, GraduationCap, HeartHandshake, IdCard, Megaphone,
  Phone, Scale, Search, ShieldCheck, Upload, UserRound, X,
} from 'lucide-react';

const visitTariffs = [
  ['پزشک عمومی', 3577000, 2674315],
  ['پزشک عمومی با سابقه بیش از ۱۵ سال', 3993000, 2941635],
  ['پزشک متخصص', 4987000, 3730990],
  ['پزشک فوق‌تخصص و فلوشیپ', 5952000, 4422465],
  ['متخصص روان‌پزشکی', 5952000, 4422465],
  ['فوق‌تخصص و فلوشیپ روان‌پزشکی', 6813000, 5048685],
  ['متخصص اطفال؛ افراد زیر ۱۲ سال', 7362000, 5479140],
  ['فوق‌تخصص اطفال؛ افراد زیر ۱۲ سال', 8327000, 6170615],
];

function normalizeDigits(value) {
  return value.replace(/[۰-۹٠-٩]/g, (digit) => {
    const code = digit.charCodeAt(0);
    return String(code >= 0x06f0 ? code - 0x06f0 : code - 0x0660);
  });
}

const tariffSources = [
  { title: 'تعرفه خدمات دندان‌پزشکی ۱۴۰۵ · صفحه ۱', image: asset('/images/tariff-dentistry-1.jpg'), detail: 'خدمات با کدهای D1120 تا D1516؛ تعرفه دندان‌پزشکان عمومی و متخصص، با تفکیک بخش دولتی، خصوصی، عمومی غیردولتی و خیریه.' },
  { title: 'تعرفه خدمات دندان‌پزشکی ۱۴۰۵ · صفحه ۲', image: asset('/images/tariff-dentistry-2.jpg'), detail: 'ادامه جدول خدمات از کد D1517 تا D2161 و تفکیک تعرفه بر اساس گروه ارائه‌دهنده و نوع مرکز.' },
  { title: 'سقف تعرفه پرستاری در منزل · صفحه ۱', image: asset('/images/tariff-nursing-ceiling-3.jpg'), detail: 'خدمات پرستاری در منزل در بخش خصوصی؛ جدول کدهای خدمت، شرح و مبلغ به ریال.' },
  { title: 'سقف تعرفه پرستاری در منزل · صفحه ۲', image: asset('/images/tariff-nursing-ceiling-4.jpg'), detail: 'ادامه خدمات پرستاری در منزل؛ کدهای خدمت، شرایط انجام و مبلغ به ریال.' },
  { title: 'سقف تعرفه پرستاری در منزل · ادامه جدول خدمات', image: asset('/images/tariff-nursing-ceiling-2.jpg'), detail: 'ادامه ردیف‌های خدمات پرستاری در منزل با کد، شرح و مبلغ مصوب.' },
  { title: 'سقف تعرفه پرستاری در منزل · سقف استانی و توضیحات', image: asset('/images/tariff-nursing-ceiling-1.jpg'), detail: 'ردیف‌های پایانی جدول، سقف استانی و توضیحات اجرایی سند ارسالی.' },
];

const officialServices = [
  { audience: 'اعضا', icon: UserRound, title: 'ثبت‌نام و دریافت شماره نظام پزشکی', text: 'شرایط، مدارک و پیوند ثبت‌نام رسمی اعضای واجد شرایط.', href: 'https://www.irimc.org/registration' },
  { audience: 'اعضا', icon: BadgeCheck, title: 'پرتال فردی اعضا', text: 'ورود به خدمات عضو، از جمله درخواست گواهی حسن انجام کار.', href: 'https://desktop.irimc.org/' },
  { audience: 'اعضا', icon: FileCheck2, title: 'پروانه مطب', text: 'درخواست و پیگیری صدور یا تمدید پروانه از سامانه رسمی.', href: 'https://parvaneh.irimc.org/' },
  { audience: 'اعضا', icon: BookOpen, title: 'آموزش مداوم', text: 'دسترسی به سامانه کشوری دوره‌ها و بازآموزی.', href: 'https://learn.irimc.org/' },
  { audience: 'اعضا و مردم', icon: Search, title: 'جست‌وجوی کشوری پزشک', text: 'جست‌وجوی اعضا در پایگاه مرکزی نظام پزشکی؛ مستقل از فهرست محلی سایت ایلام.', href: 'https://membersearch.irimc.org/' },
  { audience: 'نهادها', icon: FileCheck2, title: 'استعلام اصالت اسناد', text: 'استعلام سند با کد یا QR مندرج در مدرک.', href: 'https://verify.irimc.org/' },
  { audience: 'عموم', icon: Scale, title: 'قوانین و ضوابط حرفه‌ای', text: 'دسترسی به آیین‌نامه‌ها و راهنمای رسمی تابلو، مهر، سرنسخه و کارت ویزیت.', href: 'https://www.irimc.org/rulesregulation' },
  { audience: 'عموم', icon: Megaphone, title: 'راهنمای مجوز تبلیغات پزشکی', text: 'مطالعه ضوابط و مسیر رسمی اعلام‌شده در درگاه مرکزی؛ این پیوند راهنماست، نه تضمین صدور مجوز.', href: 'https://www.irimc.org/requestpermission' },
  { audience: 'عموم', icon: ShieldCheck, title: 'راهنمای ثبت شکایت رسمی', text: 'شرایط و مسیر رسمی رسیدگی را پیش از ارسال شکایت مطالعه کنید.', href: 'https://www.irimc.org/complaint' },
  { audience: 'عموم', icon: Search, title: 'آمار رسمی سازمان', text: 'مشاهده آمار منتشرشده در سامانه مرکزی؛ ارقام ممکن است به‌روزرسانی شوند.', href: 'https://stats.irimc.org/' },
];

const officialBoardRoster = [
  ['دکتر علیرضا رضایی', 'ریاست سازمان نظام پزشکی'],
  ['دکتر محمد جمالوندی', 'عضو هیئت‌مدیره'],
  ['دکتر حبیب عسگری', 'عضو هیئت‌مدیره'],
  ['دکتر سجاد وهابی‌پور', 'دادیار سازمان'],
  ['دکتر سجاد حاتمی', 'ریاست هیئت تجدیدنظر انتظامی سازمان'],
  ['دکتر مجید احمدفر', 'عضو هیئت‌مدیره'],
  ['دکتر سعید شفیعیان', 'عضو هیئت‌مدیره'],
  ['دکتر آرا اخسروی', 'عضو هیئت‌مدیره'],
  ['دکتر الهه بهادری', 'مسئول روابط عمومی سازمان'],
  ['دکتر حمدالله قاسمی‌نصاری', 'دادستان نظام پزشکی ایلام'],
  ['دکتر مهتاب قاسمیاری', 'نماینده کمیسیون غذا و دارو'],
  ['دکتر محمد صالحی عره‌دشت', 'معاونت نظارت و برنامه‌ریزی و آموزشی'],
  ['دکتر حسین شاطری', 'مسئول راه‌اندازی سایت سازمان'],
  ['دکتر فاطمه میرزا ارجانی', 'ریاست هیئت بدوی انتظامی سازمان'],
  ['دکتر لیلا مهر افشان', 'عضو هیئت‌مدیره'],
  ['خانم بتول هوری', 'معاونت مالی و رفاهی سازمان'],
  ['خانم فریبا رستمی', 'دبیر هیئت‌مدیره سازمان'],
];

function PageShell({ eyebrow, title, text, children }) {
  return <main className="org-page">
    <div className="container">
      <a className="org-back" href="#home"><ArrowRightIcon /> بازگشت به صفحه اصلی</a>
      <header className="org-page-heading">
        <span className="section-tag">{eyebrow}</span>
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </header>
      {children}
    </div>
  </main>;
}

function ArrowRightIcon() {
  return <ChevronRight size={16} />;
}

function BoardRoster() {
  const [boardMembers, setBoardMembers] = useState([]);
  const [loadError, setLoadError] = useState(false);
  useEffect(() => {
    let active = true;
    async function loadMembers() {
      try {
        const response = await fetch('/api/organization/board');
        if (!response.ok) throw new Error('فهرست تکمیلی هیئت‌مدیره در دسترس نیست.');
        const data = await response.json();
        if (!active) return;
        setBoardMembers(Array.isArray(data.members) ? data.members : []);
      } catch {
        if (active) setLoadError(true);
      }
    }
    loadMembers();
    return () => { active = false; };
  }, []);
  const membersByName = new Map(boardMembers.map((member) => [member.name?.trim(), member]));
  const members = [
    ...officialBoardRoster.map(([name, role]) => ({
      name,
      role,
      photoUrl: membersByName.get(name)?.photoUrl,
    })),
    ...boardMembers
      .filter((member) => !officialBoardRoster.some(([name]) => name === member.name?.trim()))
      .map(({ name, role, photoUrl }) => ({ name, role, photoUrl })),
  ];
  return <section className="board-roster" aria-labelledby="board-roster-title">
    <div className="section-heading"><div><span className="section-tag">ارکان سازمان</span><h2 id="board-roster-title">اعضای هیئت‌مدیره</h2><p>اسامی و مسئولیت‌ها مطابق فهرست ارسالی سازمان.</p></div></div>
    {loadError && <p className="board-roster-status" role="status">فهرست ارسالی سازمان نمایش داده می‌شود؛ دریافت اطلاعات تکمیلی سامانه ممکن نشد.</p>}
    <div className="board-member-grid">
      {members.map((member, index) => <BoardMemberCard key={`${member.name}-${member.role}`} member={member} index={index} />)}
    </div>
  </section>;
}

function BoardMemberCard({ member, index }) {
  const [photoFailed, setPhotoFailed] = useState(false);
  return <article className="board-member-card">
    <div className="board-member-photo">
      {member.photoUrl && !photoFailed
        ? <img src={member.photoUrl} alt={`تصویر ${member.name}`} loading="lazy" decoding="async" onError={() => setPhotoFailed(true)} />
        : <div className="board-member-photo-placeholder" aria-label={`تصویر ${member.name} ثبت نشده است`}><UserRound size={58} strokeWidth={1.4} /><span>تصویر ثبت نشده</span></div>}
      <span className="board-member-index">{(index + 1).toLocaleString('fa-IR')}</span>
    </div>
    <div className="board-member-info">
      <span className="board-member-role">{member.role}</span>
      <h3>{member.name}</h3>
    </div>
  </article>;
}

function BoardPage() {
  return <PageShell eyebrow="ارکان سازمان" title="هیئت‌مدیره" text="فهرست اعضا و مسئولیت‌های سازمانی هیئت‌مدیره.">
    <BoardRoster />
  </PageShell>;
}

function BoardProfile({ slug }) {
  const [member, setMember] = useState(null);
  const [loadState, setLoadState] = useState('loading');
  useEffect(() => {
    let active = true;
    async function loadMember() {
      try {
        const response = await fetch(`/api/organization/board/${encodeURIComponent(slug)}`);
        if (response.status === 404) {
          if (active) setLoadState('not-found');
          return;
        }
        if (!response.ok) throw new Error('سوابق عضو در دسترس نیست.');
        const data = await response.json();
        if (active) {
          setMember(data.member);
          setLoadState('ready');
        }
      } catch {
        if (active) setLoadState('unavailable');
      }
    }
    loadMember();
    return () => { active = false; };
  }, [slug]);
  if (loadState === 'not-found') return <NotFound />;
  if (loadState !== 'ready') return <PageShell eyebrow="سوابق و اطلاعات" title={loadState === 'loading' ? 'در حال دریافت سوابق…' : 'سوابق عضو در دسترس نیست'} text={loadState === 'unavailable' ? 'لطفاً بعداً دوباره تلاش کنید.' : ''} />;
  return <PageShell eyebrow="سوابق و اطلاعات" title={member.name} text="صفحه اختصاصی عضو هیئت‌مدیره">
    <article className="profile-panel glass-card">
      {member.photoUrl ? <img src={member.photoUrl} alt={`تصویر ${member.name}`} /> : <span className="profile-avatar" aria-hidden="true"><UserRound size={64} /></span>}
      <div><span className="person-role">{member.role}</span><h2>{member.name}</h2>{member.education && <p><GraduationCap size={16} />{member.education}</p>}{member.biography && <p><BriefcaseBusiness size={16} />{member.biography}</p>}{(member.termStart || member.termEnd) && <p><BadgeCheck size={16} />دورهٔ مسئولیت: {member.termStart ? new Date(member.termStart).toLocaleDateString('fa-IR') : '—'} تا {member.termEnd ? new Date(member.termEnd).toLocaleDateString('fa-IR') : '—'}</p>}<a className="button person-button" href="#/deputies"><ArrowLeft size={15} /> بازگشت به ساختار سازمان</a></div>
    </article>
  </PageShell>;
}

function DeputiesPage() {
  const [items, setItems] = useState([]);
  const [loadState, setLoadState] = useState('loading');
  useEffect(() => {
    let active = true;
    async function loadUnits() {
      try {
        const response = await fetch('/api/organization/units');
        if (!response.ok) throw new Error('ساختار سازمان در دسترس نیست.');
        const data = await response.json();
        if (!active) return;
        const activeUnits = Array.isArray(data.units) ? data.units : [];
        setItems(activeUnits);
        setLoadState(activeUnits.length ? 'ready' : 'empty');
      } catch {
        if (active) setLoadState('unavailable');
      }
    }
    loadUnits();
    return () => { active = false; };
  }, []);
  return <PageShell eyebrow="ساختار سازمان" title="ساختار سازمان" text="واحدهای اجرایی و شرح وظایف سازمان را در این صفحه ببینید.">
    {loadState === 'loading' && <div className="content-empty" role="status">در حال دریافت ساختار رسمی سازمان…</div>}
    {loadState === 'unavailable' && <div className="content-empty" role="status"><BriefcaseBusiness size={26} /><div><h3>ساختار سازمان موقتاً در دسترس نیست</h3><p>لطفاً بعداً دوباره تلاش کنید.</p></div></div>}
    {loadState === 'empty' && <div className="content-empty" role="status"><BriefcaseBusiness size={26} /><div><h3>اطلاعات ساختار هنوز منتشر نشده است</h3><p>واحدها و مسئولان پس از تأیید سازمان در این بخش نمایش داده می‌شوند.</p></div></div>}
    {loadState === 'ready' && <div className="deputy-grid">
      {items.map((unit, index) => <motion.a className="deputy-card glass-card" href={`#/deputies/${encodeURIComponent(unit.slug)}`} key={unit._id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * .05 }}>
        <span className="deputy-icon" aria-hidden="true"><BriefcaseBusiness size={28} /></span>
        <span className="person-role">واحد سازمانی</span><h2>{unit.title}</h2>{unit.leadName && <p><UserRound size={15} />{unit.leadName}</p>}<span className="text-link">شرح وظایف <ArrowLeft size={15} /></span>
      </motion.a>)}
    </div>}
  </PageShell>;
}

function DeputyProfile({ slug }) {
  const [unit, setUnit] = useState(null);
  const [loadState, setLoadState] = useState('loading');
  useEffect(() => {
    let active = true;
    async function loadUnit() {
      try {
        const response = await fetch(`/api/organization/units/${encodeURIComponent(slug)}`);
        if (response.status === 404) {
          if (active) setLoadState('not-found');
          return;
        }
        if (!response.ok) throw new Error('اطلاعات واحد سازمانی در دسترس نیست.');
        const data = await response.json();
        if (active) {
          setUnit(data.unit);
          setLoadState('ready');
        }
      } catch {
        if (active) setLoadState('unavailable');
      }
    }
    loadUnit();
    return () => { active = false; };
  }, [slug]);
  if (loadState === 'not-found') return <NotFound />;
  if (loadState !== 'ready') return <PageShell eyebrow="ساختار سازمان" title={loadState === 'loading' ? 'در حال دریافت اطلاعات…' : 'اطلاعات واحد در دسترس نیست'} text={loadState === 'unavailable' ? 'لطفاً بعداً دوباره تلاش کنید.' : ''} />;
  return <PageShell eyebrow="شرح وظایف و ارتباط" title={unit.title} text={unit.leadName}>
    <article className="profile-panel glass-card">
      <span className="profile-avatar" aria-hidden="true"><BriefcaseBusiness size={64} /></span>
      <div><span className="person-role">مسئولیت‌ها</span><h2>{unit.title}</h2>{unit.duties && <p>{unit.duties}</p>}{unit.leadName && <p><UserRound size={16} />مسئول واحد: {unit.leadName}</p>}<p><Phone size={16} />اطلاعات تماس رسمی هنوز اعلام نشده است.</p><a className="button person-button" href="#contact">راهنمایی و مشاوره <ArrowLeft size={15} /></a><a className="plain-back" href="#/deputies">فهرست واحدها</a></div>
    </article>
  </PageShell>;
}

function TariffsPage() {
  const maxAmount = visitTariffs[visitTariffs.length - 1][1];
  return <PageShell eyebrow="تعرفه‌های مصوب ۱۴۰۵" title="تعرفه خدمات پزشکی" text="مبالغ زیر بر اساس تصاویر ارسالی و به ریال درج شده‌اند؛ پیش از استفاده اجرایی، اصل ابلاغیه و شرایط بیمه را بررسی کنید.">
    <section className="tariff-chart glass-card" aria-labelledby="visit-chart-title">
      <div className="tariff-heading"><span className="tariff-icon"><FileText size={22} /></span><div><h2 id="visit-chart-title">ویزیت بخش خصوصی · سال ۱۴۰۵</h2><p>مقایسه مبلغ آزاد و مبلغ بیمه در ابلاغیه ارسالی</p></div><span className="rial-badge">ریال</span></div>
      <div className="chart-legend"><span><i className="free-key" /> مبلغ آزاد</span><span><i className="insurance-key" /> مبلغ بیمه</span></div>
      <div className="tariff-bars">{visitTariffs.map(([name, free, insurance]) => <div className="tariff-row" key={name}>
        <div className="tariff-label"><b>{name}</b><span>آزاد: {free.toLocaleString('fa-IR')} · بیمه: {insurance.toLocaleString('fa-IR')}</span></div>
        <div className="tariff-bar-track"><span className="tariff-bar-free" style={{ width: `${(free / maxAmount) * 100}%` }} /><span className="tariff-bar-insurance" style={{ width: `${(insurance / maxAmount) * 100}%` }} /></div>
      </div>)}</div>
      <div className="tariff-table-scroll"><table className="tariff-table"><thead><tr><th>نوع خدمت</th><th>مبلغ آزاد (ریال)</th><th>مبلغ بیمه (ریال)</th></tr></thead><tbody>{visitTariffs.map(([name, free, insurance]) => <tr key={name}><th scope="row">{name}</th><td>{free.toLocaleString('fa-IR')}</td><td>{insurance.toLocaleString('fa-IR')}</td></tr>)}</tbody></table></div>
    </section>
    <section className="tariff-sources" aria-labelledby="tariff-source-title">
      <div className="section-heading"><div><span className="section-tag">سندهای پیوست</span><h2 id="tariff-source-title">جدول‌های تعرفه ارسالی</h2><p>برای خواندن تمام ردیف‌ها و مبالغ، تصویر هر صفحه را باز کنید.</p></div></div>
      <div className="tariff-source-grid">{tariffSources.map((source) => <a className="tariff-source glass-card" href={source.image} target="_blank" rel="noreferrer" key={source.image}>
        <img src={source.image} alt={source.title} loading="lazy" /><div><h3>{source.title}</h3><p>{source.detail}</p><span>مشاهده تصویر کامل <ArrowUpLeft size={15} /></span></div>
      </a>)}</div>
    </section>
    <p className="content-disclaimer"><FileText size={17} /> تعرفه‌های دندان‌پزشکی و پرستاری از روی اصل تصاویر قابل بررسی‌اند؛ اعداد جدول مقایسه فقط برای ویزیت درج شده‌اند تا از خطای خوانش اسکن جلوگیری شود. پیش از هر تصمیم اجرایی، آخرین ابلاغیه و شرایط بیمه را از <a href="https://www.irimc.org/" target="_blank" rel="noreferrer">درگاه مرکزی نظام پزشکی</a> بررسی کنید.</p>
  </PageShell>;
}

function ServiceGuidePage() {
  const audiences = ['اعضا', 'اعضا و مردم', 'نهادها', 'عموم'];
  return <PageShell eyebrow="راهنمای خدمات" title="سامانه‌های رسمی و خدمات محلی" text="مسیرهای کشوریِ زیر از درگاه‌های رسمی سازمان پیوند داده شده‌اند. درخواست‌های محلی سایت ایلام جداگانه مشخص شده‌اند و جایگزین سامانه‌های رسمی نیستند.">
    <div className="service-guide-groups">
      {audiences.map((audience) => <section className="service-guide-group" key={audience}>
        <h2>{audience === 'اعضا و مردم' ? 'خدمات اعضا و شهروندان' : audience === 'عموم' ? 'خدمات عمومی و راهنماها' : audience === 'نهادها' ? 'استعلام برای نهادها' : 'خدمات اعضای نظام پزشکی'}</h2>
        <div className="service-guide-grid">{officialServices.filter((service) => service.audience === audience).map(({ icon: Icon, title, text, href }) => <a className="service-guide-card glass-card" href={href} target="_blank" rel="noreferrer" key={title}>
          <span className="service-guide-icon"><Icon size={22} /></span><span className="service-guide-audience">{audience}</span><h3>{title}</h3><p>{text}</p><span className="service-guide-link">رفتن به درگاه رسمی <ExternalLink size={15} /></span>
        </a>)}</div>
      </section>)}
      <section className="service-guide-group">
        <h2>درخواست‌های محلی سایت ایلام</h2>
        <div className="service-guide-grid">
          <a className="service-guide-card glass-card" href="#/doctor-register"><span className="service-guide-icon"><UserRound size={22} /></span><span className="service-guide-audience">پروفایل محلی</span><h3>درخواست ثبت پروفایل پزشک</h3><p>برای اعضایی که شماره نظام پزشکی دارند؛ پس از بررسی سازمان، امکان نمایش در فهرست محلی فراهم می‌شود. برای عضویت یا دریافت شماره، از مسیر رسمی بالاتر استفاده کنید.</p><span className="service-guide-link">ثبت درخواست محلی <ArrowLeft size={15} /></span></a>
          <a className="service-guide-card glass-card" href="#/complaints"><span className="service-guide-icon"><ShieldCheck size={22} /></span><span className="service-guide-audience">درخواست اولیه</span><h3>ثبت و پیگیری محلی</h3><p>برای درخواست اولیه به سایت ایلام؛ شکایت رسمی و انتظامی باید مطابق راهنمای مرجع رسمی ثبت شود.</p><span className="service-guide-link">ثبت درخواست محلی <ArrowLeft size={15} /></span></a>
          <a className="service-guide-card glass-card" href="#/advertising"><span className="service-guide-icon"><Megaphone size={22} /></span><span className="service-guide-audience">بررسی داخلی</span><h3>درخواست تبلیغات پزشکی</h3><p>فرم محلی برای دریافت درخواست و پیگیری داخلی است و به‌تنهایی مجوز تبلیغات صادر نمی‌کند.</p><span className="service-guide-link">ثبت درخواست محلی <ArrowLeft size={15} /></span></a>
        </div>
      </section>
    </div>
  </PageShell>;
}

function DoctorRegistrationPage() {
  const [form, setForm] = useState({ name: '', phone: '', membershipNumber: '', specialty: '', title: '', education: '' });
  const [photoPreview, setPhotoPreview] = useState('');
  const [photoFile, setPhotoFile] = useState(null);
  const [code, setCode] = useState('');
  const [step, setStep] = useState('details');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState(false);

  function update(key, value) { setForm((current) => ({ ...current, [key]: value })); }
  function selectPhoto(file) {
    setMessage('');
    if (!file) return false;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 600 * 1024) {
      if (photoPreview) URL.revokeObjectURL(photoPreview);
      setPhotoFile(null);
      setPhotoPreview('');
      setError(true); setMessage('تصویر باید JPG، PNG یا WebP و حداکثر ۶۰۰ کیلوبایت باشد.'); return false;
    }
    if (photoPreview) URL.revokeObjectURL(photoPreview);
    setPhotoFile(file);
    setPhotoPreview(URL.createObjectURL(file));
    setError(false);
    return true;
  }
  async function requestCode(event) {
    event.preventDefault(); setBusy(true); setMessage(''); setError(false);
    try {
      const response = await fetch('/api/doctors/registration/request-otp', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ phone: form.phone }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'ارسال رمز تأیید انجام نشد.');
      setStep('verify'); setMessage(data.developmentCode ? `رمز آزمایشی محیط توسعه: ${data.developmentCode}` : 'رمز یکبارمصرف ارسال شد؛ شماره همراه خود را بررسی کنید.');
    } catch (requestError) { setError(true); setMessage(requestError.message || 'اتصال به سامانه برقرار نشد.'); }
    finally { setBusy(false); }
  }
  async function finishRegistration(event) {
    event.preventDefault(); setBusy(true); setMessage(''); setError(false);
    try {
      const payload = new FormData();
      Object.entries({ ...form, code }).forEach(([key, value]) => payload.append(key, value));
      if (photoFile) payload.append('photo', photoFile);
      const response = await fetch('/api/doctors/registration/verify-otp', { method: 'POST', body: payload });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'ثبت درخواست انجام نشد.');
      setStep('done'); setMessage(data.message || 'درخواست شما ثبت شد و پس از بررسی مدارک در فهرست پزشکان نمایش داده خواهد شد.');
    } catch (requestError) { setError(true); setMessage(requestError.message || 'اتصال به سامانه برقرار نشد.'); }
    finally { setBusy(false); }
  }

  return <PageShell eyebrow="فهرست محلی پزشکان" title="درخواست ثبت پروفایل پزشک" text="این فرم برای ثبت پروفایل در فهرست محلی سایت ایلام است و جایگزین ثبت‌نام یا دریافت شماره نظام پزشکی نیست. برای ثبت‌نام رسمی از درگاه مرکزی اقدام کنید.">
    <a className="official-registration-link" href="https://www.irimc.org/registration" target="_blank" rel="noreferrer">رفتن به راهنمای ثبت‌نام رسمی نظام پزشکی <ExternalLink size={16} /></a>
    <div className="registration-layout">
      <form className="registration-form glass-card" onSubmit={step === 'details' ? requestCode : finishRegistration}>
        <div className="registration-progress"><span className={step !== 'details' ? 'current' : 'active'}>۱. مشخصات</span><i /><span className={step !== 'details' ? 'active' : ''}>۲. تأیید شماره</span></div>
        {step === 'done' ? <div className="registration-success"><span><Check size={28} /></span><h2>درخواست ثبت شد</h2><p>{message}</p><a className="button person-button" href="#/doctor-register">ثبت پزشک دیگر <ArrowLeft size={15} /></a></div> : <>
          {step === 'details' ? <>
            <label>نام و نام خانوادگی<input required minLength="3" maxLength="120" value={form.name} onChange={(event) => update('name', event.target.value)} autoComplete="name" /></label>
            <div className="form-row"><label>شماره نظام پزشکی<input required inputMode="numeric" minLength="4" maxLength="16" value={form.membershipNumber} onChange={(event) => update('membershipNumber', normalizeDigits(event.target.value))} /></label><label>شماره همراه<input required pattern="09[0-9]{9}" inputMode="numeric" autoComplete="tel" value={form.phone} onChange={(event) => update('phone', normalizeDigits(event.target.value))} placeholder="۰۹۱۲۳۴۵۶۷۸۹" /></label></div>
            <div className="form-row"><label>تخصص<input required maxLength="80" value={form.specialty} onChange={(event) => update('specialty', event.target.value)} placeholder="مثلاً پزشک عمومی" /></label><label>عنوان شغلی<input required maxLength="100" value={form.title} onChange={(event) => update('title', event.target.value)} /></label></div>
            <label>مدرک تحصیلی<input required maxLength="120" value={form.education} onChange={(event) => update('education', event.target.value)} /></label>
            <label className="photo-upload"><span><Upload size={17} /> تصویر پرسنلی (حداکثر ۶۰۰ کیلوبایت)</span><input type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => { if (!selectPhoto(event.target.files?.[0])) event.target.value = ''; }} required />{photoPreview && <img src={photoPreview} alt="پیش‌نمایش تصویر پروفایل" />}</label>
            <p className="verification-note"><ShieldCheck size={16} /> کد پیامکی فقط دسترسی به شماره همراه را تأیید می‌کند. تطبیق نام مالک سیم‌کارت نیازمند سرویس رسمی احراز هویت است.</p>
            <button className="button button-primary form-submit" disabled={busy}>{busy ? 'در حال ارسال…' : 'دریافت کد تأیید'} <ArrowLeft size={16} /></button>
          </> : <>
            <div className="otp-intro"><span><Phone size={19} /></span><h2>کد ارسال‌شده را وارد کنید</h2><p>کد پیامکی برای شماره {form.phone} فرستاده شد.</p></div>
            <label>کد یکبارمصرف<input required minLength="6" maxLength="6" inputMode="numeric" autoComplete="one-time-code" value={code} onChange={(event) => setCode(normalizeDigits(event.target.value))} /></label>
            <button className="button button-primary form-submit" disabled={busy}>{busy ? 'در حال بررسی…' : 'تأیید و ثبت درخواست'} <Check size={16} /></button>
            <button className="plain-back" type="button" onClick={() => setStep('details')}>ویرایش مشخصات</button>
          </>}
        </>}
        {message && step !== 'done' && <p className={error ? 'form-status form-error' : 'form-status'} role="status">{message}</p>}
      </form>
      <aside className="registration-aside glass-card"><span className="aside-icon"><IdCard size={24} /></span><h2>شرایط بررسی درخواست</h2><ul><li><Check size={15} />شماره همراه با رمز یکبارمصرف تأیید می‌شود.</li><li><Check size={15} />اطلاعات عضویت و پروانه باید توسط سازمان بررسی شود.</li><li><Check size={15} />کد پیامکی به‌تنهایی هویت یا مالکیت شماره نظام پزشکی را تأیید نمی‌کند.</li><li><Check size={15} />پروفایل تا پایان بررسی در جست‌وجوی عمومی نمایش داده نمی‌شود.</li></ul><p>برای راهنمایی محلی از <a href="#contact">بخش تماس با ما</a> استفاده کنید.</p></aside>
    </div>
  </PageShell>;
}

function MemberWelfarePage() {
  return <PageShell eyebrow="خدمات اعضا" title="حمایت و رفاه اعضا" text="اطلاعات تسهیلات و خدمات رفاهی ویژه اعضای سازمان را از مسیر رسمی پیگیری کنید.">
    <section className="member-welfare-card glass-card">
      <span className="service-guide-icon"><HeartHandshake size={28} /></span>
      <div><h2>درگاه خدمات اعضا</h2><p>جزئیات برنامه‌های حمایتی، شرایط استفاده و اطلاعیه‌های مرتبط باید از سوی سازمان تأیید و اعلام شود. برای مشاهده اطلاعات به‌روز به پرتال اعضا مراجعه کنید.</p>
        <a className="button button-primary" href="https://desktop.irimc.org/" target="_blank" rel="noreferrer">ورود به پرتال اعضا <ExternalLink size={16} /></a>
      </div>
    </section>
  </PageShell>;
}

function ComplaintPage() {
  const [mode, setMode] = useState('submit');
  const [form, setForm] = useState({ name: '', phone: '', nationalId: '', email: '', subject: '', category: 'خدمات سازمان', against: '', description: '', occurredAt: '', location: '' });
  const [files, setFiles] = useState([]);
  const [tracking, setTracking] = useState({ ticketId: '', phone: '' });
  const [status, setStatus] = useState({ loading: false, message: '', error: false });
  const [tracked, setTracked] = useState(null);

  function update(key, value) { setForm((current) => ({ ...current, [key]: value })); }
  async function submit(event) {
    event.preventDefault();
    setStatus({ loading: true, message: '', error: false });
    try {
      const payload = new FormData();
      Object.entries(form).forEach(([key, value]) => payload.append(key, value));
      files.forEach((file) => payload.append('attachments', file));
      const response = await fetch('/api/complaints', { method: 'POST', body: payload });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'ثبت شکایت انجام نشد.');
      setStatus({ loading: false, message: `شکایت ثبت شد. کد رهگیری: ${data.ticketId}`, error: false });
      setForm({ name: '', phone: '', nationalId: '', email: '', subject: '', category: 'خدمات سازمان', against: '', description: '', occurredAt: '', location: '' });
      setFiles([]);
    } catch (error) {
      setStatus({ loading: false, message: error.message || 'ارتباط با سامانه برقرار نشد.', error: true });
    }
  }

  return <PageShell eyebrow="ثبت و پیگیری" title="ثبت و پیگیری شکایات مردمی" text="این فرم برای ثبت اولیه و پیگیری شکایت‌های مردمی از خدمات و امور حرفه‌ای است و جایگزین فرآیند رسمی قانونی و انتظامی نیست.">
    <div className="service-tab-list" role="tablist" aria-label="عملیات شکایت">
      <button type="button" role="tab" aria-selected={mode === 'submit'} className={mode === 'submit' ? 'active' : ''} onClick={() => setMode('submit')}>ثبت شکایت</button>
      <button type="button" role="tab" aria-selected={mode === 'track'} className={mode === 'track' ? 'active' : ''} onClick={() => setMode('track')}>پیگیری شکایت</button>
    </div>
    {mode === 'submit' ? <form className="registration-layout" onSubmit={submit}>
      <div className="registration-form glass-card">
        <div className="form-row">
          <label>نام و نام خانوادگی<input required minLength="3" maxLength="100" value={form.name} onChange={(event) => update('name', event.target.value)} /></label>
          <label>شماره همراه<input required pattern="09[0-9]{9}" inputMode="numeric" value={form.phone} onChange={(event) => update('phone', normalizeDigits(event.target.value))} /></label>
        </div>
        <div className="form-row">
          <label>کد ملی اختیاری<input inputMode="numeric" maxLength="10" value={form.nationalId} onChange={(event) => update('nationalId', normalizeDigits(event.target.value))} /></label>
          <label>ایمیل اختیاری<input type="email" maxLength="160" value={form.email} onChange={(event) => update('email', event.target.value)} /></label>
        </div>
        <label>موضوع شکایت<input required maxLength="160" value={form.subject} onChange={(event) => update('subject', event.target.value)} /></label>
        <div className="form-row">
          <label>دسته‌بندی<select value={form.category} onChange={(event) => update('category', event.target.value)}><option>خدمات سازمان</option><option>رفتار حرفه‌ای</option><option>مجوز یا پروانه</option><option>اطلاعیه یا تعرفه</option><option>موضوع دیگری</option></select></label>
          <label>شخص یا مجموعه مورد شکایت<input maxLength="160" value={form.against} onChange={(event) => update('against', event.target.value)} /></label>
        </div>
        <div className="form-row">
          <label>تاریخ وقوع<input type="date" value={form.occurredAt} onChange={(event) => update('occurredAt', event.target.value)} /></label>
          <label>محل وقوع<input maxLength="200" value={form.location} onChange={(event) => update('location', event.target.value)} /></label>
        </div>
        <label>شرح کامل<textarea required minLength="20" maxLength="4000" rows="5" value={form.description} onChange={(event) => update('description', event.target.value)} /></label>
        <label className="photo-upload"><span><Upload size={17} /> پیوست‌ها تا ۵ فایل، هر فایل حداکثر ۵ مگابایت</span><input type="file" multiple accept=".pdf,image/jpeg,image/png" onChange={(event) => setFiles(Array.from(event.target.files || []).slice(0, 5))} /></label>
        {status.message && <p className={status.error ? 'form-status form-error' : 'form-status'}>{status.message}</p>}
        <button className="button button-primary form-submit" disabled={status.loading}>{status.loading ? 'در حال ثبت…' : 'ثبت شکایت'} <ArrowLeft size={16} /></button>
      </div>
      <aside className="registration-aside glass-card"><span className="aside-icon"><ShieldCheck size={24} /></span><h2>حفظ حریم خصوصی و مسیر رسمی</h2><ul><li><Check size={15} />مدارک فقط برای افراد مجاز قابل دسترس است.</li><li><Check size={15} />پیگیری این فرم با کد رهگیری و شماره همراه انجام می‌شود.</li><li><Check size={15} />این فرم جایگزین شکایت رسمی یا انتظامی نیست.</li></ul><a href="https://www.irimc.org/complaint" target="_blank" rel="noreferrer">مطالعه راهنمای شکایت رسمی <ExternalLink size={14} /></a></aside>
    </form> : <form className="registration-layout" onSubmit={async (event) => {
      event.preventDefault();
      setStatus({ loading: true, message: '', error: false });
      setTracked(null);
      try {
        const response = await fetch('/api/complaints/track', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(tracking) });
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || 'پیگیری انجام نشد.');
        setTracked(data.complaint);
      } catch (error) { setStatus({ loading: false, message: error.message, error: true }); return; }
      setStatus({ loading: false, message: '', error: false });
    }}>
      <div className="registration-form glass-card">
        <label>کد رهگیری<input required value={tracking.ticketId} onChange={(event) => setTracking((current) => ({ ...current, ticketId: normalizeDigits(event.target.value) }))} placeholder="CM-..." /></label>
        <label>شماره همراه<input required pattern="09[0-9]{9}" inputMode="numeric" value={tracking.phone} onChange={(event) => setTracking((current) => ({ ...current, phone: normalizeDigits(event.target.value) }))} /></label>
        <button className="button button-primary form-submit" disabled={status.loading}>{status.loading ? 'در حال بررسی…' : 'نمایش وضعیت'} <ArrowLeft size={16} /></button>
        {status.message && <p className={status.error ? 'form-status form-error' : 'form-status'}>{status.message}</p>}
        {tracked && <div className="complaint-result"><h2>{tracked.subject}</h2><p>شماره پرونده: <b>{tracked.ticketId}</b></p><p>وضعیت فعلی: <b>{tracked.status}</b></p>{tracked.publicResponse && <p>{tracked.publicResponse}</p>}<div className="complaint-timeline">{tracked.timeline.map((item, index) => <div key={`${item.status}-${index}`}><b>{item.title}</b><span>{item.description}</span><small>{item.changedAt ? new Date(item.changedAt).toLocaleString('fa-IR') : ''}</small></div>)}</div></div>}
      </div>
      <aside className="registration-aside glass-card"><h2>اطلاعات قابل مشاهده</h2><p>فقط وضعیت، مراحل عمومی، توضیحات قابل انتشار و پاسخ نهایی نمایش داده می‌شود.</p></aside>
    </form>}
  </PageShell>;
}
function AdvertisingPage() {
  const [mode, setMode] = useState('submit');
  const [form, setForm] = useState({ applicantName: '', phone: '', organizationName: '', advertisementType: 'تبلیغات اینترنتی', mediaPlatform: '', description: '' });
  const [files, setFiles] = useState([]);
  const [fileError, setFileError] = useState('');
  const attachmentInputRef = useRef(null);
  const [tracking, setTracking] = useState({ ticketId: '', phone: '' });
  const [status, setStatus] = useState({ loading: false, message: '', error: false });
  const [tracked, setTracked] = useState(null);

  function update(key, value) { setForm((current) => ({ ...current, [key]: value })); }
  function selectAttachments(event) {
    const selected = Array.from(event.currentTarget.files || []);
    const invalidType = selected.find((file) => !['application/pdf', 'image/jpeg', 'image/png'].includes(file.type));
    const oversized = selected.find((file) => file.size > 5 * 1024 * 1024);
    if (selected.length > 5 || invalidType || oversized) {
      setFiles([]);
      event.currentTarget.value = '';
      setFileError(selected.length > 5 ? 'حداکثر ۵ فایل می‌توانید پیوست کنید.' : invalidType ? 'فرمت مجاز فایل‌ها PDF، JPG یا PNG است.' : 'حجم هر فایل نباید بیشتر از ۵ مگابایت باشد.');
      return;
    }
    setFiles(selected);
    setFileError('');
  }
  function clearAttachments() {
    setFiles([]);
    setFileError('');
    if (attachmentInputRef.current) attachmentInputRef.current.value = '';
  }
  function changeMode(nextMode) {
    setMode(nextMode);
    setStatus({ loading: false, message: '', error: false });
    setTracked(null);
  }
  async function submit(event) {
    event.preventDefault();
    if (fileError) {
      setStatus({ loading: false, message: fileError, error: true });
      return;
    }
    setStatus({ loading: true, message: '', error: false });
    try {
      const payload = new FormData();
      Object.entries(form).forEach(([key, value]) => payload.append(key, value));
      files.forEach((file) => payload.append('attachments', file));
      const response = await fetch('/api/advertising', { method: 'POST', body: payload });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'ثبت درخواست انجام نشد.');
      setStatus({ loading: false, message: `${data.notice} کد رهگیری داخلی: ${data.ticketId}`, error: false });
      setForm({ applicantName: '', phone: '', organizationName: '', advertisementType: 'تبلیغات اینترنتی', mediaPlatform: '', description: '' });
      clearAttachments();
    } catch (error) {
      setStatus({ loading: false, message: error.message || 'ارتباط با سامانه برقرار نشد.', error: true });
    }
  }

  async function track(event) {
    event.preventDefault();
    setStatus({ loading: true, message: '', error: false });
    setTracked(null);
    try {
      const response = await fetch('/api/advertising/track', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(tracking) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'پیگیری انجام نشد.');
      setTracked(data.request);
    } catch (error) {
      setStatus({ loading: false, message: error.message || 'پیگیری درخواست انجام نشد.', error: true });
      return;
    }
    setStatus({ loading: false, message: '', error: false });
  }

  return <PageShell eyebrow="تبلیغات پزشکی" title="درخواست بررسی داخلی تبلیغات" text="این صفحه درخواست داخلی بررسی را ثبت می‌کند و مجوز رسمی صادر نمی‌کند. ضوابط و مسیر اعلام‌شده از سوی سازمان مرکزی را در راهنمای رسمی بخوانید.">
    <div className="advertising-workflow">
      <div className="service-tab-list" role="tablist" aria-label="عملیات درخواست تبلیغات">
        <button type="button" role="tab" aria-selected={mode === 'submit'} className={mode === 'submit' ? 'active' : ''} onClick={() => changeMode('submit')}>ثبت درخواست بررسی</button>
        <button type="button" role="tab" aria-selected={mode === 'track'} className={mode === 'track' ? 'active' : ''} onClick={() => changeMode('track')}>پیگیری درخواست داخلی</button>
        <a href="https://www.irimc.org/requestpermission" target="_blank" rel="noreferrer">راهنمای رسمی تبلیغات <ArrowUpLeft size={15} /></a>
      </div>
      {mode === 'submit' ? <form className="registration-layout" onSubmit={submit}>
        <div className="registration-form glass-card">
          <div className="form-row">
            <label>نام متقاضی<input required minLength="3" maxLength="120" autoComplete="name" value={form.applicantName} onChange={(event) => update('applicantName', event.target.value)} /></label>
            <label>شماره همراه<input required pattern="09[0-9]{9}" inputMode="numeric" autoComplete="tel-national" value={form.phone} onChange={(event) => update('phone', normalizeDigits(event.target.value))} /></label>
          </div>
          <label>نام مجموعه یا مرکز (اختیاری)<input maxLength="160" value={form.organizationName} onChange={(event) => update('organizationName', event.target.value)} /></label>
          <div className="form-row">
            <label>نوع تبلیغ<select value={form.advertisementType} onChange={(event) => update('advertisementType', event.target.value)}><option>تبلیغات اینترنتی</option><option>تبلیغات محیطی</option><option>تبلیغات چاپی</option><option>تبلیغات رسانه‌ای</option></select></label>
            <label>رسانه یا بستر تبلیغ<input required maxLength="120" value={form.mediaPlatform} onChange={(event) => update('mediaPlatform', event.target.value)} placeholder="وب‌سایت، اینستاگرام، بیلبورد..." /></label>
          </div>
          <label>شرح درخواست<textarea required minLength="20" maxLength="4000" rows="5" value={form.description} onChange={(event) => update('description', event.target.value)} /></label>
          <label className="photo-upload"><span><Upload size={17} /> پیوست اختیاری: PDF، JPG یا PNG؛ حداکثر ۵ فایل و هر فایل ۵ مگابایت</span><input ref={attachmentInputRef} type="file" multiple accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png" onChange={selectAttachments} /></label>
          {fileError && <div className="advertising-file-error" role="alert"><span>{fileError}</span><button type="button" onClick={clearAttachments}>ادامه بدون پیوست</button></div>}
          {files.length > 0 && <div className="advertising-attachments"><div><b>{files.length} فایل انتخاب شده</b><button type="button" onClick={clearAttachments}><X size={15} /> حذف فایل‌ها</button></div><ul>{files.map((file) => <li key={`${file.name}-${file.lastModified}`}><FileText size={15} /><span>{file.name}</span><small>{(file.size / (1024 * 1024)).toFixed(2)} مگابایت</small></li>)}</ul></div>}
          {status.message && <p className={status.error ? 'form-status form-error' : 'form-status'} role={status.error ? 'alert' : 'status'}>{status.message}</p>}
          <button className="button button-primary form-submit" disabled={status.loading}>{status.loading ? 'در حال ثبت…' : 'ثبت درخواست بررسی'} <ArrowLeft size={16} /></button>
        </div>
        <aside className="registration-aside advertising-aside glass-card"><span className="aside-icon"><ShieldCheck size={24} /></span><h2>راهنمای مرجع رسمی</h2><p>فرم این سایت فقط برای پیگیری داخلی است. این صفحه مجوز صادر نمی‌کند و وضعیت درخواست رسمی را نشان نمی‌دهد.</p><ul><li><Check size={15} />پیش از اقدام، ضوابط را در درگاه مرکزی بخوانید.</li><li><Check size={15} />برای پیگیری این فرم، کد داخلی و شماره همراه لازم است.</li><li><Check size={15} />مدارک محرمانه یا اطلاعات پزشکی افراد را پیوست نکنید.</li></ul><a className="button button-primary" href="https://www.irimc.org/requestpermission" target="_blank" rel="noreferrer">مطالعه راهنمای رسمی <ArrowUpLeft size={15} /></a></aside>
      </form> : <form className="registration-layout" onSubmit={track}>
        <div className="registration-form glass-card">
          <label>کد رهگیری داخلی<input required pattern="AD-[A-Z0-9]{10}" maxLength="13" autoCapitalize="characters" value={tracking.ticketId} onChange={(event) => setTracking((current) => ({ ...current, ticketId: event.target.value.toUpperCase() }))} placeholder="AD-XXXXXXXXXX" /></label>
          <label>شماره همراه<input required pattern="09[0-9]{9}" inputMode="numeric" autoComplete="tel-national" value={tracking.phone} onChange={(event) => setTracking((current) => ({ ...current, phone: normalizeDigits(event.target.value) }))} /></label>
          <button className="button button-primary form-submit" disabled={status.loading}>{status.loading ? 'در حال بررسی…' : 'نمایش وضعیت'} <ArrowLeft size={16} /></button>
          {status.message && <p className={status.error ? 'form-status form-error' : 'form-status'} role={status.error ? 'alert' : 'status'}>{status.message}</p>}
          {tracked && <div className="complaint-result"><h2>{tracked.advertisementType}</h2><p>کد رهگیری داخلی: <b>{tracked.ticketId}</b></p><p>رسانه: <b>{tracked.mediaPlatform}</b></p><p>وضعیت درخواست: <b>{tracked.status}</b></p><p>{tracked.notice}</p>{tracked.statusHistory?.length > 0 && <div className="complaint-timeline">{tracked.statusHistory.map((item, index) => <div key={`${item.status}-${index}`}><b>{item.status}</b>{item.publicDescription && <span>{item.publicDescription}</span>}<small>{item.changedAt ? new Date(item.changedAt).toLocaleString('fa-IR') : ''}</small></div>)}</div>}</div>}
        </div>
        <aside className="registration-aside advertising-aside glass-card"><span className="aside-icon"><ShieldCheck size={24} /></span><h2>درخواست داخلی سایت</h2><p>کد این صفحه فقط وضعیت درخواست داخلی را نشان می‌دهد و شناسه یا وضعیت پروندهٔ مرجع رسمی نیست.</p><a className="button button-primary" href="https://www.irimc.org/requestpermission" target="_blank" rel="noreferrer">مشاهده راهنمای رسمی <ArrowUpLeft size={15} /></a></aside>
      </form>}
    </div>
  </PageShell>;
}

function NotFound() {
  return <PageShell eyebrow="صفحه پیدا نشد" title="این صفحه در دسترس نیست"><a className="button person-button" href="#/deputies">بازگشت به ساختار سازمان <ArrowLeft size={15} /></a></PageShell>;
}

export default function OrganizationPage({ path }) {
  const [root, encodedSlug] = path.split('/');
  let slug = encodedSlug;
  try {
    slug = decodeURIComponent(encodedSlug || '');
  } catch {
    return <NotFound />;
  }
  if (root === 'board' && slug) return <BoardProfile slug={slug} />;
  if (root === 'board') return <BoardPage />;
  if (root === 'deputies' && slug) return <DeputyProfile slug={slug} />;
  if (root === 'deputies') return <DeputiesPage />;
  if (root === 'tariffs') return <TariffsPage />;
  if (root === 'service-guide') return <ServiceGuidePage />;
  if (root === 'member-welfare') return <MemberWelfarePage />;
  if (root === 'doctor-register') return <DoctorRegistrationPage />;
  if (root === 'complaints') return <ComplaintPage />;
  if (root === 'advertising') return <AdvertisingPage />;
  return <NotFound />;
}


