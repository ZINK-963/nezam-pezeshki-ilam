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
  { icon: FileCheck2, title: 'ØµØ¯ÙˆØ± Ùˆ ØªÙ…Ø¯ÛŒØ¯ Ù¾Ø±ÙˆØ§Ù†Ù‡', text: 'Ø±Ø§Ù‡Ù†Ù…Ø§ÛŒ Ù…Ø±Ø§Ø­Ù„ØŒ Ù…Ø¯Ø§Ø±Ú© Ùˆ Ù¾ÛŒÚ¯ÛŒØ±ÛŒ Ø¯Ø±Ø®ÙˆØ§Ø³Øªâ€ŒÙ‡Ø§ÛŒ Ù¾Ø±ÙˆØ§Ù†Ù‡ ÙØ¹Ø§Ù„ÛŒØª.', color: 'mint' },
  { icon: Award, title: 'Ú¯ÙˆØ§Ù‡ÛŒ Ø­Ø³Ù† Ø§Ù†Ø¬Ø§Ù… Ú©Ø§Ø±', text: 'Ø¯Ø±Ø®ÙˆØ§Ø³Øª Ùˆ Ù¾ÛŒÚ¯ÛŒØ±ÛŒ Ú¯ÙˆØ§Ù‡ÛŒâ€ŒÙ‡Ø§ÛŒ Ø­Ø±ÙÙ‡â€ŒØ§ÛŒ Ùˆ Ø§Ø³ØªØ¹Ù„Ø§Ù…â€ŒÙ‡Ø§ÛŒ Ù…ÙˆØ±Ø¯Ù†ÛŒØ§Ø².', color: 'lavender' },
  { icon: BookOpen, title: 'Ø¢Ù…ÙˆØ²Ø´ Ù…Ø¯Ø§ÙˆÙ…', text: 'Ø¯ÙˆØ±Ù‡â€ŒÙ‡Ø§ØŒ Ú©Ø§Ø±Ú¯Ø§Ù‡â€ŒÙ‡Ø§ Ùˆ Ø¨Ø±Ù†Ø§Ù…Ù‡â€ŒÙ‡Ø§ÛŒ Ø¨Ø§Ø²Ø¢Ù…ÙˆØ²ÛŒ Ø¬Ø§Ù…Ø¹Ù‡ Ù¾Ø²Ø´Ú©ÛŒ Ø§ÛŒÙ„Ø§Ù….', color: 'peach' },
  { icon: HeartHandshake, title: 'Ø­Ù…Ø§ÛŒØª Ùˆ Ø±ÙØ§Ù‡ Ø§Ø¹Ø¶Ø§', text: 'Ø¢Ø´Ù†Ø§ÛŒÛŒ Ø¨Ø§ ØªØ³Ù‡ÛŒÙ„Ø§ØªØŒ Ø®Ø¯Ù…Ø§Øª Ø­Ù…Ø§ÛŒØªÛŒ Ùˆ Ø¨Ø±Ù†Ø§Ù…Ù‡â€ŒÙ‡Ø§ÛŒ Ø±ÙØ§Ù‡ÛŒ Ø§Ø¹Ø¶Ø§.', color: 'blue' },
  { icon: MessageCircle, title: 'Ø±Ø³ÛŒØ¯Ú¯ÛŒ Ø¨Ù‡ Ø´Ú©Ø§ÛŒØ§Øª', text: 'Ø±Ø§Ù‡Ù†Ù…Ø§ÛŒ Ø«Ø¨Øª Ø¯Ø±Ø®ÙˆØ§Ø³Øª Ùˆ Ø¢Ø´Ù†Ø§ÛŒÛŒ Ø¨Ø§ Ù…Ø³ÛŒØ± Ø±Ø³ÛŒØ¯Ú¯ÛŒ Ùˆ Ù¾ÛŒÚ¯ÛŒØ±ÛŒ.', color: 'rose' },
  { icon: FileText, title: 'Ù‚ÙˆØ§Ù†ÛŒÙ† Ùˆ ØªØ¹Ø±ÙÙ‡â€ŒÙ‡Ø§', text: 'Ø¯Ø³ØªØ±Ø³ÛŒ Ø³Ø§Ø¯Ù‡ Ø¨Ù‡ Ø¢ÛŒÛŒÙ†â€ŒÙ†Ø§Ù…Ù‡â€ŒÙ‡Ø§ØŒ Ø¶ÙˆØ§Ø¨Ø· Ùˆ Ø§Ø·Ù„Ø§Ø¹ÛŒÙ‡â€ŒÙ‡Ø§ÛŒ Ø±Ø³Ù…ÛŒ.', color: 'sand' },
];

const newsDate = new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'Asia/Tehran',
}).format(new Date());

const news = [
  { category: 'Ø®Ø¨Ø± Ø³Ø§Ø²Ù…Ø§Ù†', date: newsDate, title: 'Ø¯Ø± Ø§ÛŒÙ†Ø¬Ø§ Ø§Ø®Ø¨Ø§Ø± Ù…Ù‡Ù… Ø³Ø§Ø²Ù…Ø§Ù† Ù‚Ø±Ø§Ø± Ø®ÙˆØ§Ù‡Ø¯ Ú¯Ø±ÙØª', image: asset(asset('/images/placeholder-news.jpg')) },
  { category: 'Ø®Ø¨Ø± Ø³Ø§Ø²Ù…Ø§Ù†', date: newsDate, title: 'Ø¯Ø± Ø§ÛŒÙ†Ø¬Ø§ Ø§Ø®Ø¨Ø§Ø± Ù…Ù‡Ù… Ø³Ø§Ø²Ù…Ø§Ù† Ù‚Ø±Ø§Ø± Ø®ÙˆØ§Ù‡Ø¯ Ú¯Ø±ÙØª', image: asset(asset('/images/placeholder-news.jpg')) },
  { category: 'Ø®Ø¨Ø± Ø³Ø§Ø²Ù…Ø§Ù†', date: newsDate, title: 'Ø¯Ø± Ø§ÛŒÙ†Ø¬Ø§ Ø§Ø®Ø¨Ø§Ø± Ù…Ù‡Ù… Ø³Ø§Ø²Ù…Ø§Ù† Ù‚Ø±Ø§Ø± Ø®ÙˆØ§Ù‡Ø¯ Ú¯Ø±ÙØª', image: asset(asset('/images/placeholder-news.jpg')) },
];

const showcaseSlides = [
  { image: asset(asset('/images/placeholder-banner.jpg')), alt: 'Ø¬Ø§ÛŒ ØªØµÙˆÛŒØ± Ø¨Ù†Ø± Ø³Ø§Ø²Ù…Ø§Ù†', eyebrow: 'Ø¯Ø³ØªØ±Ø³ÛŒ Ø¢Ø³Ø§Ù† Ùˆ Ø´ÙØ§Ù', title: 'Ø®Ø¯Ù…Ø§Øª Ø­Ø±ÙÙ‡â€ŒØ§ÛŒ Ø¨Ø±Ø§ÛŒ Ø¬Ø§Ù…Ø¹Ù‡ Ù¾Ø²Ø´Ú©ÛŒ', text: 'Ø±Ø§Ù‡Ù†Ù…Ø§ÛŒ Ø®Ø¯Ù…Ø§ØªØŒ Ù…Ø³ÛŒØ± Ù¾ÛŒÚ¯ÛŒØ±ÛŒ Ùˆ Ø§Ø·Ù„Ø§Ø¹Ø§Øª Ù…ÙˆØ±Ø¯Ù†ÛŒØ§Ø² Ø§Ø¹Ø¶Ø§ÛŒ Ø³Ø§Ø²Ù…Ø§Ù† Ø¯Ø± ÛŒÚ© Ù†Ú¯Ø§Ù‡.', action: 'Ù…Ø´Ø§Ù‡Ø¯Ù‡ Ø®Ø¯Ù…Ø§Øª', href: '#services' },
  { image: asset(asset('/images/placeholder-banner.jpg')), alt: 'Ø¬Ø§ÛŒ ØªØµÙˆÛŒØ± Ø¨Ù†Ø± Ø³Ø§Ø²Ù…Ø§Ù†', eyebrow: 'Ø§Ø±Ú©Ø§Ù† Ø³Ø§Ø²Ù…Ø§Ù†', title: 'Ø¢Ø´Ù†Ø§ÛŒÛŒ Ø¨Ø§ Ù‡ÛŒØ¦Øªâ€ŒÙ…Ø¯ÛŒØ±Ù‡', text: 'Ø§Ø·Ù„Ø§Ø¹Ø§Øª Ùˆ Ø³ÙˆØ§Ø¨Ù‚ Ø§Ø¹Ø¶Ø§ Ø¯Ø± ØµÙØ­Ù‡ Ø§Ø®ØªØµØ§ØµÛŒ Ù‡Ø± Ø¹Ø¶ÙˆØŒ Ù¾Ø³ Ø§Ø² ØªØ£ÛŒÛŒØ¯ Ø³Ø§Ø²Ù…Ø§Ù†.', action: 'Ù…Ø´Ø§Ù‡Ø¯Ù‡ Ù‡ÛŒØ¦Øªâ€ŒÙ…Ø¯ÛŒØ±Ù‡', href: '#/board' },
  { image: asset(asset('/images/placeholder-banner.jpg')), alt: 'Ø¬Ø§ÛŒ ØªØµÙˆÛŒØ± Ø¨Ù†Ø± Ø³Ø§Ø²Ù…Ø§Ù†', eyebrow: 'Ø§Ø¨Ù„Ø§ØºÛŒÙ‡â€ŒÙ‡Ø§ÛŒ Û±Û´Û°Ûµ', title: 'ØªØ¹Ø±ÙÙ‡â€ŒÙ‡Ø§ÛŒ Ø®Ø¯Ù…Ø§Øª Ù¾Ø²Ø´Ú©ÛŒ', text: 'Ø¬Ø¯ÙˆÙ„ ØªØ¹Ø±ÙÙ‡ Ùˆ ØªØµÙˆÛŒØ± Ø§Ø³Ù†Ø§Ø¯ Ø§Ø±Ø³Ø§Ù„ÛŒ Ø±Ø§ Ø¯Ø± Ù‚Ø§Ù„Ø¨ÛŒ Ø®ÙˆØ§Ù†Ø§ Ùˆ Ù‚Ø§Ø¨Ù„ Ø¨Ø±Ø±Ø³ÛŒ Ø¨Ø¨ÛŒÙ†ÛŒØ¯.', action: 'Ù…Ø´Ø§Ù‡Ø¯Ù‡ ØªØ¹Ø±ÙÙ‡â€ŒÙ‡Ø§', href: '#/tariffs' },
  { image: asset(asset('/images/placeholder-banner.jpg')), alt: 'Ø¬Ø§ÛŒ ØªØµÙˆÛŒØ± Ø¨Ù†Ø± Ø³Ø§Ø²Ù…Ø§Ù†', eyebrow: 'Ø³Ø§Ø®ØªØ§Ø± Ø³Ø§Ø²Ù…Ø§Ù†', title: 'Ù…Ø¹Ø§ÙˆÙ†Øªâ€ŒÙ‡Ø§ Ùˆ Ø´Ø±Ø­ ÙˆØ¸Ø§ÛŒÙ', text: 'Ù…Ø¹Ø±ÙÛŒ Ù…Ø¹Ø§ÙˆÙ†Øªâ€ŒÙ‡Ø§ÛŒ Ø³Ø§Ø²Ù…Ø§Ù†ØŒ Ø­ÙˆØ²Ù‡ Ù…Ø³Ø¦ÙˆÙ„ÛŒØª Ùˆ Ù…Ø³ÛŒØ± Ø§Ø±ØªØ¨Ø§Ø· Ø¨Ø±Ø§ÛŒ Ø¯Ø±ÛŒØ§ÙØª Ø±Ø§Ù‡Ù†Ù…Ø§ÛŒÛŒ.', action: 'Ù…Ø¹Ø±ÙÛŒ Ù…Ø¹Ø§ÙˆÙ†Øªâ€ŒÙ‡Ø§', href: '#/deputies' },
  { image: asset(asset('/images/placeholder-banner.jpg')), alt: 'Ø¬Ø§ÛŒ ØªØµÙˆÛŒØ± Ø¨Ù†Ø± Ø³Ø§Ø²Ù…Ø§Ù†', eyebrow: 'Ù‡Ù…Ø±Ø§Ù‡ Ø¬Ø§Ù…Ø¹Ù‡ Ù¾Ø²Ø´Ú©ÛŒ', title: 'Ø«Ø¨Øªâ€ŒÙ†Ø§Ù… Ù¾Ø²Ø´Ú©Ø§Ù†', text: 'Ù¾Ø±ÙˆÙØ§ÛŒÙ„ Ø­Ø±ÙÙ‡â€ŒØ§ÛŒ Ø®ÙˆØ¯ Ø±Ø§ Ø«Ø¨Øª Ú©Ù†ÛŒØ¯Ø› Ù†Ù…Ø§ÛŒØ´ Ø¹Ù…ÙˆÙ…ÛŒ Ù¾Ø³ Ø§Ø² Ø¨Ø±Ø±Ø³ÛŒ Ù…Ø¯Ø§Ø±Ú© Ø§Ù†Ø¬Ø§Ù… Ù…ÛŒâ€ŒØ´ÙˆØ¯.', action: 'Ø«Ø¨Øªâ€ŒÙ†Ø§Ù… Ù¾Ø²Ø´Ú©', href: '#/doctor-register' },
];

const events = [
  { day: 'Û°Û¶', month: 'Ø¢Ø°Ø±', title: 'Ú©Ø§Ø±Ú¯Ø§Ù‡ Ø§ØµÙˆÙ„ Ø§Ø±ØªØ¨Ø§Ø· Ø­Ø±ÙÙ‡â€ŒØ§ÛŒ Ø¨Ø§ Ø¨ÛŒÙ…Ø§Ø±', kind: 'Ú©Ø§Ø±Ú¯Ø§Ù‡ Ø¢Ù…ÙˆØ²Ø´ÛŒ', time: 'Ù¾Ù†Ø¬Ø´Ù†Ø¨Ù‡ØŒ Ø³Ø§Ø¹Øª Û¹:Û°Û°' },
  { day: 'Û±Û²', month: 'Ø¢Ø°Ø±', title: 'Ù†Ø´Ø³Øª Ø¨Ø±Ø±Ø³ÛŒ Ú†Ø§Ù„Ø´â€ŒÙ‡Ø§ÛŒ Ø¬Ø§Ù…Ø¹Ù‡ Ù¾Ø²Ø´Ú©ÛŒ Ø§Ø³ØªØ§Ù†', kind: 'Ù†Ø´Ø³Øª ØªØ®ØµØµÛŒ', time: 'Ú†Ù‡Ø§Ø±Ø´Ù†Ø¨Ù‡ØŒ Ø³Ø§Ø¹Øª Û±Û·:Û°Û°' },
  { day: 'Û²Û°', month: 'Ø¢Ø°Ø±', title: 'Ø¯ÙˆØ±Ù‡ Ø¨Ø§Ø²Ø¢Ù…ÙˆØ²ÛŒ Ù…Ø¯ÛŒØ±ÛŒØª Ù…Ø·Ø¨ Ùˆ Ù…Ø³Ø¦ÙˆÙ„ÛŒØª Ø­Ø±ÙÙ‡â€ŒØ§ÛŒ', kind: 'Ø¯ÙˆØ±Ù‡ Ø¨Ø§Ø²Ø¢Ù…ÙˆØ²ÛŒ', time: 'Ù¾Ù†Ø¬Ø´Ù†Ø¨Ù‡ØŒ Ø³Ø§Ø¹Øª Û¸:Û³Û°' },
];

const specialties = ['Ù‡Ù…Ù‡ ØªØ®ØµØµâ€ŒÙ‡Ø§', 'Ù¾Ø²Ø´Ú© Ø¹Ù…ÙˆÙ…ÛŒ', 'Ø¯Ù†Ø¯Ø§Ù†â€ŒÙ¾Ø²Ø´Ú©ÛŒ', 'Ø¯Ø§Ø±ÙˆØ³Ø§Ø²ÛŒ', 'Ù…Ø§Ù…Ø§ÛŒÛŒ', 'Ø¢Ø²Ù…Ø§ÛŒØ´Ú¯Ø§Ù‡'];

function normalizeDigits(value) {
  return value.replace(/[Û°-Û¹Ù -Ù©]/g, (digit) => {
    const code = digit.charCodeAt(0);
    return String(code >= 0x06f0 ? code - 0x06f0 : code - 0x0660);
  });
}

function Logo() {
  return <a className="brand" href="#home" aria-label="ØµÙØ­Ù‡ Ø§ØµÙ„ÛŒ Ù†Ø¸Ø§Ù… Ù¾Ø²Ø´Ú©ÛŒ Ø§ÛŒÙ„Ø§Ù…">
    <img className="brand-emblem" src={asset(asset(asset('/images/IRIMC_logo.png')))} width="56" height="56" alt="Ù†Ø´Ø§Ù† Ø³Ø§Ø²Ù…Ø§Ù† Ù†Ø¸Ø§Ù… Ù¾Ø²Ø´Ú©ÛŒ Ø¬Ù…Ù‡ÙˆØ±ÛŒ Ø§Ø³Ù„Ø§Ù…ÛŒ Ø§ÛŒØ±Ø§Ù†" />
    <span className="brand-divider" aria-hidden="true" />
    <span className="brand-copy"><strong>Ø³Ø§Ø²Ù…Ø§Ù† Ù†Ø¸Ø§Ù… Ù¾Ø²Ø´Ú©ÛŒ</strong><small>Ø¬Ù…Ù‡ÙˆØ±ÛŒ Ø§Ø³Ù„Ø§Ù…ÛŒ Ø§ÛŒØ±Ø§Ù†</small><b>Ø§Ø³ØªØ§Ù† Ø§ÛŒÙ„Ø§Ù…</b></span>
  </a>;
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('ØµÙØ­Ù‡ Ø§ØµÙ„ÛŒ');
  const [redirecting, setRedirecting] = useState(false);
  const [redirectExit, setRedirectExit] = useState(false);
  const links = [
    ['ØµÙØ­Ù‡ Ø§ØµÙ„ÛŒ', '#home'],
    ['Ø®Ø¯Ù…Ø§Øª Ø³Ø§Ø²Ù…Ø§Ù†', '#services'],
    ['Ø§Ø®Ø¨Ø§Ø±', '#news', true],
    ['Ù‡ÛŒØ¦Øªâ€ŒÙ…Ø¯ÛŒØ±Ù‡', '#/board'],
    ['Ù…Ø¹Ø§ÙˆÙ†Øªâ€ŒÙ‡Ø§', '#/deputies'],
    ['ØªØ¹Ø±ÙÙ‡â€ŒÙ‡Ø§', '#/tariffs'],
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
      <nav id="primary-navigation" className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Ù†Ø§ÙˆØ¨Ø±ÛŒ Ø§ØµÙ„ÛŒ">
        {links.map(([label, href, news]) => <a className={activeLink === label ? 'active' : ''} key={label} href={href} aria-current={activeLink === label ? 'page' : undefined} onClick={() => { setActiveLink(label); setMenuOpen(false); }}>
          {activeLink === label && <motion.span className="nav-active-bubble" layoutId="nav-active-bubble" transition={{ type: 'spring', stiffness: 430, damping: 32 }} />}
          <span className="nav-label">{news && <Megaphone size={15} />}{label}</span>
        </a>)}
      </nav>
      <div className="header-actions">
        <a className="header-search" href="#doctors" aria-label="Ø¬Ø³Øªâ€ŒÙˆØ¬Ùˆ"><Search size={18} /><span>Ø¬Ø³ØªØ¬Ùˆ</span></a>
        <button className="header-login" type="button" onClick={() => setRedirecting(true)} disabled={redirecting}><UserRound size={17} /><span className="login-label-wide">ÙˆØ±ÙˆØ¯ Ú©Ø§Ø±Ø¨Ø±Ø§Ù†</span><span className="login-label-compact">ÙˆØ±ÙˆØ¯</span></button>
        <button className="menu-toggle" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="primary-navigation" aria-label={menuOpen ? 'Ø¨Ø³ØªÙ† Ù…Ù†Ùˆ' : 'Ø¨Ø§Ø² Ú©Ø±Ø¯Ù† Ù…Ù†Ùˆ'}>{menuOpen ? <X /> : <Menu />}</button>
      </div>
    </div>
    {redirecting && <motion.div className="redirect-overlay" initial={{ opacity: 0 }} animate={{ opacity: redirectExit ? 0 : 1 }} transition={{ duration: .42, ease: 'easeInOut' }} role="status" aria-live="polite">
      <motion.div className="redirect-card" initial={{ opacity: 0, y: 22, scale: .96 }} animate={{ opacity: redirectExit ? 0 : 1, y: redirectExit ? -12 : 0, scale: redirectExit ? .97 : 1 }} transition={{ duration: .42, ease: 'easeOut' }}>
        <img src={asset(asset(asset('/images/IRIMC_logo.png')))} width="104" height="104" alt="Ù„ÙˆÚ¯ÙˆÛŒ Ø³Ø§Ø²Ù…Ø§Ù† Ù†Ø¸Ø§Ù… Ù¾Ø²Ø´Ú©ÛŒ" />
        <span className="redirect-orbit" aria-hidden="true" />
        <h2>Ø¯Ø± Ø­Ø§Ù„ Ø§Ù†ØªÙ‚Ø§Ù„</h2>
        <p>Ø¨Ù‡ ØµÙØ­Ù‡ Ø§ØµÙ„ÛŒ Ø³Ø§Ø²Ù…Ø§Ù† Ù†Ø¸Ø§Ù… Ù¾Ø²Ø´Ú©ÛŒ Ú©Ù„ Ú©Ø´ÙˆØ± Ø§Ø±Ø¬Ø§Ø¹ Ø¯Ø§Ø¯Ù‡ Ø´Ø¯ÛŒØ¯ ...</p>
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
        <div className="eyebrow"><span className="eyebrow-line" /> Ø¨Ù‡ ÙˆØ¨â€ŒØ³Ø§ÛŒØª Ø±Ø³Ù…ÛŒ <span className="eyebrow-line" /></div>
        <h1><span className="title-navy">Ø³Ø§Ø²Ù…Ø§Ù† Ù†Ø¸Ø§Ù… Ù¾Ø²Ø´Ú©ÛŒ</span> <span className="title-indigo">Ø§Ø³ØªØ§Ù† Ø§ÛŒÙ„Ø§Ù…</span></h1>
        <div className="hero-slogan"><strong>Ø³Ù„Ø§Ù…Øª Ù…Ø±Ø¯Ù…ØŒ Ø±Ø³Ø§Ù„Øª Ù…Ø§Ø³Øª ...</strong><span /></div>
        <p>Ø§Ø±Ø§Ø¦Ù‡ Ø®Ø¯Ù…Ø§Øª Ø­Ø±ÙÙ‡â€ŒØ§ÛŒØŒ Ù†Ø¸Ø§Ø±Øª Ø¨Ø± Ø§Ù…ÙˆØ± Ù¾Ø²Ø´Ú©ÛŒ Ùˆ Ø­Ù…Ø§ÛŒØª Ø§Ø² Ø¬Ø§Ù…Ø¹Ù‡ Ø³Ù„Ø§Ù…Øª Ø§Ø³ØªØ§Ù† Ø§ÛŒÙ„Ø§Ù…</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#services"><Grid2X2 size={19} /> Ù…Ø´Ø§Ù‡Ø¯Ù‡ Ø®Ø¯Ù…Ø§Øª</a>
          <a className="button button-secondary" href="#news"><Bell size={18} /> Ø§Ø·Ù„Ø§Ø¹ Ø§Ø² Ø¢Ø®Ø±ÛŒÙ† Ø§Ø®Ø¨Ø§Ø±</a>
        </div>
      </motion.div>
      <motion.div className="hero-visual" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .75, delay: .12 }}>
        <picture className="castle-picture">
          <source srcSet={asset(asset(asset('/images/hero-castle.svg')))} type="image/svg+xml" />
          <img src={asset(asset(asset('/images/hero-castle.svg')))} width="760" height="540" alt="Ù‚Ù„Ø¹Ù‡ ÙÙ„Ú©â€ŒØ§Ù„Ø§ÙÙ„Ø§Ú© Ùˆ Ú©ÙˆÙ‡â€ŒÙ‡Ø§ÛŒ Ø§ÛŒÙ„Ø§Ù…" fetchpriority="high" />
        </picture>
        <div className="castle-calligraphy"><b>Ø§Ø³ØªØ§Ù† Ø§ÛŒÙ„Ø§Ù…</b><strong>Ø³Ø±Ø²Ù…ÛŒÙ† Ù…Ù‡Ø± Ùˆ Ù…Ø­Ø¨Øª</strong><svg viewBox="0 0 230 24" aria-hidden="true"><path d="M8 14c50 12 118 12 212-7" /></svg></div>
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
    { icon: Scale, title: 'Ù‚ÙˆØ§Ù†ÛŒÙ† Ùˆ Ù…Ù‚Ø±Ø±Ø§Øª', text: 'Ù…Ù‚Ø±Ø±Ø§Øª Ùˆ Ø¶ÙˆØ§Ø¨Ø· Ù…Ø±ØªØ¨Ø·', link: 'Ù…Ø´Ø§Ù‡Ø¯Ù‡ Ù‚ÙˆØ§Ù†ÛŒÙ†', href: '#services' },
    { icon: Megaphone, title: 'Ø§Ø®Ø¨Ø§Ø± Ùˆ Ø§Ø·Ù„Ø§Ø¹ÛŒÙ‡â€ŒÙ‡Ø§', text: 'Ø¨Ø±ÙˆØ²ØªØ±ÛŒÙ† Ø§Ø®Ø¨Ø§Ø± Ø³Ø§Ø²Ù…Ø§Ù†', link: 'Ù…Ø´Ø§Ù‡Ø¯Ù‡ Ø§Ø®Ø¨Ø§Ø±', href: '#news' },
    { icon: Users, title: 'Ø§Ø¹Ø¶Ø§ÛŒ Ø³Ø§Ø²Ù…Ø§Ù†', text: 'Ù…Ø´Ø§Ù‡Ø¯Ù‡ Ø§Ø·Ù„Ø§Ø¹Ø§Øª Ø§Ø¹Ø¶Ø§', link: 'Ù…Ø´Ø§Ù‡Ø¯Ù‡ Ù„ÛŒØ³Øª', href: '#doctors' },
    { icon: ClipboardCheck, title: 'Ø®Ø¯Ù…Ø§Øª Ø§Ù„Ú©ØªØ±ÙˆÙ†ÛŒÚ©', text: 'Ø¯Ø³ØªØ±Ø³ÛŒ Ø¢Ø³Ø§Ù† Ø¨Ù‡ Ø®Ø¯Ù…Ø§Øª', link: 'ÙˆØ±ÙˆØ¯ Ø¨Ù‡ Ø³Ø§Ù…Ø§Ù†Ù‡', href: 'https://desktop.irimc.org/', external: true },
    { icon: Headphones, title: 'Ù¾Ø´ØªÛŒØ¨Ø§Ù†ÛŒ Ùˆ Ù¾Ø§Ø³Ø®Ú¯ÙˆÛŒÛŒ', text: 'Ø¯Ø± Ø³Ø±ÛŒØ¹â€ŒØªØ±ÛŒÙ† Ø²Ù…Ø§Ù† Ù…Ù…Ú©Ù†', link: 'Ù¾Ø´ØªÛŒØ¨Ø§Ù†ÛŒ Ø¢Ù†Ù„Ø§ÛŒÙ†', href: '#contact' },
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
      <span className="president-kicker">Ù¾ÛŒØ§Ù… Ù…Ù‡Ù…</span>
      <h2 id="president-message-title">Ù¾ÛŒØ§Ù… Ø±ÛŒØ§Ø³Øª Ø³Ø§Ø²Ù…Ø§Ù† Ù†Ø¸Ø§Ù… Ù¾Ø²Ø´Ú©ÛŒ Ø§Ø³ØªØ§Ù† Ø§ÛŒÙ„Ø§Ù…</h2>
      <p>Ù…ØªÙ† Ù¾ÛŒØ§Ù… Ù…Ù‡Ù… Ø±ÛŒØ§Ø³Øª Ø³Ø§Ø²Ù…Ø§Ù† Ø¯Ø± Ø§ÛŒÙ† Ø¨Ø®Ø´ Ù…Ù†ØªØ´Ø± Ø®ÙˆØ§Ù‡Ø¯ Ø´Ø¯.</p>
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
        <div><span className="section-tag">Ø¨Ø§ Ø³Ø§Ø²Ù…Ø§Ù† Ø¨ÛŒØ´ØªØ± Ø¢Ø´Ù†Ø§ Ø´ÙˆÛŒØ¯</span><h2 id="showcase-title">Ø§Ø² Ø³Ø§Ø®ØªØ§Ø± ØªØ§ Ø®Ø¯Ù…Ø§Øª Ø³Ø§Ø²Ù…Ø§Ù†</h2></div>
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
          <button type="button" className="showcase-arrow" onClick={() => changeSlide(-1)} aria-label="Ø¨Ù†Ø± Ù‚Ø¨Ù„ÛŒ"><ChevronLeft size={19} /></button>
          <div className="showcase-dots" role="group" aria-label="Ø§Ù†ØªØ®Ø§Ø¨ Ø¨Ù†Ø±">{showcaseSlides.map((item, index) => <button key={item.href} type="button" className={index === activeSlide ? 'active' : ''} onClick={() => setActiveSlide(index)} aria-label={`Ø±ÙØªÙ† Ø¨Ù‡ Ø¨Ù†Ø± ${index + 1}`} aria-current={index === activeSlide ? 'true' : undefined} />)}</div>
          <button type="button" className="showcase-arrow" onClick={() => changeSlide(1)} aria-label="Ø¨Ù†Ø± Ø¨Ø¹Ø¯ÛŒ"><ChevronRight size={19} /></button>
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
      <SectionHeading tag="Ø®Ø¯Ù…Ø§Øª Ø³Ø§Ø²Ù…Ø§Ù†" title={<>Ø®Ø¯Ù…Ø§ØªÛŒ Ø¨Ø±Ø§ÛŒ <span className="text-accent">Ù‡Ø± Ù‚Ø¯Ù…</span> Ø­Ø±ÙÙ‡â€ŒØ§ÛŒ</>} description="Ø±Ø§Ù‡Ú©Ø§Ø±Ù‡Ø§ÛŒ Ø³Ø§Ø²Ù…Ø§Ù† Ø¨Ø±Ø§ÛŒ Ù‡Ù…Ø±Ø§Ù‡ÛŒ Ø¨Ø§ Ø§Ø¹Ø¶Ø§ Ùˆ Ø§Ø±ØªÙ‚Ø§ÛŒ Ø³Ù„Ø§Ù…Øª Ø¬Ø§Ù…Ø¹Ù‡." link="Ø±Ø§Ù‡Ù†Ù…Ø§ÛŒ Ú©Ø§Ù…Ù„ Ø®Ø¯Ù…Ø§Øª" href="https://www.irimc.org/" />
      <div className="services-grid">{services.map(({ icon: Icon, title, text, color }, index) => <motion.a href={index === 4 ? '#contact' : 'https://www.irimc.org/'} target={index === 4 ? undefined : '_blank'} rel={index === 4 ? undefined : 'noreferrer'} className="service-card" key={title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .18 }} transition={{ delay: index * .06, duration: .4 }}>
        <span className={`service-icon ${color}`}><Icon size={22} strokeWidth={1.8} /></span><span className="service-arrow"><ArrowUpLeft size={17} /></span><h3>{title}</h3><p>{text}</p><span className="service-more">Ø§Ø·Ù„Ø§Ø¹Ø§Øª Ø¨ÛŒØ´ØªØ± <ArrowLeft size={14} /></span>
      </motion.a>)}</div>
    </div>
  </section>;
}

function Directory() {
  const [query, setQuery] = useState('');
  const [specialty, setSpecialty] = useState('Ù‡Ù…Ù‡ ØªØ®ØµØµâ€ŒÙ‡Ø§');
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
      if (specialty !== 'Ù‡Ù…Ù‡ ØªØ®ØµØµâ€ŒÙ‡Ø§') params.set('specialty', specialty);
      const response = await fetch(`/api/doctors?${params}`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Ø¯Ø±ÛŒØ§ÙØª Ø§Ø·Ù„Ø§Ø¹Ø§Øª Ù¾Ø²Ø´Ú©Ø§Ù† Ù…Ù…Ú©Ù† Ù†Ø´Ø¯.');
      setResults(data.doctors);
    } catch (err) {
      setError(err.message || 'Ø§Ø±ØªØ¨Ø§Ø· Ø¨Ø§ Ø³Ø§Ù…Ø§Ù†Ù‡ Ø¨Ø±Ù‚Ø±Ø§Ø± Ù†Ø´Ø¯.');
    } finally { setLoading(false); }
  }

  return <section className="section directory-section" id="doctors">
    <div className="container directory-grid">
      <div className="directory-intro">
        <span className="section-tag">Ø³Ø§Ù…Ø§Ù†Ù‡ Ø¬Ø³Øªâ€ŒÙˆØ¬Ùˆ</span><h2>Ù¾Ø²Ø´Ú© Ù…ÙˆØ±Ø¯Ù†Ø¸Ø±ØªØ§Ù†<br />Ø±Ø§ <span className="text-accent">Ù¾ÛŒØ¯Ø§ Ú©Ù†ÛŒØ¯</span></h2>
        <p>Ø§Ø·Ù„Ø§Ø¹Ø§Øª Ù¾Ø²Ø´Ú©Ø§Ù† Ø¹Ø¶Ùˆ Ø±Ø§ Ø¨Ø± Ø§Ø³Ø§Ø³ Ù†Ø§Ù… ÛŒØ§ ØªØ®ØµØµ Ø¬Ø³Øªâ€ŒÙˆØ¬Ùˆ Ú©Ù†ÛŒØ¯. Ø¨Ø±Ø§ÛŒ Ø§Ø·Ù…ÛŒÙ†Ø§Ù† Ø§Ø² Ø¢Ø®Ø±ÛŒÙ† ÙˆØ¶Ø¹ÛŒØª Ù¾Ø±ÙˆØ§Ù†Ù‡ØŒ Ù†ØªÛŒØ¬Ù‡ Ø±Ø§ Ø¨Ø§ Ø³Ø§Ù…Ø§Ù†Ù‡ Ø±Ø³Ù…ÛŒ Ø³Ø§Ø²Ù…Ø§Ù† ØªØ·Ø¨ÛŒÙ‚ Ø¯Ù‡ÛŒØ¯.</p>
        <div className="verified-note"><ShieldCheck size={19} /><span><b>Ø§Ø·Ù„Ø§Ø¹Ø§Øª Ù‚Ø§Ø¨Ù„ Ø§Ø³ØªØ¹Ù„Ø§Ù…</b><small>Ù¾ÛŒÙˆÙ†Ø¯ Ø¨Ù‡ Ø³Ø§Ù…Ø§Ù†Ù‡ Ø±Ø³Ù…ÛŒ Ø¬Ø³Øªâ€ŒÙˆØ¬ÙˆÛŒ Ù¾Ø²Ø´Ú©</small></span></div>
        <a className="text-link external-link" href="https://searchdoctor.irimc.org/" target="_blank" rel="noreferrer">Ø¬Ø³Øªâ€ŒÙˆØ¬ÙˆÛŒ Ø±Ø³Ù…ÛŒ Ø¯Ø± Ø³Ø§Ù…Ø§Ù†Ù‡ Ú©Ø´ÙˆØ±ÛŒ <ArrowUpLeft size={16} /></a>
        <a className="button doctor-register-link" href="#/doctor-register"><UserRound size={16} /> Ø«Ø¨Øªâ€ŒÙ†Ø§Ù… Ù¾Ø²Ø´Ú© Ø¯Ø± Ø³Ø§Ù…Ø§Ù†Ù‡ Ø§ÛŒÙ„Ø§Ù…</a>
      </div>
      <div className="directory-panel">
        <div className="panel-top"><span className="panel-icon"><Hospital size={21} /></span><span><b>Ø¬Ø³Øªâ€ŒÙˆØ¬ÙˆÛŒ Ø§Ø¹Ø¶Ø§</b><small>Ù†Ø§Ù…ØŒ Ø´Ù…Ø§Ø±Ù‡ Ù†Ø¸Ø§Ù… ÛŒØ§ ØªØ®ØµØµ Ø±Ø§ ÙˆØ§Ø±Ø¯ Ú©Ù†ÛŒØ¯</small></span><span className="panel-live"><i /> Ø³Ø§Ù…Ø§Ù†Ù‡ Ø§Ø¹Ø¶Ø§</span></div>
        <form className="doctor-search" onSubmit={search}>
          <label className="search-field"><Search size={19} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Ù…Ø«Ù„Ø§Ù‹ Ù†Ø§Ù… Ù¾Ø²Ø´Ú© ÛŒØ§ Ø´Ù…Ø§Ø±Ù‡ Ù†Ø¸Ø§Ù… Ù¾Ø²Ø´Ú©ÛŒ" aria-label="Ù†Ø§Ù… ÛŒØ§ Ø´Ù…Ø§Ø±Ù‡ Ù†Ø¸Ø§Ù… Ù¾Ø²Ø´Ú©ÛŒ" /></label>
          <label className="select-field"><span className="sr-only">ØªØ®ØµØµ</span><select value={specialty} onChange={(e) => setSpecialty(e.target.value)}>{specialties.map((item) => <option key={item}>{item}</option>)}</select><ChevronDown size={16} /></label>
          <button className="button button-primary search-submit" disabled={loading}>{loading ? 'Ø¯Ø± Ø­Ø§Ù„ Ø¬Ø³Øªâ€ŒÙˆØ¬Ùˆâ€¦' : 'Ø¬Ø³Øªâ€ŒÙˆØ¬Ùˆ'} <Search size={16} /></button>
        </form>
        {error && <div className="search-message error-message">{error} <a href="https://searchdoctor.irimc.org/" target="_blank" rel="noreferrer">Ø±ÙØªÙ† Ø¨Ù‡ Ø³Ø§Ù…Ø§Ù†Ù‡ Ø±Ø³Ù…ÛŒ</a></div>}
        {!error && results && results.length > 0 && <div className="doctor-results">{results.map((doctor) => <div className="doctor-result" key={doctor._id}>{doctor.photoUrl ? <img className="doctor-avatar" src={doctor.photoUrl} alt={`ØªØµÙˆÛŒØ± ${doctor.name}`} /> : <span className="doctor-avatar"><Stethoscope size={20} /></span>}<span><b>{doctor.name}</b><small>{doctor.title || doctor.specialty} Â· Ø´Ù…Ø§Ø±Ù‡ Ù†Ø¸Ø§Ù… {doctor.membershipNumber}</small></span><span className="doctor-status"><Check size={14} /> Ø¹Ø¶Ùˆ</span></div>)}</div>}
        {!error && searched && results?.length === 0 && <div className="search-message">Ù…ÙˆØ±Ø¯ÛŒ Ø¯Ø± ÙÙ‡Ø±Ø³Øª Ù…Ø­Ù„ÛŒ Ù¾ÛŒØ¯Ø§ Ù†Ø´Ø¯. Ø¨Ø±Ø§ÛŒ Ø§Ø·Ù„Ø§Ø¹Ø§Øª Ú©Ø§Ù…Ù„ Ùˆ Ø¨Ù‡â€ŒØ±ÙˆØ²ØŒ Ø³Ø§Ù…Ø§Ù†Ù‡ Ú©Ø´ÙˆØ±ÛŒ Ø±Ø§ Ø¨Ø±Ø±Ø³ÛŒ Ú©Ù†ÛŒØ¯. <a href="https://searchdoctor.irimc.org/" target="_blank" rel="noreferrer">Ø¬Ø³Øªâ€ŒÙˆØ¬ÙˆÛŒ Ú©Ø´ÙˆØ±ÛŒ <ArrowUpLeft size={14} /></a></div>}
        {!searched && <div className="directory-foot"><span><ShieldCheck size={15} /> Ø­Ø±ÛŒÙ… Ø®ØµÙˆØµÛŒ Ø´Ù…Ø§ Ù…Ø­ÙÙˆØ¸ Ø§Ø³Øª</span><span>Ø¬Ø³Øªâ€ŒÙˆØ¬Ùˆ Ø¯Ø± ÙÙ‡Ø±Ø³Øª Ø§Ø¹Ø¶Ø§ÛŒ Ø«Ø¨Øªâ€ŒØ´Ø¯Ù‡ Ø§Ø³ØªØ§Ù†</span></div>}
      </div>
    </div>
  </section>;
}

function TrustBand() {
  const stats = [{ icon: Users, value: 'Ø­Ù…Ø§ÛŒØª', label: 'Ø§Ø² Ø¬Ø§Ù…Ø¹Ù‡ Ù¾Ø²Ø´Ú©ÛŒ' }, { icon: Hospital, value: 'ØªØ®ØµØµÛŒ', label: 'Ø®Ø¯Ù…Ø§Øª Ø­Ø±ÙÙ‡â€ŒØ§ÛŒ' }, { icon: CalendarDays, value: 'Ù¾ÛŒÙˆØ³ØªÙ‡', label: 'Ø¢Ù…ÙˆØ²Ø´ Ùˆ Ø¨Ø§Ø²Ø¢Ù…ÙˆØ²ÛŒ' }, { icon: ShieldCheck, value: 'Ù¾Ø§Ø³Ø®â€ŒÚ¯Ùˆ', label: 'Ø¨Ù‡ Ù…Ø±Ø¯Ù… Ùˆ Ø§Ø¹Ø¶Ø§' }];
  return <section className="trust-band"><div className="container trust-inner"><div className="trust-title"><span>ÛŒÚ© Ø³Ø§Ø²Ù…Ø§Ù†ØŒ<br />Ù‡Ù…Ø±Ø§Ù‡ Ø´Ù…Ø§</span><small>Ù…Ø³Ø¦ÙˆÙ„Ø§Ù†Ù‡ Ø¯Ø± Ù…Ø³ÛŒØ± Ø§Ø¹ØªÙ…Ø§Ø¯</small></div>{stats.map(({ icon: Icon, value, label }) => <div className="trust-stat" key={label}><span className="stat-icon"><Icon size={20} /></span><b>{value}</b><small>{label}</small></div>)}</div></section>;
}

function News() {
  return <section className="section news-section" id="news">
    <div className="container"><SectionHeading tag="Ø§Ø² ØªØ§Ø²Ù‡â€ŒÙ‡Ø§ÛŒ Ø³Ø§Ø²Ù…Ø§Ù†" title={<>Ø§Ø®Ø¨Ø§Ø± Ù…Ù‡Ù… <span className="text-accent">Ø³Ø§Ø²Ù…Ø§Ù†</span></>} description="Ø§Ø·Ù„Ø§Ø¹ÛŒÙ‡â€ŒÙ‡Ø§ Ùˆ Ø®Ø¨Ø±Ù‡Ø§ÛŒ Ø±Ø³Ù…ÛŒ Ø¬Ø§Ù…Ø¹Ù‡ Ù¾Ø²Ø´Ú©ÛŒ Ø§Ø³ØªØ§Ù† Ø§ÛŒÙ„Ø§Ù…." link="Ø¢Ø±Ø´ÛŒÙˆ Ø§Ø®Ø¨Ø§Ø±" href="https://www.irimc.org/" />
      <div className="news-grid">{news.map((item, index) => <motion.a className={`news-card ${index === 0 ? 'news-featured' : ''}`} key={`${item.category}-${index}`} href="https://www.irimc.org/" target="_blank" rel="noreferrer" initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .07 }}>
        <div className="news-image"><img src={item.image} alt="Ø¬Ø§ÛŒ Ø¹Ú©Ø³ Ø®Ø¨Ø± Ø³Ø§Ø²Ù…Ø§Ù†" loading="lazy" /><span className="news-category">{item.category}</span><span className="news-image-arrow"><ArrowUpLeft size={18} /></span></div>
        <div className="news-copy"><span className="news-date"><CalendarDays size={14} />{item.date}</span><h3>{item.title}</h3><span className="news-read">Ø§Ø¯Ø§Ù…Ù‡ Ù…Ø·Ù„Ø¨ <ArrowLeft size={14} /></span></div>
      </motion.a>)}</div>
    </div>
  </section>;
}

function Events() {
  return <section className="section events-section" id="events"><div className="container events-layout">
    <div className="events-intro"><span className="section-tag">ÛŒØ§Ø¯Ú¯ÛŒØ±ÛŒ Ùˆ Ù‡Ù…Ø±Ø§Ù‡ÛŒ</span><h2>Ø¨Ø§ Ù‡Ù…ØŒ<br /><span className="text-accent">Ø¨Ù‡â€ŒØ±ÙˆØ² Ø¨Ù…Ø§Ù†ÛŒÙ…</span></h2><p>Ø¨Ø±Ù†Ø§Ù…Ù‡â€ŒÙ‡Ø§ÛŒ Ø¹Ù„Ù…ÛŒ Ùˆ Ø­Ø±ÙÙ‡â€ŒØ§ÛŒ Ø¨Ø±Ø§ÛŒ Ø±Ø´Ø¯ Ùˆ ØªÙˆØ§Ù†Ù…Ù†Ø¯Ø³Ø§Ø²ÛŒ Ø¬Ø§Ù…Ø¹Ù‡ Ù¾Ø²Ø´Ú©ÛŒ Ø§Ø³ØªØ§Ù†.</p><a className="button button-dark" href="https://learn.irimc.org/" target="_blank" rel="noreferrer">ÙˆØ±ÙˆØ¯ Ø¨Ù‡ Ø³Ø§Ù…Ø§Ù†Ù‡ Ø¢Ù…ÙˆØ²Ø´ <ArrowUpLeft size={16} /></a><div className="events-ornament"><BookOpen size={42} strokeWidth={1.2} /><span>Ø¯Ø§Ù†Ø´ØŒ Ø³Ø±Ù…Ø§ÛŒÙ‡ Ø³Ù„Ø§Ù…Øª</span></div></div>
    <div className="events-list">{events.map((event) => <article className="event-card" key={event.title}><div className="event-date"><b>{event.day}</b><span>{event.month}</span></div><div className="event-info"><span className="event-kind">{event.kind}</span><h3>{event.title}</h3><small><Clock3 size={14} />{event.time}</small></div><a className="event-action" href="https://learn.irimc.org/" target="_blank" rel="noreferrer" aria-label={`Ø±ÙØªÙ† Ø¨Ù‡ Ø³Ø§Ù…Ø§Ù†Ù‡ Ø¢Ù…ÙˆØ²Ø´ Ø¨Ø±Ø§ÛŒ ${event.title}`}><ArrowUpLeft size={18} /></a></article>)}</div>
  </div></section>;
}

function About() {
  return <section className="about-section" id="about"><div className="container about-grid">
    <div className="stats-card" aria-label="Ø¢Ù…Ø§Ø± Ø³Ø§Ø²Ù…Ø§Ù†">
      <div className="stat-item"><HeartHandshake size={29} /><strong>+Û¹Û°Ùª</strong><span>Ø±Ø¶Ø§ÛŒØª Ù…Ø±Ø¯Ù…ÛŒ</span></div>
      <div className="stat-item"><Building2 size={29} /><strong>+Û±Û²</strong><span>Ø´Ø¹Ø¨Ù‡ Ùˆ Ù†Ù…Ø§ÛŒÙ†Ø¯Ú¯ÛŒ</span></div>
      <div className="stat-item"><Users size={29} /><strong>+ÛµÛ°Û°Û°</strong><span>Ø¹Ø¶Ùˆ ÙØ¹Ø§Ù„</span></div>
    </div>
    <div className="about-copy"><h2><span />Ø¯Ø±Ø¨Ø§Ø±Ù‡ Ø³Ø§Ø²Ù…Ø§Ù† Ù†Ø¸Ø§Ù… Ù¾Ø²Ø´Ú©ÛŒ Ø§ÛŒÙ„Ø§Ù…</h2><p>Ø³Ø§Ø²Ù…Ø§Ù† Ù†Ø¸Ø§Ù… Ù¾Ø²Ø´Ú©ÛŒ Ø§Ø³ØªØ§Ù† Ø§ÛŒÙ„Ø§Ù… Ø¨Ù‡ Ø¹Ù†ÙˆØ§Ù† Ù†Ù‡Ø§Ø¯ ØµÙ†ÙÛŒ Ùˆ Ù†Ø¸Ø§Ø±ØªÛŒØŒ Ø¨Ø§ Ù‡Ø¯Ù Ø§Ø±ØªÙ‚Ø§Ø¡ Ø³Ø·Ø­ Ø³Ù„Ø§Ù…Øª Ø¬Ø§Ù…Ø¹Ù‡ Ùˆ Ø­Ù…Ø§ÛŒØª Ø§Ø² Ø¬Ø§Ù…Ø¹Ù‡ Ù¾Ø²Ø´Ú©ÛŒØŒ Ø¯Ø± Ø±Ø§Ø³ØªØ§ÛŒ ØªÙˆØ³Ø¹Ù‡ Ø®Ø¯Ù…Ø§Øª Ø¨Ù‡Ø¯Ø§Ø´ØªÛŒ Ùˆ Ø¯Ø±Ù…Ø§Ù†ÛŒ Ø¯Ø± Ø§Ø³ØªØ§Ù† ÙØ¹Ø§Ù„ÛŒØª Ù…ÛŒâ€ŒÙ†Ù…Ø§ÛŒØ¯.</p><a className="button about-button" href="https://www.irimc.org/" target="_blank" rel="noreferrer">Ø¨ÛŒØ´ØªØ± Ø¨Ø¯Ø§Ù†ÛŒØ¯ <ChevronLeft size={16} /></a></div>
    <div className="about-image">
      <img src={asset(asset(asset('/images/building.webp')))} width="600" height="215" alt="Ø³Ø§Ø®ØªÙ…Ø§Ù† Ø³Ø§Ø²Ù…Ø§Ù† Ù†Ø¸Ø§Ù… Ù¾Ø²Ø´Ú©ÛŒ Ø§ÛŒÙ„Ø§Ù…" loading="lazy" />
      <button className="slider-prev" type="button" aria-label="ØªØµÙˆÛŒØ± Ù‚Ø¨Ù„ÛŒ"><ChevronRight size={21} /></button>
      <button className="slider-play" type="button" aria-label="Ù¾Ø®Ø´ ØªØµØ§ÙˆÛŒØ±"><Play size={21} fill="currentColor" /></button>
    </div>
  </div></section>;
}

function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', category: 'Ø±Ø§Ù‡Ù†Ù…Ø§ÛŒÛŒ Ø®Ø¯Ù…Ø§Øª', message: '' });
  const [status, setStatus] = useState({ loading: false, text: '', error: false });
  async function submit(event) {
    event.preventDefault(); setStatus({ loading: true, text: '', error: false });
    try {
      const response = await fetch('/api/requests', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Ø§Ø±Ø³Ø§Ù„ Ø¯Ø±Ø®ÙˆØ§Ø³Øª Ø§Ù†Ø¬Ø§Ù… Ù†Ø´Ø¯.');
      setStatus({ loading: false, text: `Ø¯Ø±Ø®ÙˆØ§Ø³Øª Ø´Ù…Ø§ Ø«Ø¨Øª Ø´Ø¯. Ú©Ø¯ Ù¾ÛŒÚ¯ÛŒØ±ÛŒ: ${data.ticketId}`, error: false });
      setForm({ name: '', phone: '', category: 'Ø±Ø§Ù‡Ù†Ù…Ø§ÛŒÛŒ Ø®Ø¯Ù…Ø§Øª', message: '' });
    } catch (error) { setStatus({ loading: false, text: error.message || 'Ø§Ø±ØªØ¨Ø§Ø· Ø¨Ø§ Ø³Ø§Ù…Ø§Ù†Ù‡ Ø¨Ø±Ù‚Ø±Ø§Ø± Ù†Ø´Ø¯. Ù„Ø·ÙØ§Ù‹ Ø¨Ø¹Ø¯Ø§Ù‹ Ø¯ÙˆØ¨Ø§Ø±Ù‡ ØªÙ„Ø§Ø´ Ú©Ù†ÛŒØ¯.', error: true }); }
  }
  return <section className="section contact-section" id="contact"><div className="container contact-grid">
    <div className="contact-copy"><span className="section-tag">Ø¯Ø± Ø§Ø±ØªØ¨Ø§Ø· Ø¨Ø§Ø´ÛŒÙ…</span><h2>Ù¾Ø±Ø³Ø´ÛŒ Ø¯Ø§Ø±ÛŒØ¯ØŸ<br /><span className="text-accent">Ú©Ù†Ø§Ø±ØªØ§Ù† Ù‡Ø³ØªÛŒÙ…</span></h2><p>Ø¨Ø±Ø§ÛŒ Ø±Ø§Ù‡Ù†Ù…Ø§ÛŒÛŒ Ø¯Ø±Ø¨Ø§Ø±Ù‡ Ø®Ø¯Ù…Ø§Øª Ø³Ø§Ø²Ù…Ø§Ù†ØŒ Ù¾ÛŒØ§Ù… Ø¨Ú¯Ø°Ø§Ø±ÛŒØ¯. Ù‡Ù…Ú©Ø§Ø±Ø§Ù† Ù…Ø§ Ø¯Ø± Ø§ÙˆÙ„ÛŒÙ† ÙØ±ØµØª Ø¨Ø§ Ø´Ù…Ø§ ØªÙ…Ø§Ø³ Ù…ÛŒâ€ŒÚ¯ÛŒØ±Ù†Ø¯.</p><div className="contact-details"><span><span className="contact-detail-icon"><Hospital size={17} /></span><span><b>Ù†Ø´Ø§Ù†ÛŒ</b><small>Ø§ÛŒÙ„Ø§Ù…ØŒ Ø§Ø·Ù„Ø§Ø¹Ø§Øª Ù†Ø´Ø§Ù†ÛŒ Ø¯Ø± Ø­Ø§Ù„ ØªÚ©Ù…ÛŒÙ„</small></span></span><span><span className="contact-detail-icon"><Clock3 size={17} /></span><span><b>Ø³Ø§Ø¹Ø§Øª Ù¾Ø§Ø³Ø®â€ŒÚ¯ÙˆÛŒÛŒ</b><small>Ø´Ù†Ø¨Ù‡ ØªØ§ Ú†Ù‡Ø§Ø±Ø´Ù†Ø¨Ù‡ØŒ Û¸ ØªØ§ Û±Û´</small></span></span></div></div>
    <form className="contact-form" onSubmit={submit}><div className="form-heading"><span className="form-heading-icon"><MessageCircle size={20} /></span><span><b>Ø§Ø±Ø³Ø§Ù„ Ø¯Ø±Ø®ÙˆØ§Ø³Øª</b><small>ÙØ±Ù… Ú©ÙˆØªØ§Ù‡ Ø²ÛŒØ± Ø±Ø§ ØªÚ©Ù…ÛŒÙ„ Ú©Ù†ÛŒØ¯</small></span></div>
      <div className="form-row"><label>Ù†Ø§Ù… Ùˆ Ù†Ø§Ù… Ø®Ø§Ù†ÙˆØ§Ø¯Ú¯ÛŒ<input required minLength="2" maxLength="100" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Ù†Ø§Ù… Ø´Ù…Ø§" /></label>      <label>Ø´Ù…Ø§Ø±Ù‡ Ù‡Ù…Ø±Ø§Ù‡<input required pattern="09[0-9]{9}" inputMode="numeric" value={form.phone} onChange={(e) => setForm({ ...form, phone: normalizeDigits(e.target.value) })} placeholder="Û°Û¹Û±Û²Û³Û´ÛµÛ¶Û·Û¸Û¹" /></label></div>
      <label>Ù…ÙˆØ¶ÙˆØ¹ Ø¯Ø±Ø®ÙˆØ§Ø³Øª<select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}><option>Ø±Ø§Ù‡Ù†Ù…Ø§ÛŒÛŒ Ø®Ø¯Ù…Ø§Øª</option><option>Ø¢Ù…ÙˆØ²Ø´ Ùˆ Ø¨Ø§Ø²Ø¢Ù…ÙˆØ²ÛŒ</option><option>Ø§Ù…ÙˆØ± Ø§Ø¹Ø¶Ø§</option><option>Ù¾ÛŒØ´Ù†Ù‡Ø§Ø¯ Ùˆ Ø§Ù†ØªÙ‚Ø§Ø¯</option><option>Ù¾ÛŒÚ¯ÛŒØ±ÛŒ Ø´Ú©Ø§ÛŒØª</option></select></label>
      <label>Ù…ØªÙ† Ù¾ÛŒØ§Ù…<textarea required minLength="10" maxLength="1500" rows="3" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Ú†Ø·ÙˆØ± Ù…ÛŒâ€ŒØªÙˆØ§Ù†ÛŒÙ… Ú©Ù…Ú©ØªØ§Ù† Ú©Ù†ÛŒÙ…ØŸ" /></label>
      <p className="privacy-note"><ShieldCheck size={15} /> Ø§Ø² Ø¯Ø±Ø¬ Ø§Ø·Ù„Ø§Ø¹Ø§Øª Ù¾Ø²Ø´Ú©ÛŒ ÛŒØ§ Ø§Ø·Ù„Ø§Ø¹Ø§Øª Ø­Ø³Ø§Ø³ Ø¯Ø± Ø§ÛŒÙ† ÙØ±Ù… Ø®ÙˆØ¯Ø¯Ø§Ø±ÛŒ Ú©Ù†ÛŒØ¯.</p>
      {status.text && <div className={status.error ? 'form-status form-error' : 'form-status'}>{status.text}</div>}
      <button className="button button-primary form-submit" disabled={status.loading}>{status.loading ? 'Ø¯Ø± Ø­Ø§Ù„ Ø§Ø±Ø³Ø§Ù„â€¦' : 'Ø§Ø±Ø³Ø§Ù„ Ø¯Ø±Ø®ÙˆØ§Ø³Øª'} <ArrowLeft size={16} /></button>
    </form>
  </div></section>;
}

function Footer() {
  return <footer className="footer">
    <div className="container footer-main">
      <div className="footer-brand"><Logo /><p>Ù‡Ù…Ø±Ø§Ù‡ Ø¬Ø§Ù…Ø¹Ù‡ Ù¾Ø²Ø´Ú©ÛŒ Ø§ÛŒÙ„Ø§Ù…<br />Ø¯Ø± Ù…Ø³ÛŒØ± Ø³Ù„Ø§Ù…ØªØŒ Ø§Ø®Ù„Ø§Ù‚ Ùˆ Ø§Ø¹ØªÙ…Ø§Ø¯.</p></div>
      <div className="footer-links"><b>Ø¯Ø³ØªØ±Ø³ÛŒ Ø³Ø±ÛŒØ¹</b><a href="#services">Ø®Ø¯Ù…Ø§Øª Ø§Ø¹Ø¶Ø§</a><a href="#doctors">Ø¬Ø³Øªâ€ŒÙˆØ¬ÙˆÛŒ Ù¾Ø²Ø´Ú©</a><a href="#/doctor-register">Ø«Ø¨Øªâ€ŒÙ†Ø§Ù… Ù¾Ø²Ø´Ú©Ø§Ù†</a><a href="#/board">Ù‡ÛŒØ¦Øªâ€ŒÙ…Ø¯ÛŒØ±Ù‡</a></div>
      <div className="footer-links"><b>Ø³Ø§Ø®ØªØ§Ø± Ø³Ø§Ø²Ù…Ø§Ù†</b><a href="#/deputies">Ù…Ø¹Ø§ÙˆÙ†Øªâ€ŒÙ‡Ø§ Ùˆ Ø´Ø±Ø­ ÙˆØ¸Ø§ÛŒÙ</a><a href="#/tariffs">ØªØ¹Ø±ÙÙ‡â€ŒÙ‡Ø§ÛŒ Ø®Ø¯Ù…Ø§Øª</a><a href="https://desktop.irimc.org/" target="_blank" rel="noreferrer">Ù¾Ø±ØªØ§Ù„ Ø§Ø¹Ø¶Ø§ÛŒ Ù†Ø¸Ø§Ù… Ù¾Ø²Ø´Ú©ÛŒ</a><a href="https://searchdoctor.irimc.org/" target="_blank" rel="noreferrer">Ø¬Ø³Øªâ€ŒÙˆØ¬ÙˆÛŒ Ú©Ø´ÙˆØ±ÛŒ Ù¾Ø²Ø´Ú©</a></div>
      <div className="footer-contact"><b>Ø±Ø§Ù‡â€ŒÙ‡Ø§ÛŒ Ø§Ø±ØªØ¨Ø§Ø·ÛŒ</b><p>Ø§ÛŒÙ„Ø§Ù…ØŒ Ù†Ø´Ø§Ù†ÛŒ Ø³Ø§Ø²Ù…Ø§Ù†</p><p>Ø´Ù…Ø§Ø±Ù‡ ØªÙ…Ø§Ø³ Ø³Ø§Ø²Ù…Ø§Ù† Â· Ø¯Ø± Ø­Ø§Ù„ ØªÚ©Ù…ÛŒÙ„</p><p>Ø´Ù†Ø¨Ù‡ ØªØ§ Ú†Ù‡Ø§Ø±Ø´Ù†Ø¨Ù‡ Â· Û¸ ØªØ§ Û±Û´</p><a href="#contact" className="footer-contact-link">Ø§Ø±Ø³Ø§Ù„ Ù¾ÛŒØ§Ù… <ArrowLeft size={14} /></a></div>
    </div>
    <div className="container footer-bottom"><span>Â© Û±Û´Û°Ûµ Ø³Ø§Ø²Ù…Ø§Ù† Ù†Ø¸Ø§Ù… Ù¾Ø²Ø´Ú©ÛŒ Ø´Ù‡Ø±Ø³ØªØ§Ù† Ø§ÛŒÙ„Ø§Ù…. ØªÙ…Ø§Ù…ÛŒ Ø­Ù‚ÙˆÙ‚ Ù…Ø­ÙÙˆØ¸ Ø§Ø³Øª.</span><span>Ø·Ø±Ø§Ø­ÛŒâ€ŒØ´Ø¯Ù‡ Ø¨Ø±Ø§ÛŒ Ø¯Ø³ØªØ±Ø³ÛŒ Ø¢Ø³Ø§Ù† Ù‡Ù…Ù‡</span></div>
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
          <img src={asset(asset(asset('/images/IRIMC_logo.png')))} width="112" height="112" alt="Ù„ÙˆÚ¯ÙˆÛŒ Ø³Ø§Ø²Ù…Ø§Ù† Ù†Ø¸Ø§Ù… Ù¾Ø²Ø´Ú©ÛŒ" />
          <h1>Ø³Ø§Ø²Ù…Ø§Ù† Ù†Ø¸Ø§Ù… Ù¾Ø²Ø´Ú©ÛŒ Ø§Ø³ØªØ§Ù† Ø§ÛŒÙ„Ø§Ù…</h1>
          <div className="site-loading-bar" aria-hidden="true"><span /></div>
        </motion.div>
      </motion.div>}
    </AnimatePresence>
    <Header />{route ? <OrganizationPage path={route} /> : <main><Hero /><OrganizationShowcase /><PresidentMessage /><QuickBar /><About /><Services /><Directory /><News /><Events /><Contact /></main>}<Footer /><a className="back-top" href="#home" aria-label="Ø¨Ø§Ø²Ú¯Ø´Øª Ø¨Ù‡ Ø¨Ø§Ù„Ø§ÛŒ ØµÙØ­Ù‡"><ArrowDown size={20} /></a>
  </div>;
}

export default App;


