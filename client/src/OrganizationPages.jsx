const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;
import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft, ArrowUpLeft, BadgeCheck, BriefcaseBusiness, Check, ChevronRight,
  FileText, GraduationCap, HeartPulse, IdCard, Phone, ShieldCheck, Upload,
  UserRound,
} from 'lucide-react';

const boardMembers = Array.from({ length: 7 }, (_, index) => ({
  slug: `member-${index + 1}`,
  name: 'نام و نام خانوادگی عضو هیئت‌مدیره',
  role: 'سمت در حال تکمیل',
  education: 'مدرک تحصیلی پس از تأیید سازمان درج می‌شود',
}));

const deputies = [
  { slug: 'members', title: 'معاونت امور اعضا و پروانه‌ها', lead: 'نام معاون در حال تکمیل', duties: 'پاسخ‌گویی به امور اعضا، پیگیری درخواست‌های پروانه و راهنمایی فرایندهای اداری.' },
  { slug: 'education', title: 'معاونت آموزش و پژوهش', lead: 'نام معاون در حال تکمیل', duties: 'هماهنگی برنامه‌های آموزش مداوم، بازآموزی و رویدادهای علمی استان.' },
  { slug: 'supervision', title: 'معاونت نظارت و رسیدگی', lead: 'نام معاون در حال تکمیل', duties: 'راهنمایی درباره مسیرهای نظارتی و ارجاع درخواست‌ها به مراجع ذی‌ربط.' },
  { slug: 'support', title: 'معاونت پشتیبانی و رفاه', lead: 'نام معاون در حال تکمیل', duties: 'پیگیری پشتیبانی سازمانی و معرفی خدمات رفاهی اعضا.' },
];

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
  { title: 'تعرفه خدمات دندان‌پزشکی ۱۴۰۵ · صفحه ۱', image: asset(asset('/images/tariff-dentistry-1.jpg')), detail: 'خدمات با کدهای D1120 تا D1516؛ تعرفه دندان‌پزشکان عمومی و متخصص، با تفکیک بخش دولتی، خصوصی، عمومی غیردولتی و خیریه.' },
  { title: 'تعرفه خدمات دندان‌پزشکی ۱۴۰۵ · صفحه ۲', image: asset(asset('/images/tariff-dentistry-2.jpg')), detail: 'ادامه جدول خدمات از کد D1517 تا D2161 و تفکیک تعرفه بر اساس گروه ارائه‌دهنده و نوع مرکز.' },
  { title: 'سقف تعرفه پرستاری در منزل · صفحه ۱', image: asset(asset('/images/tariff-nursing-ceiling-3.jpg')), detail: 'خدمات پرستاری در منزل در بخش خصوصی؛ جدول کدهای خدمت، شرح و مبلغ به ریال.' },
  { title: 'سقف تعرفه پرستاری در منزل · صفحه ۲', image: asset(asset('/images/tariff-nursing-ceiling-4.jpg')), detail: 'ادامه خدمات پرستاری در منزل؛ کدهای خدمت، شرایط انجام و مبلغ به ریال.' },
  { title: 'سقف تعرفه پرستاری در منزل · ادامه جدول خدمات', image: asset(asset('/images/tariff-nursing-ceiling-2.jpg')), detail: 'ادامه ردیف‌های خدمات پرستاری در منزل با کد، شرح و مبلغ مصوب.' },
  { title: 'سقف تعرفه پرستاری در منزل · سقف استانی و توضیحات', image: asset(asset('/images/tariff-nursing-ceiling-1.jpg')), detail: 'ردیف‌های پایانی جدول، سقف استانی و توضیحات اجرایی سند ارسالی.' },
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

function BoardPage() {
  return <PageShell eyebrow="ارکان سازمان" title="هیئت‌مدیره نظام پزشکی ایلام" text="اطلاعات اعضا پس از دریافت فهرست رسمی سازمان تکمیل خواهد شد.">
    <div className="people-grid">
      {boardMembers.map((member, index) => <motion.article className="person-card glass-card" key={member.slug} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * .04 }}>
        <img src={asset(asset(asset('/images/placeholder-person.jpg')))} alt="جای عکس عضو هیئت‌مدیره" />
        <div className="person-copy"><span className="person-role">{member.role}</span><h2>{member.name}</h2><p><GraduationCap size={15} />{member.education}</p><a className="button person-button" href={`#/board/${member.slug}`}>مشاهده سوابق <ArrowLeft size={15} /></a></div>
      </motion.article>)}
    </div>
    <p className="content-disclaimer"><ShieldCheck size={17} /> نام و سوابق نمونه‌ای درج نشده‌اند؛ جایگزینی اطلاعات واقعی نیازمند تأیید سازمان است.</p>
  </PageShell>;
}

function BoardProfile({ slug }) {
  const member = boardMembers.find((item) => item.slug === slug);
  if (!member) return <NotFound />;
  return <PageShell eyebrow="سوابق و اطلاعات" title={member.name} text="صفحه اختصاصی عضو هیئت‌مدیره">
    <article className="profile-panel glass-card">
      <img src={asset(asset(asset('/images/placeholder-person.jpg')))} alt="جای عکس عضو هیئت‌مدیره" />
      <div><span className="person-role">{member.role}</span><h2>{member.name}</h2><p><GraduationCap size={16} />{member.education}</p><p><BriefcaseBusiness size={16} />سوابق حرفه‌ای پس از تأیید سازمان درج می‌شود.</p><p><BadgeCheck size={16} />اطلاعات عضویت و مسئولیت‌ها در انتظار تکمیل</p><a className="button person-button" href="#/board"><ArrowLeft size={15} /> بازگشت به هیئت‌مدیره</a></div>
    </article>
  </PageShell>;
}

function DeputiesPage() {
  return <PageShell eyebrow="ساختار اجرایی" title="معاونت‌های سازمان" text="نمونه دسته‌بندی حوزه‌هاست؛ عناوین نهایی، مسئولان و مسیر ارتباطی پس از تأیید سازمان جایگزین می‌شوند.">
    <div className="deputy-grid">
      {deputies.map((deputy, index) => <motion.a className="deputy-card glass-card" href={`#/deputies/${deputy.slug}`} key={deputy.slug} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * .05 }}>
        <img src={asset(asset(asset('/images/placeholder-person.jpg')))} alt="جای عکس معاون" />
        <span className="person-role">معاونت سازمان</span><h2>{deputy.title}</h2><p><UserRound size={15} />{deputy.lead}</p><span className="text-link">شرح وظایف <ArrowLeft size={15} /></span>
      </motion.a>)}
    </div>
    <p className="content-disclaimer"><ShieldCheck size={17} /> اسامی مسئولان و شماره تماس مستقیم پس از تأیید سازمان منتشر می‌شود.</p>
  </PageShell>;
}

function DeputyProfile({ slug }) {
  const deputy = deputies.find((item) => item.slug === slug);
  if (!deputy) return <NotFound />;
  return <PageShell eyebrow="شرح وظایف و ارتباط" title={deputy.title} text={deputy.lead}>
    <article className="profile-panel glass-card">
      <img src={asset(asset(asset('/images/placeholder-person.jpg')))} alt="جای عکس معاون" />
      <div><span className="person-role">مسئولیت‌ها</span><h2>{deputy.title}</h2><p>{deputy.duties}</p><p><Phone size={16} />شماره تماس مستقیم پس از تأیید سازمان درج می‌شود.</p><a className="button person-button" href="#contact">راهنمایی و مشاوره <ArrowLeft size={15} /></a><a className="plain-back" href="#/deputies">فهرست معاونت‌ها</a></div>
    </article>
  </PageShell>;
}

function TariffsPage() {
  const maxAmount = visitTariffs[visitTariffs.length - 1][1];
  return <PageShell eyebrow="تعرفه‌های مصوب ۱۴۰۵" title="تعرفه خدمات پزشکی" text="مبالغ زیر بر اساس تصاویر ارسالی و به ریال درج شده‌اند؛ پیش از استفاده اجرایی، اصل ابلاغیه و شرایط بیمه را بررسی کنید.">
    <section className="tariff-chart glass-card" aria-labelledby="visit-chart-title">
      <div className="tariff-heading"><span className="tariff-icon"><HeartPulse size={22} /></span><div><h2 id="visit-chart-title">ویزیت بخش خصوصی · سال ۱۴۰۵</h2><p>مقایسه مبلغ آزاد و مبلغ بیمه در ابلاغیه ارسالی</p></div><span className="rial-badge">ریال</span></div>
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
    <p className="content-disclaimer"><FileText size={17} /> تعرفه‌های دندان‌پزشکی و پرستاری از روی اصل تصاویر قابل بررسی‌اند؛ اعداد جدول مقایسه فقط برای ویزیت درج شده‌اند تا از خطای خوانش اسکن جلوگیری شود.</p>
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

  return <PageShell eyebrow="پرتال اعضا" title="ثبت‌نام پزشک" text="مشخصات حرفه‌ای خود را وارد کنید؛ نمایش عمومی پس از بررسی عضویت و پروانه انجام می‌شود.">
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
      <aside className="registration-aside glass-card"><span className="aside-icon"><IdCard size={24} /></span><h2>شرایط بررسی درخواست</h2><ul><li><Check size={15} />شماره همراه با رمز یکبارمصرف تأیید می‌شود.</li><li><Check size={15} />شماره نظام پزشکی و پروانه بررسی خواهد شد.</li><li><Check size={15} />اطلاعات تا زمان تأیید سازمان در جست‌وجوی عمومی نمایش داده نمی‌شود.</li></ul><p>در صورت نیاز به راهنمایی، از <a href="#contact">بخش تماس با ما</a> استفاده کنید.</p></aside>
    </div>
  </PageShell>;
}

function NotFound() {
  return <PageShell eyebrow="صفحه پیدا نشد" title="این صفحه در دسترس نیست"><a className="button person-button" href="#/board">بازگشت به هیئت‌مدیره <ArrowLeft size={15} /></a></PageShell>;
}

export default function OrganizationPage({ path }) {
  const [root, slug] = path.split('/');
  if (root === 'board' && slug) return <BoardProfile slug={slug} />;
  if (root === 'board') return <BoardPage />;
  if (root === 'deputies' && slug) return <DeputyProfile slug={slug} />;
  if (root === 'deputies') return <DeputiesPage />;
  if (root === 'tariffs') return <TariffsPage />;
  if (root === 'doctor-register') return <DoctorRegistrationPage />;
  return <NotFound />;
}


