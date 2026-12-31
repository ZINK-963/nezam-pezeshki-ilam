import { useEffect, useState } from 'react';
import {
  ArrowLeft, Building2, CalendarDays, ClipboardCheck, ExternalLink, LayoutDashboard,
  LogOut, Megaphone, Save, ShieldCheck, Users, X,
} from 'lucide-react';

const adminStatuses = {
  complaint: ['ثبت نهایی', 'در انتظار بررسی', 'ارجاع به کارشناس', 'در حال بررسی', 'نیازمند اطلاعات تکمیلی', 'پاسخ ثبت شده', 'مختومه', 'رد درخواست'],
  advertising: ['ثبت شده', 'در انتظار بررسی', 'نقص مدارک', 'در حال بررسی', 'ارجاع به مرجع مربوطه', 'تأیید شده', 'رد شده', 'تکمیل شده'],
};

export default function AdminPage() {
  const [token, setToken] = useState(() => localStorage.getItem('admin-token') || '');
  const [login, setLogin] = useState({ email: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [section, setSection] = useState('dashboard');
  const [dashboard, setDashboard] = useState(null);
  const [complaints, setComplaints] = useState([]);
  const [advertising, setAdvertising] = useState([]);
  const [organization, setOrganization] = useState({ board: [], units: [] });
  const [news, setNews] = useState([]);
  const [events, setEvents] = useState([]);
  const [users, setUsers] = useState([]);
  const [settings, setSettings] = useState({ officialPhone: '', officialAddress: '', workingHours: '' });
  const [newArticle, setNewArticle] = useState({ title: '', summary: '', category: 'خبر سازمان', published: false });
  const [newMember, setNewMember] = useState({ name: '', role: '', education: '', active: true, order: 1 });
  const [newUnit, setNewUnit] = useState({ title: '', slug: '', leadName: '', duties: '', active: true, order: 1 });
  const [eventForm, setEventForm] = useState({ title: '', summary: '', category: 'آموزشی', location: '', startsAt: '', endsAt: '', registrationUrl: '', published: false });
  const [editingEventId, setEditingEventId] = useState('');
  const [loadError, setLoadError] = useState('');
  const [actionMessage, setActionMessage] = useState('');
  const [busy, setBusy] = useState(false);

  async function authorizedFetch(path, options = {}) {
    const response = await fetch(path, {
      ...options,
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}`, ...(options.headers || {}) },
    });
    const data = response.status === 204 ? null : await response.json();
    if (!response.ok) throw new Error(data.message || 'دسترسی انجام نشد.');
    return data;
  }

  useEffect(() => {
    if (!token) return;
    Promise.all([
      authorizedFetch('/api/admin/dashboard').catch(() => null),
      authorizedFetch('/api/complaints').catch(() => null),
      authorizedFetch('/api/advertising').catch(() => null),
      authorizedFetch('/api/admin/organization').catch(() => null),
      authorizedFetch('/api/content/news/admin').catch(() => null),
      authorizedFetch('/api/content/events/admin').catch(() => null),
      authorizedFetch('/api/content/settings/admin').catch(() => null),
      authorizedFetch('/api/admin/users').catch(() => null),
    ]).then(([dashboardData, complaintData, advertisingData, organizationData, newsData, eventData, settingData, usersData]) => {
      if (dashboardData) setDashboard(dashboardData);
      if (complaintData) setComplaints(complaintData.items || []);
      if (advertisingData) setAdvertising(advertisingData.items || []);
      if (organizationData) setOrganization(organizationData);
      if (newsData) setNews(newsData.items || []);
      if (eventData) setEvents(eventData.events || []);
      if (settingData) setSettings((current) => ({ ...current, ...Object.fromEntries((settingData.settings || []).map((item) => [item.key, item.value])) }));
      if (usersData) setUsers(usersData.users || []);
      if ([dashboardData, complaintData, advertisingData, organizationData, newsData, eventData, settingData, usersData].some((item) => item === null)) {
        setLoadError('بخشی از اطلاعات پنل دریافت نشد؛ دسترسی‌ها و اتصال سامانه را بررسی کنید.');
      }
    }).catch((error) => setLoadError(error.message || 'بارگذاری اطلاعات پنل انجام نشد.'));
  }, [token]);

  async function loginSubmit(event) {
    event.preventDefault();
    setBusy(true);
    setLoginError('');
    try {
      const response = await fetch('/api/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(login) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'ورود انجام نشد.');
      localStorage.setItem('admin-token', data.token);
      setToken(data.token);
    } catch (error) {
      setLoginError(error.message);
    } finally {
      setBusy(false);
    }
  }

  async function updateStatus(kind, ticketId, status) {
    const base = kind === 'complaint' ? '/api/complaints' : '/api/advertising';
    try {
      await authorizedFetch(`${base}/${ticketId}/status`, { method: 'PATCH', body: JSON.stringify({ status, publicDescription: 'وضعیت پرونده به‌روزرسانی شد.' }) });
      const items = kind === 'complaint' ? complaints : advertising;
      const updated = items.map((item) => item.ticketId === ticketId ? { ...item, status } : item);
      kind === 'complaint' ? setComplaints(updated) : setAdvertising(updated);
    } catch (error) {
      setActionMessage(error.message);
    }
  }

  async function createMember(event) {
    event.preventDefault();
    try {
      const data = await authorizedFetch('/api/organization/board', { method: 'POST', body: JSON.stringify(newMember) });
      setOrganization((current) => ({ ...current, board: [data.member, ...current.board] }));
      setNewMember({ name: '', role: '', education: '', active: true, order: 1 });
      setActionMessage('عضو هیئت‌مدیره ثبت شد.');
    } catch (error) {
      setActionMessage(error.message);
    }
  }

  async function createUnit(event) {
    event.preventDefault();
    try {
      const data = await authorizedFetch('/api/organization/units', { method: 'POST', body: JSON.stringify(newUnit) });
      setOrganization((current) => ({ ...current, units: [data.unit, ...current.units] }));
      setNewUnit({ title: '', slug: '', leadName: '', duties: '', active: true, order: 1 });
      setActionMessage('واحد سازمانی ثبت شد.');
    } catch (error) {
      setActionMessage(error.message);
    }
  }

  async function createNews(event) {
    event.preventDefault();
    try {
      const data = await authorizedFetch('/api/content/news/admin', { method: 'POST', body: JSON.stringify(newArticle) });
      setNews((current) => [data.news, ...current]);
      setNewArticle({ title: '', summary: '', category: 'خبر سازمان', published: false });
      setActionMessage('خبر ثبت شد.');
    } catch (error) {
      setActionMessage(error.message);
    }
  }

  function resetEventForm() {
    setEventForm({ title: '', summary: '', category: 'آموزشی', location: '', startsAt: '', endsAt: '', registrationUrl: '', published: false });
    setEditingEventId('');
  }

  function editEvent(item) {
    const toLocalInput = (value) => {
      if (!value) return '';
      const date = new Date(value);
      return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
    };
    setEditingEventId(item._id);
    setEventForm({
      title: item.title,
      summary: item.summary,
      category: item.category,
      location: item.location || '',
      startsAt: toLocalInput(item.startsAt),
      endsAt: toLocalInput(item.endsAt),
      registrationUrl: item.registrationUrl || '',
      published: item.published,
    });
  }

  async function saveEvent(event) {
    event.preventDefault();
    setActionMessage('');
    try {
      const payload = {
        ...eventForm,
        startsAt: new Date(eventForm.startsAt).toISOString(),
        endsAt: eventForm.endsAt ? new Date(eventForm.endsAt).toISOString() : null,
      };
      const path = editingEventId ? `/api/content/events/admin/${editingEventId}` : '/api/content/events/admin';
      const data = await authorizedFetch(path, { method: editingEventId ? 'PATCH' : 'POST', body: JSON.stringify(payload) });
      setEvents((current) => editingEventId
        ? current.map((item) => item._id === editingEventId ? data.event : item)
        : [data.event, ...current]);
      setActionMessage(editingEventId ? 'رویداد به‌روزرسانی شد.' : 'رویداد ثبت شد.');
      resetEventForm();
    } catch (error) {
      setActionMessage(error.message || 'ثبت رویداد انجام نشد.');
    }
  }

  async function deleteEvent(item) {
    if (!window.confirm(`رویداد «${item.title}» حذف شود؟`)) return;
    try {
      await authorizedFetch(`/api/content/events/admin/${item._id}`, { method: 'DELETE' });
      setEvents((current) => current.filter((event) => event._id !== item._id));
      if (editingEventId === item._id) resetEventForm();
      setActionMessage('رویداد حذف شد.');
    } catch (error) {
      setActionMessage(error.message || 'حذف رویداد انجام نشد.');
    }
  }

  async function saveSetting(key) {
    try {
      await authorizedFetch(`/api/content/settings/admin/${key}`, {
        method: 'PUT',
        body: JSON.stringify({ value: settings[key], description: 'اطلاعات رسمی قابل نمایش در وب‌سایت' }),
      });
      setActionMessage('اطلاعات تماس رسمی ذخیره شد.');
    } catch (error) {
      setActionMessage(error.message || 'ذخیره تنظیمات انجام نشد.');
    }
  }

  if (!token) return <main className="org-page admin-page"><div className="container">
    <a className="org-back" href="#home">بازگشت به صفحه اصلی</a>
    <div className="admin-login-card glass-card">
      <span className="aside-icon"><ShieldCheck size={28} /></span>
      <h1>ورود به پنل مدیریت</h1>
      <form onSubmit={loginSubmit}>
        <label>ایمیل<input type="email" required value={login.email} onChange={(event) => setLogin((current) => ({ ...current, email: event.target.value }))} /></label>
        <label>گذرواژه<input type="password" minLength="8" required value={login.password} onChange={(event) => setLogin((current) => ({ ...current, password: event.target.value }))} /></label>
        {loginError && <p className="form-status form-error">{loginError}</p>}
        <button className="button button-primary form-submit" disabled={busy}>{busy ? 'در حال ورود…' : 'ورود'} <ArrowLeft size={16} /></button>
      </form>
    </div>
  </div></main>;

  const stats = dashboard?.stats;
  return <main className="org-page admin-page"><div className="container admin-layout">
    {loadError && <p className="form-status form-error admin-alert" role="alert">{loadError}</p>}
    {actionMessage && <p className="form-status admin-alert" role="status">{actionMessage}</p>}
    <aside className="admin-sidebar glass-card">
      <div className="admin-brand"><ShieldCheck size={21} /><b>پنل مدیریت</b></div>
      <button type="button" className={section === 'dashboard' ? 'active' : ''} onClick={() => setSection('dashboard')}><LayoutDashboard size={17} />داشبورد</button>
      <button type="button" className={section === 'complaints' ? 'active' : ''} onClick={() => setSection('complaints')}><ClipboardCheck size={17} />شکایات</button>
      <button type="button" className={section === 'advertising' ? 'active' : ''} onClick={() => setSection('advertising')}><Megaphone size={17} />تبلیغات</button>
      <button type="button" className={section === 'organization' ? 'active' : ''} onClick={() => setSection('organization')}><Building2 size={17} />ساختار و هیئت‌مدیره</button>
      <button type="button" className={section === 'news' ? 'active' : ''} onClick={() => setSection('news')}><Megaphone size={17} />اخبار و اطلاعیه‌ها</button>
      <button type="button" className={section === 'events' ? 'active' : ''} onClick={() => setSection('events')}><CalendarDays size={17} />رویدادها</button>
      <button type="button" className={section === 'settings' ? 'active' : ''} onClick={() => setSection('settings')}><Building2 size={17} />اطلاعات تماس</button>
      <button type="button" className={section === 'users' ? 'active' : ''} onClick={() => setSection('users')}><Users size={17} />کاربران و نقش‌ها</button>
      <button type="button" onClick={() => { localStorage.removeItem('admin-token'); setToken(''); }}><LogOut size={17} />خروج</button>
    </aside>
    <section className="admin-content">
      {section === 'dashboard' && <>
        <header className="admin-heading"><div><span>نمای کلی سامانه</span><h1>داشبورد مدیریتی</h1></div></header>
        <div className="admin-stat-grid">
          <article><ClipboardCheck size={21} /><b>{stats?.complaintTotal ?? '—'}</b><span>کل شکایات</span></article>
          <article><Users size={21} /><b>{stats?.doctorPending ?? '—'}</b><span>پزشکان در انتظار</span></article>
          <article><Megaphone size={21} /><b>{stats?.advertisingPending ?? '—'}</b><span>تبلیغات در انتظار</span></article>
          <article><Building2 size={21} /><b>{stats?.boardActive ?? '—'}</b><span>اعضای فعال هیئت‌مدیره</span></article>
        </div>
      </>}
      {section === 'complaints' && <><header className="admin-heading"><div><span>مدیریت پرونده‌ها</span><h1>شکایات مردمی</h1></div></header><div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>کد رهگیری</th><th>موضوع</th><th>وضعیت</th><th>تغییر وضعیت</th></tr></thead><tbody>{complaints.map((item) => <tr key={item._id}><td>{item.ticketId}</td><td>{item.subject}</td><td>{item.status}</td><td><select value={item.status} onChange={(event) => updateStatus('complaint', item.ticketId, event.target.value)}>{adminStatuses.complaint.map((status) => <option key={status}>{status}</option>)}</select></td></tr>)}</tbody></table></div></>}
      {section === 'advertising' && <><header className="admin-heading"><div><span>درخواست‌های داخلی</span><h1>تبلیغات پزشکی</h1></div></header><div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>کد رهگیری</th><th>متقاضی</th><th>وضعیت</th><th>تغییر وضعیت</th></tr></thead><tbody>{advertising.map((item) => <tr key={item._id}><td>{item.ticketId}</td><td>{item.applicantName}</td><td>{item.status}</td><td><select value={item.status} onChange={(event) => updateStatus('advertising', item.ticketId, event.target.value)}>{adminStatuses.advertising.map((status) => <option key={status}>{status}</option>)}</select></td></tr>)}</tbody></table></div></>}
      {section === 'organization' && <><header className="admin-heading"><div><span>اطلاعات سازمانی</span><h1>هیئت‌مدیره و ساختار</h1></div></header>
        <div className="admin-organization-grid">
          <article className="glass-card"><h2>اعضای هیئت‌مدیره</h2>{organization.board.map((member) => <p key={member._id}>{member.name} — {member.role}</p>)}
            <form className="admin-inline-form" onSubmit={createMember}>
              <label>نام عضو<input required value={newMember.name} onChange={(event) => setNewMember((current) => ({ ...current, name: event.target.value }))} /></label>
              <label>سمت<input required value={newMember.role} onChange={(event) => setNewMember((current) => ({ ...current, role: event.target.value }))} /></label>
              <label>مدرک یا تخصص<input value={newMember.education} onChange={(event) => setNewMember((current) => ({ ...current, education: event.target.value }))} /></label>
              <button type="submit" className="button showcase-button">افزودن عضو</button>
            </form>
          </article>
          <article className="glass-card"><h2>واحدهای سازمانی</h2>{organization.units.map((unit) => <p key={unit._id}>{unit.title}</p>)}
            <form className="admin-inline-form" onSubmit={createUnit}>
              <label>عنوان واحد<input required value={newUnit.title} onChange={(event) => setNewUnit((current) => ({ ...current, title: event.target.value }))} /></label>
              <label>شناسه کوتاه<input required pattern="[a-z0-9-]+" value={newUnit.slug} onChange={(event) => setNewUnit((current) => ({ ...current, slug: event.target.value }))} /></label>
              <label>نام مسئول<input value={newUnit.leadName} onChange={(event) => setNewUnit((current) => ({ ...current, leadName: event.target.value }))} /></label>
              <label>شرح وظایف<textarea value={newUnit.duties} onChange={(event) => setNewUnit((current) => ({ ...current, duties: event.target.value }))} /></label>
              <button type="submit" className="button showcase-button">افزودن واحد</button>
            </form>
          </article>
        </div></>}
      {section === 'news' && <><header className="admin-heading"><div><span>مدیریت محتوای رسمی</span><h1>اخبار و اطلاعیه‌ها</h1></div></header>
        <form className="admin-inline-form glass-card" onSubmit={createNews}>
          <label>عنوان خبر<input required maxLength="220" value={newArticle.title} onChange={(event) => setNewArticle((current) => ({ ...current, title: event.target.value }))} /></label>
          <label>خلاصه<input maxLength="600" value={newArticle.summary} onChange={(event) => setNewArticle((current) => ({ ...current, summary: event.target.value }))} /></label>
          <label>دسته<input maxLength="80" value={newArticle.category} onChange={(event) => setNewArticle((current) => ({ ...current, category: event.target.value }))} /></label>
          <label className="admin-checkbox"><input type="checkbox" checked={newArticle.published} onChange={(event) => setNewArticle((current) => ({ ...current, published: event.target.checked }))} /> منتشر شود</label>
          <button type="submit" className="button showcase-button">افزودن خبر</button>
        </form>
        <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>عنوان</th><th>دسته</th><th>وضعیت</th></tr></thead><tbody>{news.map((item) => <tr key={item._id}><td>{item.title}</td><td>{item.category}</td><td>{item.published ? 'منتشر' : 'پیش‌نویس'}</td></tr>)}</tbody></table></div></>}
      {section === 'events' && <>
        <header className="admin-heading"><div><span>اطلاع‌رسانی رویدادهای تأییدشده</span><h1>تقویم رویدادها</h1></div></header>
        <form className="admin-inline-form glass-card" onSubmit={saveEvent}>
          <label>عنوان رویداد<input required minLength="3" maxLength="180" value={eventForm.title} onChange={(event) => setEventForm((current) => ({ ...current, title: event.target.value }))} /></label>
          <label>خلاصه و توضیح<input required minLength="10" maxLength="500" value={eventForm.summary} onChange={(event) => setEventForm((current) => ({ ...current, summary: event.target.value }))} /></label>
          <div className="form-row">
            <label>دسته‌بندی<input required maxLength="60" value={eventForm.category} onChange={(event) => setEventForm((current) => ({ ...current, category: event.target.value }))} /></label>
            <label>محل برگزاری (اختیاری)<input maxLength="180" value={eventForm.location} onChange={(event) => setEventForm((current) => ({ ...current, location: event.target.value }))} /></label>
          </div>
          <div className="form-row">
            <label>شروع رویداد<input type="datetime-local" required value={eventForm.startsAt} onChange={(event) => setEventForm((current) => ({ ...current, startsAt: event.target.value }))} /></label>
            <label>پایان رویداد (اختیاری)<input type="datetime-local" value={eventForm.endsAt} onChange={(event) => setEventForm((current) => ({ ...current, endsAt: event.target.value }))} /></label>
          </div>
          <label>پیوند ثبت‌نام (HTTPS، اختیاری)<input type="url" maxLength="500" value={eventForm.registrationUrl} onChange={(event) => setEventForm((current) => ({ ...current, registrationUrl: event.target.value }))} /></label>
          <label className="admin-checkbox"><input type="checkbox" checked={eventForm.published} onChange={(event) => setEventForm((current) => ({ ...current, published: event.target.checked }))} /> انتشار عمومی</label>
          <div className="admin-form-actions"><button type="submit" className="button showcase-button"><Save size={16} />{editingEventId ? 'ذخیره تغییرات' : 'ثبت رویداد'}</button>{editingEventId && <button type="button" className="button admin-cancel" onClick={resetEventForm}><X size={16} />لغو ویرایش</button>}</div>
        </form>
        <div className="admin-event-list">{events.length === 0 ? <p className="content-empty" role="status">هنوز رویدادی ثبت نشده است؛ فقط برنامه‌های تأییدشده را منتشر کنید.</p> : events.map((item) => <article className="admin-event-item glass-card" key={item._id}>
          <div><span>{item.category} · {new Date(item.startsAt).toLocaleString('fa-IR')}</span><h2>{item.title}</h2><p>{item.summary}</p><small>{item.published ? 'منتشرشده' : 'پیش‌نویس'}{item.location ? ` · ${item.location}` : ''}</small></div>
          <div className="admin-form-actions"><button type="button" className="button admin-cancel" onClick={() => editEvent(item)}>ویرایش</button><button type="button" className="button admin-delete" onClick={() => deleteEvent(item)}>حذف</button>{item.registrationUrl && <a className="button admin-cancel" href={item.registrationUrl} target="_blank" rel="noreferrer">پیوند <ExternalLink size={14} /></a>}</div>
        </article>)}</div>
      </>}
      {section === 'settings' && <>
        <header className="admin-heading"><div><span>محتوای رسمی سایت</span><h1>اطلاعات تماس سازمان</h1></div></header>
        <p className="content-disclaimer">این اطلاعات مستقیماً در صفحهٔ تماس و پابرگ عمومی نمایش داده می‌شوند. فقط اطلاعاتی را ثبت کنید که سازمان تأیید کرده است.</p>
        <div className="admin-settings-list">{[
          ['officialPhone', 'شماره تماس رسمی', 'tel'],
          ['officialAddress', 'نشانی رسمی', 'text'],
          ['workingHours', 'ساعات پاسخ‌گویی', 'text'],
        ].map(([key, label, type]) => <form className="admin-setting-row glass-card" key={key} onSubmit={(event) => { event.preventDefault(); saveSetting(key); }}>
          <label>{label}<input type={type} maxLength="300" value={settings[key] || ''} onChange={(event) => setSettings((current) => ({ ...current, [key]: event.target.value }))} /></label>
          <button type="submit" className="button showcase-button"><Save size={16} />ذخیره</button>
        </form>)}</div>
      </>}
      {section === 'users' && <><header className="admin-heading"><div><span>کنترل دسترسی</span><h1>کاربران و نقش‌ها</h1></div></header>
        <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>نام</th><th>ایمیل</th><th>نقش</th><th>وضعیت</th></tr></thead><tbody>{users.map((user) => <tr key={user._id}><td>{user.name}</td><td>{user.email}</td><td><select value={user.role} onChange={async (event) => {
          try {
            await authorizedFetch(`/api/admin/users/${user._id}/role`, { method: 'PATCH', body: JSON.stringify({ role: event.target.value }) });
            setUsers((current) => current.map((item) => item._id === user._id ? { ...item, role: event.target.value } : item));
          } catch (error) { alert(error.message); }
        }}><option value="member">member</option><option value="staff">staff</option><option value="organization_admin">organization_admin</option><option value="super_admin">super_admin</option><option value="admin">admin</option></select></td><td>{user.active === false ? 'غیرفعال' : 'فعال'}</td></tr>)}</tbody></table></div></>}
    </section>
  </div></main>;
}
