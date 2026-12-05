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
  name: 'Ù†Ø§Ù… Ùˆ Ù†Ø§Ù… Ø®Ø§Ù†ÙˆØ§Ø¯Ú¯ÛŒ Ø¹Ø¶Ùˆ Ù‡ÛŒØ¦Øªâ€ŒÙ…Ø¯ÛŒØ±Ù‡',
  role: 'Ø³Ù…Øª Ø¯Ø± Ø­Ø§Ù„ ØªÚ©Ù…ÛŒÙ„',
  education: 'Ù…Ø¯Ø±Ú© ØªØ­ØµÛŒÙ„ÛŒ Ù¾Ø³ Ø§Ø² ØªØ£ÛŒÛŒØ¯ Ø³Ø§Ø²Ù…Ø§Ù† Ø¯Ø±Ø¬ Ù…ÛŒâ€ŒØ´ÙˆØ¯',
}));

const deputies = [
  { slug: 'members', title: 'Ù…Ø¹Ø§ÙˆÙ†Øª Ø§Ù…ÙˆØ± Ø§Ø¹Ø¶Ø§ Ùˆ Ù¾Ø±ÙˆØ§Ù†Ù‡â€ŒÙ‡Ø§', lead: 'Ù†Ø§Ù… Ù…Ø¹Ø§ÙˆÙ† Ø¯Ø± Ø­Ø§Ù„ ØªÚ©Ù…ÛŒÙ„', duties: 'Ù¾Ø§Ø³Ø®â€ŒÚ¯ÙˆÛŒÛŒ Ø¨Ù‡ Ø§Ù…ÙˆØ± Ø§Ø¹Ø¶Ø§ØŒ Ù¾ÛŒÚ¯ÛŒØ±ÛŒ Ø¯Ø±Ø®ÙˆØ§Ø³Øªâ€ŒÙ‡Ø§ÛŒ Ù¾Ø±ÙˆØ§Ù†Ù‡ Ùˆ Ø±Ø§Ù‡Ù†Ù…Ø§ÛŒÛŒ ÙØ±Ø§ÛŒÙ†Ø¯Ù‡Ø§ÛŒ Ø§Ø¯Ø§Ø±ÛŒ.' },
  { slug: 'education', title: 'Ù…Ø¹Ø§ÙˆÙ†Øª Ø¢Ù…ÙˆØ²Ø´ Ùˆ Ù¾Ú˜ÙˆÙ‡Ø´', lead: 'Ù†Ø§Ù… Ù…Ø¹Ø§ÙˆÙ† Ø¯Ø± Ø­Ø§Ù„ ØªÚ©Ù…ÛŒÙ„', duties: 'Ù‡Ù…Ø§Ù‡Ù†Ú¯ÛŒ Ø¨Ø±Ù†Ø§Ù…Ù‡â€ŒÙ‡Ø§ÛŒ Ø¢Ù…ÙˆØ²Ø´ Ù…Ø¯Ø§ÙˆÙ…ØŒ Ø¨Ø§Ø²Ø¢Ù…ÙˆØ²ÛŒ Ùˆ Ø±ÙˆÛŒØ¯Ø§Ø¯Ù‡Ø§ÛŒ Ø¹Ù„Ù…ÛŒ Ø§Ø³ØªØ§Ù†.' },
  { slug: 'supervision', title: 'Ù…Ø¹Ø§ÙˆÙ†Øª Ù†Ø¸Ø§Ø±Øª Ùˆ Ø±Ø³ÛŒØ¯Ú¯ÛŒ', lead: 'Ù†Ø§Ù… Ù…Ø¹Ø§ÙˆÙ† Ø¯Ø± Ø­Ø§Ù„ ØªÚ©Ù…ÛŒÙ„', duties: 'Ø±Ø§Ù‡Ù†Ù…Ø§ÛŒÛŒ Ø¯Ø±Ø¨Ø§Ø±Ù‡ Ù…Ø³ÛŒØ±Ù‡Ø§ÛŒ Ù†Ø¸Ø§Ø±ØªÛŒ Ùˆ Ø§Ø±Ø¬Ø§Ø¹ Ø¯Ø±Ø®ÙˆØ§Ø³Øªâ€ŒÙ‡Ø§ Ø¨Ù‡ Ù…Ø±Ø§Ø¬Ø¹ Ø°ÛŒâ€ŒØ±Ø¨Ø·.' },
  { slug: 'support', title: 'Ù…Ø¹Ø§ÙˆÙ†Øª Ù¾Ø´ØªÛŒØ¨Ø§Ù†ÛŒ Ùˆ Ø±ÙØ§Ù‡', lead: 'Ù†Ø§Ù… Ù…Ø¹Ø§ÙˆÙ† Ø¯Ø± Ø­Ø§Ù„ ØªÚ©Ù…ÛŒÙ„', duties: 'Ù¾ÛŒÚ¯ÛŒØ±ÛŒ Ù¾Ø´ØªÛŒØ¨Ø§Ù†ÛŒ Ø³Ø§Ø²Ù…Ø§Ù†ÛŒ Ùˆ Ù…Ø¹Ø±ÙÛŒ Ø®Ø¯Ù…Ø§Øª Ø±ÙØ§Ù‡ÛŒ Ø§Ø¹Ø¶Ø§.' },
];

const visitTariffs = [
  ['Ù¾Ø²Ø´Ú© Ø¹Ù…ÙˆÙ…ÛŒ', 3577000, 2674315],
  ['Ù¾Ø²Ø´Ú© Ø¹Ù…ÙˆÙ…ÛŒ Ø¨Ø§ Ø³Ø§Ø¨Ù‚Ù‡ Ø¨ÛŒØ´ Ø§Ø² Û±Ûµ Ø³Ø§Ù„', 3993000, 2941635],
  ['Ù¾Ø²Ø´Ú© Ù…ØªØ®ØµØµ', 4987000, 3730990],
  ['Ù¾Ø²Ø´Ú© ÙÙˆÙ‚â€ŒØªØ®ØµØµ Ùˆ ÙÙ„ÙˆØ´ÛŒÙ¾', 5952000, 4422465],
  ['Ù…ØªØ®ØµØµ Ø±ÙˆØ§Ù†â€ŒÙ¾Ø²Ø´Ú©ÛŒ', 5952000, 4422465],
  ['ÙÙˆÙ‚â€ŒØªØ®ØµØµ Ùˆ ÙÙ„ÙˆØ´ÛŒÙ¾ Ø±ÙˆØ§Ù†â€ŒÙ¾Ø²Ø´Ú©ÛŒ', 6813000, 5048685],
  ['Ù…ØªØ®ØµØµ Ø§Ø·ÙØ§Ù„Ø› Ø§ÙØ±Ø§Ø¯ Ø²ÛŒØ± Û±Û² Ø³Ø§Ù„', 7362000, 5479140],
  ['ÙÙˆÙ‚â€ŒØªØ®ØµØµ Ø§Ø·ÙØ§Ù„Ø› Ø§ÙØ±Ø§Ø¯ Ø²ÛŒØ± Û±Û² Ø³Ø§Ù„', 8327000, 6170615],
];

function normalizeDigits(value) {
  return value.replace(/[Û°-Û¹Ù -Ù©]/g, (digit) => {
    const code = digit.charCodeAt(0);
    return String(code >= 0x06f0 ? code - 0x06f0 : code - 0x0660);
  });
}

const tariffSources = [
  { title: 'ØªØ¹Ø±ÙÙ‡ Ø®Ø¯Ù…Ø§Øª Ø¯Ù†Ø¯Ø§Ù†â€ŒÙ¾Ø²Ø´Ú©ÛŒ Û±Û´Û°Ûµ Â· ØµÙØ­Ù‡ Û±', image: asset(asset('/images/tariff-dentistry-1.jpg')), detail: 'Ø®Ø¯Ù…Ø§Øª Ø¨Ø§ Ú©Ø¯Ù‡Ø§ÛŒ D1120 ØªØ§ D1516Ø› ØªØ¹Ø±ÙÙ‡ Ø¯Ù†Ø¯Ø§Ù†â€ŒÙ¾Ø²Ø´Ú©Ø§Ù† Ø¹Ù…ÙˆÙ…ÛŒ Ùˆ Ù…ØªØ®ØµØµØŒ Ø¨Ø§ ØªÙÚ©ÛŒÚ© Ø¨Ø®Ø´ Ø¯ÙˆÙ„ØªÛŒØŒ Ø®ØµÙˆØµÛŒØŒ Ø¹Ù…ÙˆÙ…ÛŒ ØºÛŒØ±Ø¯ÙˆÙ„ØªÛŒ Ùˆ Ø®ÛŒØ±ÛŒÙ‡.' },
  { title: 'ØªØ¹Ø±ÙÙ‡ Ø®Ø¯Ù…Ø§Øª Ø¯Ù†Ø¯Ø§Ù†â€ŒÙ¾Ø²Ø´Ú©ÛŒ Û±Û´Û°Ûµ Â· ØµÙØ­Ù‡ Û²', image: asset(asset('/images/tariff-dentistry-2.jpg')), detail: 'Ø§Ø¯Ø§Ù…Ù‡ Ø¬Ø¯ÙˆÙ„ Ø®Ø¯Ù…Ø§Øª Ø§Ø² Ú©Ø¯ D1517 ØªØ§ D2161 Ùˆ ØªÙÚ©ÛŒÚ© ØªØ¹Ø±ÙÙ‡ Ø¨Ø± Ø§Ø³Ø§Ø³ Ú¯Ø±ÙˆÙ‡ Ø§Ø±Ø§Ø¦Ù‡â€ŒØ¯Ù‡Ù†Ø¯Ù‡ Ùˆ Ù†ÙˆØ¹ Ù…Ø±Ú©Ø².' },
  { title: 'Ø³Ù‚Ù ØªØ¹Ø±ÙÙ‡ Ù¾Ø±Ø³ØªØ§Ø±ÛŒ Ø¯Ø± Ù…Ù†Ø²Ù„ Â· ØµÙØ­Ù‡ Û±', image: asset(asset('/images/tariff-nursing-ceiling-3.jpg')), detail: 'Ø®Ø¯Ù…Ø§Øª Ù¾Ø±Ø³ØªØ§Ø±ÛŒ Ø¯Ø± Ù…Ù†Ø²Ù„ Ø¯Ø± Ø¨Ø®Ø´ Ø®ØµÙˆØµÛŒØ› Ø¬Ø¯ÙˆÙ„ Ú©Ø¯Ù‡Ø§ÛŒ Ø®Ø¯Ù…ØªØŒ Ø´Ø±Ø­ Ùˆ Ù…Ø¨Ù„Øº Ø¨Ù‡ Ø±ÛŒØ§Ù„.' },
  { title: 'Ø³Ù‚Ù ØªØ¹Ø±ÙÙ‡ Ù¾Ø±Ø³ØªØ§Ø±ÛŒ Ø¯Ø± Ù…Ù†Ø²Ù„ Â· ØµÙØ­Ù‡ Û²', image: asset(asset('/images/tariff-nursing-ceiling-4.jpg')), detail: 'Ø§Ø¯Ø§Ù…Ù‡ Ø®Ø¯Ù…Ø§Øª Ù¾Ø±Ø³ØªØ§Ø±ÛŒ Ø¯Ø± Ù…Ù†Ø²Ù„Ø› Ú©Ø¯Ù‡Ø§ÛŒ Ø®Ø¯Ù…ØªØŒ Ø´Ø±Ø§ÛŒØ· Ø§Ù†Ø¬Ø§Ù… Ùˆ Ù…Ø¨Ù„Øº Ø¨Ù‡ Ø±ÛŒØ§Ù„.' },
  { title: 'Ø³Ù‚Ù ØªØ¹Ø±ÙÙ‡ Ù¾Ø±Ø³ØªØ§Ø±ÛŒ Ø¯Ø± Ù…Ù†Ø²Ù„ Â· Ø§Ø¯Ø§Ù…Ù‡ Ø¬Ø¯ÙˆÙ„ Ø®Ø¯Ù…Ø§Øª', image: asset(asset('/images/tariff-nursing-ceiling-2.jpg')), detail: 'Ø§Ø¯Ø§Ù…Ù‡ Ø±Ø¯ÛŒÙâ€ŒÙ‡Ø§ÛŒ Ø®Ø¯Ù…Ø§Øª Ù¾Ø±Ø³ØªØ§Ø±ÛŒ Ø¯Ø± Ù…Ù†Ø²Ù„ Ø¨Ø§ Ú©Ø¯ØŒ Ø´Ø±Ø­ Ùˆ Ù…Ø¨Ù„Øº Ù…ØµÙˆØ¨.' },
  { title: 'Ø³Ù‚Ù ØªØ¹Ø±ÙÙ‡ Ù¾Ø±Ø³ØªØ§Ø±ÛŒ Ø¯Ø± Ù…Ù†Ø²Ù„ Â· Ø³Ù‚Ù Ø§Ø³ØªØ§Ù†ÛŒ Ùˆ ØªÙˆØ¶ÛŒØ­Ø§Øª', image: asset(asset('/images/tariff-nursing-ceiling-1.jpg')), detail: 'Ø±Ø¯ÛŒÙâ€ŒÙ‡Ø§ÛŒ Ù¾Ø§ÛŒØ§Ù†ÛŒ Ø¬Ø¯ÙˆÙ„ØŒ Ø³Ù‚Ù Ø§Ø³ØªØ§Ù†ÛŒ Ùˆ ØªÙˆØ¶ÛŒØ­Ø§Øª Ø§Ø¬Ø±Ø§ÛŒÛŒ Ø³Ù†Ø¯ Ø§Ø±Ø³Ø§Ù„ÛŒ.' },
];

function PageShell({ eyebrow, title, text, children }) {
  return <main className="org-page">
    <div className="container">
      <a className="org-back" href="#home"><ArrowRightIcon /> Ø¨Ø§Ø²Ú¯Ø´Øª Ø¨Ù‡ ØµÙØ­Ù‡ Ø§ØµÙ„ÛŒ</a>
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
  return <PageShell eyebrow="Ø§Ø±Ú©Ø§Ù† Ø³Ø§Ø²Ù…Ø§Ù†" title="Ù‡ÛŒØ¦Øªâ€ŒÙ…Ø¯ÛŒØ±Ù‡ Ù†Ø¸Ø§Ù… Ù¾Ø²Ø´Ú©ÛŒ Ø§ÛŒÙ„Ø§Ù…" text="Ø§Ø·Ù„Ø§Ø¹Ø§Øª Ø§Ø¹Ø¶Ø§ Ù¾Ø³ Ø§Ø² Ø¯Ø±ÛŒØ§ÙØª ÙÙ‡Ø±Ø³Øª Ø±Ø³Ù…ÛŒ Ø³Ø§Ø²Ù…Ø§Ù† ØªÚ©Ù…ÛŒÙ„ Ø®ÙˆØ§Ù‡Ø¯ Ø´Ø¯.">
    <div className="people-grid">
      {boardMembers.map((member, index) => <motion.article className="person-card glass-card" key={member.slug} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * .04 }}>
        <img src={asset(asset(asset('/images/placeholder-person.jpg')))} alt="Ø¬Ø§ÛŒ Ø¹Ú©Ø³ Ø¹Ø¶Ùˆ Ù‡ÛŒØ¦Øªâ€ŒÙ…Ø¯ÛŒØ±Ù‡" />
        <div className="person-copy"><span className="person-role">{member.role}</span><h2>{member.name}</h2><p><GraduationCap size={15} />{member.education}</p><a className="button person-button" href={`#/board/${member.slug}`}>Ù…Ø´Ø§Ù‡Ø¯Ù‡ Ø³ÙˆØ§Ø¨Ù‚ <ArrowLeft size={15} /></a></div>
      </motion.article>)}
    </div>
    <p className="content-disclaimer"><ShieldCheck size={17} /> Ù†Ø§Ù… Ùˆ Ø³ÙˆØ§Ø¨Ù‚ Ù†Ù…ÙˆÙ†Ù‡â€ŒØ§ÛŒ Ø¯Ø±Ø¬ Ù†Ø´Ø¯Ù‡â€ŒØ§Ù†Ø¯Ø› Ø¬Ø§ÛŒÚ¯Ø²ÛŒÙ†ÛŒ Ø§Ø·Ù„Ø§Ø¹Ø§Øª ÙˆØ§Ù‚Ø¹ÛŒ Ù†ÛŒØ§Ø²Ù…Ù†Ø¯ ØªØ£ÛŒÛŒØ¯ Ø³Ø§Ø²Ù…Ø§Ù† Ø§Ø³Øª.</p>
  </PageShell>;
}

function BoardProfile({ slug }) {
  const member = boardMembers.find((item) => item.slug === slug);
  if (!member) return <NotFound />;
  return <PageShell eyebrow="Ø³ÙˆØ§Ø¨Ù‚ Ùˆ Ø§Ø·Ù„Ø§Ø¹Ø§Øª" title={member.name} text="ØµÙØ­Ù‡ Ø§Ø®ØªØµØ§ØµÛŒ Ø¹Ø¶Ùˆ Ù‡ÛŒØ¦Øªâ€ŒÙ…Ø¯ÛŒØ±Ù‡">
    <article className="profile-panel glass-card">
      <img src={asset(asset(asset('/images/placeholder-person.jpg')))} alt="Ø¬Ø§ÛŒ Ø¹Ú©Ø³ Ø¹Ø¶Ùˆ Ù‡ÛŒØ¦Øªâ€ŒÙ…Ø¯ÛŒØ±Ù‡" />
      <div><span className="person-role">{member.role}</span><h2>{member.name}</h2><p><GraduationCap size={16} />{member.education}</p><p><BriefcaseBusiness size={16} />Ø³ÙˆØ§Ø¨Ù‚ Ø­Ø±ÙÙ‡â€ŒØ§ÛŒ Ù¾Ø³ Ø§Ø² ØªØ£ÛŒÛŒØ¯ Ø³Ø§Ø²Ù…Ø§Ù† Ø¯Ø±Ø¬ Ù…ÛŒâ€ŒØ´ÙˆØ¯.</p><p><BadgeCheck size={16} />Ø§Ø·Ù„Ø§Ø¹Ø§Øª Ø¹Ø¶ÙˆÛŒØª Ùˆ Ù…Ø³Ø¦ÙˆÙ„ÛŒØªâ€ŒÙ‡Ø§ Ø¯Ø± Ø§Ù†ØªØ¸Ø§Ø± ØªÚ©Ù…ÛŒÙ„</p><a className="button person-button" href="#/board"><ArrowLeft size={15} /> Ø¨Ø§Ø²Ú¯Ø´Øª Ø¨Ù‡ Ù‡ÛŒØ¦Øªâ€ŒÙ…Ø¯ÛŒØ±Ù‡</a></div>
    </article>
  </PageShell>;
}

function DeputiesPage() {
  return <PageShell eyebrow="Ø³Ø§Ø®ØªØ§Ø± Ø§Ø¬Ø±Ø§ÛŒÛŒ" title="Ù…Ø¹Ø§ÙˆÙ†Øªâ€ŒÙ‡Ø§ÛŒ Ø³Ø§Ø²Ù…Ø§Ù†" text="Ù†Ù…ÙˆÙ†Ù‡ Ø¯Ø³ØªÙ‡â€ŒØ¨Ù†Ø¯ÛŒ Ø­ÙˆØ²Ù‡â€ŒÙ‡Ø§Ø³ØªØ› Ø¹Ù†Ø§ÙˆÛŒÙ† Ù†Ù‡Ø§ÛŒÛŒØŒ Ù…Ø³Ø¦ÙˆÙ„Ø§Ù† Ùˆ Ù…Ø³ÛŒØ± Ø§Ø±ØªØ¨Ø§Ø·ÛŒ Ù¾Ø³ Ø§Ø² ØªØ£ÛŒÛŒØ¯ Ø³Ø§Ø²Ù…Ø§Ù† Ø¬Ø§ÛŒÚ¯Ø²ÛŒÙ† Ù…ÛŒâ€ŒØ´ÙˆÙ†Ø¯.">
    <div className="deputy-grid">
      {deputies.map((deputy, index) => <motion.a className="deputy-card glass-card" href={`#/deputies/${deputy.slug}`} key={deputy.slug} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * .05 }}>
        <img src={asset(asset(asset('/images/placeholder-person.jpg')))} alt="Ø¬Ø§ÛŒ Ø¹Ú©Ø³ Ù…Ø¹Ø§ÙˆÙ†" />
        <span className="person-role">Ù…Ø¹Ø§ÙˆÙ†Øª Ø³Ø§Ø²Ù…Ø§Ù†</span><h2>{deputy.title}</h2><p><UserRound size={15} />{deputy.lead}</p><span className="text-link">Ø´Ø±Ø­ ÙˆØ¸Ø§ÛŒÙ <ArrowLeft size={15} /></span>
      </motion.a>)}
    </div>
    <p className="content-disclaimer"><ShieldCheck size={17} /> Ø§Ø³Ø§Ù…ÛŒ Ù…Ø³Ø¦ÙˆÙ„Ø§Ù† Ùˆ Ø´Ù…Ø§Ø±Ù‡ ØªÙ…Ø§Ø³ Ù…Ø³ØªÙ‚ÛŒÙ… Ù¾Ø³ Ø§Ø² ØªØ£ÛŒÛŒØ¯ Ø³Ø§Ø²Ù…Ø§Ù† Ù…Ù†ØªØ´Ø± Ù…ÛŒâ€ŒØ´ÙˆØ¯.</p>
  </PageShell>;
}

function DeputyProfile({ slug }) {
  const deputy = deputies.find((item) => item.slug === slug);
  if (!deputy) return <NotFound />;
  return <PageShell eyebrow="Ø´Ø±Ø­ ÙˆØ¸Ø§ÛŒÙ Ùˆ Ø§Ø±ØªØ¨Ø§Ø·" title={deputy.title} text={deputy.lead}>
    <article className="profile-panel glass-card">
      <img src={asset(asset(asset('/images/placeholder-person.jpg')))} alt="Ø¬Ø§ÛŒ Ø¹Ú©Ø³ Ù…Ø¹Ø§ÙˆÙ†" />
      <div><span className="person-role">Ù…Ø³Ø¦ÙˆÙ„ÛŒØªâ€ŒÙ‡Ø§</span><h2>{deputy.title}</h2><p>{deputy.duties}</p><p><Phone size={16} />Ø´Ù…Ø§Ø±Ù‡ ØªÙ…Ø§Ø³ Ù…Ø³ØªÙ‚ÛŒÙ… Ù¾Ø³ Ø§Ø² ØªØ£ÛŒÛŒØ¯ Ø³Ø§Ø²Ù…Ø§Ù† Ø¯Ø±Ø¬ Ù…ÛŒâ€ŒØ´ÙˆØ¯.</p><a className="button person-button" href="#contact">Ø±Ø§Ù‡Ù†Ù…Ø§ÛŒÛŒ Ùˆ Ù…Ø´Ø§ÙˆØ±Ù‡ <ArrowLeft size={15} /></a><a className="plain-back" href="#/deputies">ÙÙ‡Ø±Ø³Øª Ù…Ø¹Ø§ÙˆÙ†Øªâ€ŒÙ‡Ø§</a></div>
    </article>
  </PageShell>;
}

function TariffsPage() {
  const maxAmount = visitTariffs[visitTariffs.length - 1][1];
  return <PageShell eyebrow="ØªØ¹Ø±ÙÙ‡â€ŒÙ‡Ø§ÛŒ Ù…ØµÙˆØ¨ Û±Û´Û°Ûµ" title="ØªØ¹Ø±ÙÙ‡ Ø®Ø¯Ù…Ø§Øª Ù¾Ø²Ø´Ú©ÛŒ" text="Ù…Ø¨Ø§Ù„Øº Ø²ÛŒØ± Ø¨Ø± Ø§Ø³Ø§Ø³ ØªØµØ§ÙˆÛŒØ± Ø§Ø±Ø³Ø§Ù„ÛŒ Ùˆ Ø¨Ù‡ Ø±ÛŒØ§Ù„ Ø¯Ø±Ø¬ Ø´Ø¯Ù‡â€ŒØ§Ù†Ø¯Ø› Ù¾ÛŒØ´ Ø§Ø² Ø§Ø³ØªÙØ§Ø¯Ù‡ Ø§Ø¬Ø±Ø§ÛŒÛŒØŒ Ø§ØµÙ„ Ø§Ø¨Ù„Ø§ØºÛŒÙ‡ Ùˆ Ø´Ø±Ø§ÛŒØ· Ø¨ÛŒÙ…Ù‡ Ø±Ø§ Ø¨Ø±Ø±Ø³ÛŒ Ú©Ù†ÛŒØ¯.">
    <section className="tariff-chart glass-card" aria-labelledby="visit-chart-title">
      <div className="tariff-heading"><span className="tariff-icon"><HeartPulse size={22} /></span><div><h2 id="visit-chart-title">ÙˆÛŒØ²ÛŒØª Ø¨Ø®Ø´ Ø®ØµÙˆØµÛŒ Â· Ø³Ø§Ù„ Û±Û´Û°Ûµ</h2><p>Ù…Ù‚Ø§ÛŒØ³Ù‡ Ù…Ø¨Ù„Øº Ø¢Ø²Ø§Ø¯ Ùˆ Ù…Ø¨Ù„Øº Ø¨ÛŒÙ…Ù‡ Ø¯Ø± Ø§Ø¨Ù„Ø§ØºÛŒÙ‡ Ø§Ø±Ø³Ø§Ù„ÛŒ</p></div><span className="rial-badge">Ø±ÛŒØ§Ù„</span></div>
      <div className="chart-legend"><span><i className="free-key" /> Ù…Ø¨Ù„Øº Ø¢Ø²Ø§Ø¯</span><span><i className="insurance-key" /> Ù…Ø¨Ù„Øº Ø¨ÛŒÙ…Ù‡</span></div>
      <div className="tariff-bars">{visitTariffs.map(([name, free, insurance]) => <div className="tariff-row" key={name}>
        <div className="tariff-label"><b>{name}</b><span>Ø¢Ø²Ø§Ø¯: {free.toLocaleString('fa-IR')} Â· Ø¨ÛŒÙ…Ù‡: {insurance.toLocaleString('fa-IR')}</span></div>
        <div className="tariff-bar-track"><span className="tariff-bar-free" style={{ width: `${(free / maxAmount) * 100}%` }} /><span className="tariff-bar-insurance" style={{ width: `${(insurance / maxAmount) * 100}%` }} /></div>
      </div>)}</div>
      <div className="tariff-table-scroll"><table className="tariff-table"><thead><tr><th>Ù†ÙˆØ¹ Ø®Ø¯Ù…Øª</th><th>Ù…Ø¨Ù„Øº Ø¢Ø²Ø§Ø¯ (Ø±ÛŒØ§Ù„)</th><th>Ù…Ø¨Ù„Øº Ø¨ÛŒÙ…Ù‡ (Ø±ÛŒØ§Ù„)</th></tr></thead><tbody>{visitTariffs.map(([name, free, insurance]) => <tr key={name}><th scope="row">{name}</th><td>{free.toLocaleString('fa-IR')}</td><td>{insurance.toLocaleString('fa-IR')}</td></tr>)}</tbody></table></div>
    </section>
    <section className="tariff-sources" aria-labelledby="tariff-source-title">
      <div className="section-heading"><div><span className="section-tag">Ø³Ù†Ø¯Ù‡Ø§ÛŒ Ù¾ÛŒÙˆØ³Øª</span><h2 id="tariff-source-title">Ø¬Ø¯ÙˆÙ„â€ŒÙ‡Ø§ÛŒ ØªØ¹Ø±ÙÙ‡ Ø§Ø±Ø³Ø§Ù„ÛŒ</h2><p>Ø¨Ø±Ø§ÛŒ Ø®ÙˆØ§Ù†Ø¯Ù† ØªÙ…Ø§Ù… Ø±Ø¯ÛŒÙâ€ŒÙ‡Ø§ Ùˆ Ù…Ø¨Ø§Ù„ØºØŒ ØªØµÙˆÛŒØ± Ù‡Ø± ØµÙØ­Ù‡ Ø±Ø§ Ø¨Ø§Ø² Ú©Ù†ÛŒØ¯.</p></div></div>
      <div className="tariff-source-grid">{tariffSources.map((source) => <a className="tariff-source glass-card" href={source.image} target="_blank" rel="noreferrer" key={source.image}>
        <img src={source.image} alt={source.title} loading="lazy" /><div><h3>{source.title}</h3><p>{source.detail}</p><span>Ù…Ø´Ø§Ù‡Ø¯Ù‡ ØªØµÙˆÛŒØ± Ú©Ø§Ù…Ù„ <ArrowUpLeft size={15} /></span></div>
      </a>)}</div>
    </section>
    <p className="content-disclaimer"><FileText size={17} /> ØªØ¹Ø±ÙÙ‡â€ŒÙ‡Ø§ÛŒ Ø¯Ù†Ø¯Ø§Ù†â€ŒÙ¾Ø²Ø´Ú©ÛŒ Ùˆ Ù¾Ø±Ø³ØªØ§Ø±ÛŒ Ø§Ø² Ø±ÙˆÛŒ Ø§ØµÙ„ ØªØµØ§ÙˆÛŒØ± Ù‚Ø§Ø¨Ù„ Ø¨Ø±Ø±Ø³ÛŒâ€ŒØ§Ù†Ø¯Ø› Ø§Ø¹Ø¯Ø§Ø¯ Ø¬Ø¯ÙˆÙ„ Ù…Ù‚Ø§ÛŒØ³Ù‡ ÙÙ‚Ø· Ø¨Ø±Ø§ÛŒ ÙˆÛŒØ²ÛŒØª Ø¯Ø±Ø¬ Ø´Ø¯Ù‡â€ŒØ§Ù†Ø¯ ØªØ§ Ø§Ø² Ø®Ø·Ø§ÛŒ Ø®ÙˆØ§Ù†Ø´ Ø§Ø³Ú©Ù† Ø¬Ù„ÙˆÚ¯ÛŒØ±ÛŒ Ø´ÙˆØ¯.</p>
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
      setError(true); setMessage('ØªØµÙˆÛŒØ± Ø¨Ø§ÛŒØ¯ JPGØŒ PNG ÛŒØ§ WebP Ùˆ Ø­Ø¯Ø§Ú©Ø«Ø± Û¶Û°Û° Ú©ÛŒÙ„ÙˆØ¨Ø§ÛŒØª Ø¨Ø§Ø´Ø¯.'); return false;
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
      if (!response.ok) throw new Error(data.message || 'Ø§Ø±Ø³Ø§Ù„ Ø±Ù…Ø² ØªØ£ÛŒÛŒØ¯ Ø§Ù†Ø¬Ø§Ù… Ù†Ø´Ø¯.');
      setStep('verify'); setMessage(data.developmentCode ? `Ø±Ù…Ø² Ø¢Ø²Ù…Ø§ÛŒØ´ÛŒ Ù…Ø­ÛŒØ· ØªÙˆØ³Ø¹Ù‡: ${data.developmentCode}` : 'Ø±Ù…Ø² ÛŒÚ©Ø¨Ø§Ø±Ù…ØµØ±Ù Ø§Ø±Ø³Ø§Ù„ Ø´Ø¯Ø› Ø´Ù…Ø§Ø±Ù‡ Ù‡Ù…Ø±Ø§Ù‡ Ø®ÙˆØ¯ Ø±Ø§ Ø¨Ø±Ø±Ø³ÛŒ Ú©Ù†ÛŒØ¯.');
    } catch (requestError) { setError(true); setMessage(requestError.message || 'Ø§ØªØµØ§Ù„ Ø¨Ù‡ Ø³Ø§Ù…Ø§Ù†Ù‡ Ø¨Ø±Ù‚Ø±Ø§Ø± Ù†Ø´Ø¯.'); }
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
      if (!response.ok) throw new Error(data.message || 'Ø«Ø¨Øª Ø¯Ø±Ø®ÙˆØ§Ø³Øª Ø§Ù†Ø¬Ø§Ù… Ù†Ø´Ø¯.');
      setStep('done'); setMessage(data.message || 'Ø¯Ø±Ø®ÙˆØ§Ø³Øª Ø´Ù…Ø§ Ø«Ø¨Øª Ø´Ø¯ Ùˆ Ù¾Ø³ Ø§Ø² Ø¨Ø±Ø±Ø³ÛŒ Ù…Ø¯Ø§Ø±Ú© Ø¯Ø± ÙÙ‡Ø±Ø³Øª Ù¾Ø²Ø´Ú©Ø§Ù† Ù†Ù…Ø§ÛŒØ´ Ø¯Ø§Ø¯Ù‡ Ø®ÙˆØ§Ù‡Ø¯ Ø´Ø¯.');
    } catch (requestError) { setError(true); setMessage(requestError.message || 'Ø§ØªØµØ§Ù„ Ø¨Ù‡ Ø³Ø§Ù…Ø§Ù†Ù‡ Ø¨Ø±Ù‚Ø±Ø§Ø± Ù†Ø´Ø¯.'); }
    finally { setBusy(false); }
  }

  return <PageShell eyebrow="Ù¾Ø±ØªØ§Ù„ Ø§Ø¹Ø¶Ø§" title="Ø«Ø¨Øªâ€ŒÙ†Ø§Ù… Ù¾Ø²Ø´Ú©" text="Ù…Ø´Ø®ØµØ§Øª Ø­Ø±ÙÙ‡â€ŒØ§ÛŒ Ø®ÙˆØ¯ Ø±Ø§ ÙˆØ§Ø±Ø¯ Ú©Ù†ÛŒØ¯Ø› Ù†Ù…Ø§ÛŒØ´ Ø¹Ù…ÙˆÙ…ÛŒ Ù¾Ø³ Ø§Ø² Ø¨Ø±Ø±Ø³ÛŒ Ø¹Ø¶ÙˆÛŒØª Ùˆ Ù¾Ø±ÙˆØ§Ù†Ù‡ Ø§Ù†Ø¬Ø§Ù… Ù…ÛŒâ€ŒØ´ÙˆØ¯.">
    <div className="registration-layout">
      <form className="registration-form glass-card" onSubmit={step === 'details' ? requestCode : finishRegistration}>
        <div className="registration-progress"><span className={step !== 'details' ? 'current' : 'active'}>Û±. Ù…Ø´Ø®ØµØ§Øª</span><i /><span className={step !== 'details' ? 'active' : ''}>Û². ØªØ£ÛŒÛŒØ¯ Ø´Ù…Ø§Ø±Ù‡</span></div>
        {step === 'done' ? <div className="registration-success"><span><Check size={28} /></span><h2>Ø¯Ø±Ø®ÙˆØ§Ø³Øª Ø«Ø¨Øª Ø´Ø¯</h2><p>{message}</p><a className="button person-button" href="#/doctor-register">Ø«Ø¨Øª Ù¾Ø²Ø´Ú© Ø¯ÛŒÚ¯Ø± <ArrowLeft size={15} /></a></div> : <>
          {step === 'details' ? <>
            <label>Ù†Ø§Ù… Ùˆ Ù†Ø§Ù… Ø®Ø§Ù†ÙˆØ§Ø¯Ú¯ÛŒ<input required minLength="3" maxLength="120" value={form.name} onChange={(event) => update('name', event.target.value)} autoComplete="name" /></label>
            <div className="form-row"><label>Ø´Ù…Ø§Ø±Ù‡ Ù†Ø¸Ø§Ù… Ù¾Ø²Ø´Ú©ÛŒ<input required inputMode="numeric" minLength="4" maxLength="16" value={form.membershipNumber} onChange={(event) => update('membershipNumber', normalizeDigits(event.target.value))} /></label><label>Ø´Ù…Ø§Ø±Ù‡ Ù‡Ù…Ø±Ø§Ù‡<input required pattern="09[0-9]{9}" inputMode="numeric" autoComplete="tel" value={form.phone} onChange={(event) => update('phone', normalizeDigits(event.target.value))} placeholder="Û°Û¹Û±Û²Û³Û´ÛµÛ¶Û·Û¸Û¹" /></label></div>
            <div className="form-row"><label>ØªØ®ØµØµ<input required maxLength="80" value={form.specialty} onChange={(event) => update('specialty', event.target.value)} placeholder="Ù…Ø«Ù„Ø§Ù‹ Ù¾Ø²Ø´Ú© Ø¹Ù…ÙˆÙ…ÛŒ" /></label><label>Ø¹Ù†ÙˆØ§Ù† Ø´ØºÙ„ÛŒ<input required maxLength="100" value={form.title} onChange={(event) => update('title', event.target.value)} /></label></div>
            <label>Ù…Ø¯Ø±Ú© ØªØ­ØµÛŒÙ„ÛŒ<input required maxLength="120" value={form.education} onChange={(event) => update('education', event.target.value)} /></label>
            <label className="photo-upload"><span><Upload size={17} /> ØªØµÙˆÛŒØ± Ù¾Ø±Ø³Ù†Ù„ÛŒ (Ø­Ø¯Ø§Ú©Ø«Ø± Û¶Û°Û° Ú©ÛŒÙ„ÙˆØ¨Ø§ÛŒØª)</span><input type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => { if (!selectPhoto(event.target.files?.[0])) event.target.value = ''; }} required />{photoPreview && <img src={photoPreview} alt="Ù¾ÛŒØ´â€ŒÙ†Ù…Ø§ÛŒØ´ ØªØµÙˆÛŒØ± Ù¾Ø±ÙˆÙØ§ÛŒÙ„" />}</label>
            <p className="verification-note"><ShieldCheck size={16} /> Ú©Ø¯ Ù¾ÛŒØ§Ù…Ú©ÛŒ ÙÙ‚Ø· Ø¯Ø³ØªØ±Ø³ÛŒ Ø¨Ù‡ Ø´Ù…Ø§Ø±Ù‡ Ù‡Ù…Ø±Ø§Ù‡ Ø±Ø§ ØªØ£ÛŒÛŒØ¯ Ù…ÛŒâ€ŒÚ©Ù†Ø¯. ØªØ·Ø¨ÛŒÙ‚ Ù†Ø§Ù… Ù…Ø§Ù„Ú© Ø³ÛŒÙ…â€ŒÚ©Ø§Ø±Øª Ù†ÛŒØ§Ø²Ù…Ù†Ø¯ Ø³Ø±ÙˆÛŒØ³ Ø±Ø³Ù…ÛŒ Ø§Ø­Ø±Ø§Ø² Ù‡ÙˆÛŒØª Ø§Ø³Øª.</p>
            <button className="button button-primary form-submit" disabled={busy}>{busy ? 'Ø¯Ø± Ø­Ø§Ù„ Ø§Ø±Ø³Ø§Ù„â€¦' : 'Ø¯Ø±ÛŒØ§ÙØª Ú©Ø¯ ØªØ£ÛŒÛŒØ¯'} <ArrowLeft size={16} /></button>
          </> : <>
            <div className="otp-intro"><span><Phone size={19} /></span><h2>Ú©Ø¯ Ø§Ø±Ø³Ø§Ù„â€ŒØ´Ø¯Ù‡ Ø±Ø§ ÙˆØ§Ø±Ø¯ Ú©Ù†ÛŒØ¯</h2><p>Ú©Ø¯ Ù¾ÛŒØ§Ù…Ú©ÛŒ Ø¨Ø±Ø§ÛŒ Ø´Ù…Ø§Ø±Ù‡ {form.phone} ÙØ±Ø³ØªØ§Ø¯Ù‡ Ø´Ø¯.</p></div>
            <label>Ú©Ø¯ ÛŒÚ©Ø¨Ø§Ø±Ù…ØµØ±Ù<input required minLength="6" maxLength="6" inputMode="numeric" autoComplete="one-time-code" value={code} onChange={(event) => setCode(normalizeDigits(event.target.value))} /></label>
            <button className="button button-primary form-submit" disabled={busy}>{busy ? 'Ø¯Ø± Ø­Ø§Ù„ Ø¨Ø±Ø±Ø³ÛŒâ€¦' : 'ØªØ£ÛŒÛŒØ¯ Ùˆ Ø«Ø¨Øª Ø¯Ø±Ø®ÙˆØ§Ø³Øª'} <Check size={16} /></button>
            <button className="plain-back" type="button" onClick={() => setStep('details')}>ÙˆÛŒØ±Ø§ÛŒØ´ Ù…Ø´Ø®ØµØ§Øª</button>
          </>}
        </>}
        {message && step !== 'done' && <p className={error ? 'form-status form-error' : 'form-status'} role="status">{message}</p>}
      </form>
      <aside className="registration-aside glass-card"><span className="aside-icon"><IdCard size={24} /></span><h2>Ø´Ø±Ø§ÛŒØ· Ø¨Ø±Ø±Ø³ÛŒ Ø¯Ø±Ø®ÙˆØ§Ø³Øª</h2><ul><li><Check size={15} />Ø´Ù…Ø§Ø±Ù‡ Ù‡Ù…Ø±Ø§Ù‡ Ø¨Ø§ Ø±Ù…Ø² ÛŒÚ©Ø¨Ø§Ø±Ù…ØµØ±Ù ØªØ£ÛŒÛŒØ¯ Ù…ÛŒâ€ŒØ´ÙˆØ¯.</li><li><Check size={15} />Ø´Ù…Ø§Ø±Ù‡ Ù†Ø¸Ø§Ù… Ù¾Ø²Ø´Ú©ÛŒ Ùˆ Ù¾Ø±ÙˆØ§Ù†Ù‡ Ø¨Ø±Ø±Ø³ÛŒ Ø®ÙˆØ§Ù‡Ø¯ Ø´Ø¯.</li><li><Check size={15} />Ø§Ø·Ù„Ø§Ø¹Ø§Øª ØªØ§ Ø²Ù…Ø§Ù† ØªØ£ÛŒÛŒØ¯ Ø³Ø§Ø²Ù…Ø§Ù† Ø¯Ø± Ø¬Ø³Øªâ€ŒÙˆØ¬ÙˆÛŒ Ø¹Ù…ÙˆÙ…ÛŒ Ù†Ù…Ø§ÛŒØ´ Ø¯Ø§Ø¯Ù‡ Ù†Ù…ÛŒâ€ŒØ´ÙˆØ¯.</li></ul><p>Ø¯Ø± ØµÙˆØ±Øª Ù†ÛŒØ§Ø² Ø¨Ù‡ Ø±Ø§Ù‡Ù†Ù…Ø§ÛŒÛŒØŒ Ø§Ø² <a href="#contact">Ø¨Ø®Ø´ ØªÙ…Ø§Ø³ Ø¨Ø§ Ù…Ø§</a> Ø§Ø³ØªÙØ§Ø¯Ù‡ Ú©Ù†ÛŒØ¯.</p></aside>
    </div>
  </PageShell>;
}

function NotFound() {
  return <PageShell eyebrow="ØµÙØ­Ù‡ Ù¾ÛŒØ¯Ø§ Ù†Ø´Ø¯" title="Ø§ÛŒÙ† ØµÙØ­Ù‡ Ø¯Ø± Ø¯Ø³ØªØ±Ø³ Ù†ÛŒØ³Øª"><a className="button person-button" href="#/board">Ø¨Ø§Ø²Ú¯Ø´Øª Ø¨Ù‡ Ù‡ÛŒØ¦Øªâ€ŒÙ…Ø¯ÛŒØ±Ù‡ <ArrowLeft size={15} /></a></PageShell>;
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


