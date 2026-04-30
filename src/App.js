import axios from "axios";
import { useState, useEffect, useRef } from "react";
import { FaHeartbeat, FaBrain, FaTooth, FaEye, FaBaby, FaBone } from "react-icons/fa";
 const css = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --navy:       #0A1628;
    --navy-mid:   #112240;
    --navy-light: #1E3A5F;
    --teal:       #0D9488;
    --teal-light: #14B8A6;
    --teal-pale:  #CCFBF1;
    --cream:      #F8F6F1;
    --white:      #FFFFFF;
    --gray-100:   #F1EFE8;
    --gray-300:   #D3D1C7;
    --gray-500:   #888780;
    --gray-700:   #444441;
    --red:        #E24B4A;
    --gold:       #EF9F27;
    --font-display: 'Outfit', Georgia, serif;
    --font-body:    'Inter', system-ui, sans-serif;
    --radius-sm: 6px;
    --radius-md: 12px;
    --radius-lg: 20px;
    --shadow-sm: 0 2px 8px rgba(10,22,40,0.08);
    --shadow-md: 0 8px 32px rgba(10,22,40,0.14);
    --shadow-lg: 0 24px 64px rgba(10,22,40,0.20);
    --transition: 0.28s cubic-bezier(0.4, 0, 0.2, 1);
  }

  html { scroll-behavior: smooth; }

  body {
    font-family: var(--font-body);
    background: var(--cream);
    color: var(--navy);
    line-height: 1.65;
    overflow-x: hidden;
  }

  /* ── SCROLLBAR ── */
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: var(--cream); }
  ::-webkit-scrollbar-thumb { background: var(--teal); border-radius: 3px; }

  /* ── NAVBAR ── */
  .navbar {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 5%;
    height: 72px;
    transition: background var(--transition), box-shadow var(--transition);
  }
  .navbar.scrolled {
    background: rgba(10,22,40,0.97);
    box-shadow: 0 2px 24px rgba(10,22,40,0.3);
    backdrop-filter: blur(12px);
  }
  .navbar.top { background: transparent; }

  .navbar-logo {
    display: flex; align-items: center; gap: 10px;
    text-decoration: none;
  }
  .logo-mark {
    width: 38px; height: 38px; border-radius: 10px;
    background: var(--teal);
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0;
  }
  .logo-mark svg { fill: white; }
  .logo-text { font-family: var(--font-display); font-size: 18px; font-weight: 700; color: white; line-height: 1.1; }
  .logo-sub { font-size: 11px; font-weight: 300; color: rgba(255,255,255,0.6); letter-spacing: 0.08em; }

  .nav-links { display: flex; align-items: center; gap: 32px; }
  .nav-link {
    font-size: 14px; font-weight: 400; color: rgba(255,255,255,0.8);
    text-decoration: none; letter-spacing: 0.02em;
    transition: color var(--transition);
    cursor: pointer;
  }
  .nav-link:hover { color: var(--teal-light); }

  .nav-cta {
    padding: 9px 22px; border-radius: var(--radius-sm);
    background: var(--teal); color: white;
    font-size: 14px; font-weight: 500;
    border: none; cursor: pointer;
    transition: background var(--transition), transform var(--transition);
  }
  .nav-cta:hover { background: var(--teal-light); transform: translateY(-1px); }

  /* ── HERO ── */
  .hero {
    position: relative; min-height: 100vh;
    display: flex; align-items: center;
    overflow: hidden;
  }
  .hero-bg {
    position: absolute; inset: 0;
    background-image: url('https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1800&q=80');
    background-size: cover; background-position: center 30%;
  }
  .hero-overlay {
    position: absolute; inset: 0;
    background: linear-gradient(
      105deg,
      rgba(10,22,40,0.93) 0%,
      rgba(10,22,40,0.80) 50%,
      rgba(10,22,40,0.45) 100%
    );
  }
  .hero-content {
    position: relative; z-index: 2;
    padding: 120px 5% 80px;
    max-width: 680px;
  }
  .hero-badge {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 6px 14px; border-radius: 100px;
    background: rgba(13,148,136,0.2);
    border: 1px solid rgba(13,148,136,0.5);
    font-size: 12px; font-weight: 500; color: var(--teal-light);
    letter-spacing: 0.06em; text-transform: uppercase;
    margin-bottom: 28px;
    animation: fadeUp 0.7s ease both;
  }
  .hero-badge::before {
    content: ''; width: 6px; height: 6px; border-radius: 50%;
    background: var(--teal-light);
    animation: pulse 2s infinite;
  }
  @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(1.4)} }

  .hero-title {
    font-family: var(--font-display);
    font-size: clamp(38px, 5.5vw, 68px);
    font-weight: 700; line-height: 1.1;
    color: white; margin-bottom: 22px;
    animation: fadeUp 0.7s 0.12s ease both;
  }
  .hero-title span { color: var(--teal-light); }

  .hero-subtitle {
    font-size: 17px; font-weight: 300; color: rgba(255,255,255,0.72);
    line-height: 1.75; max-width: 520px;
    margin-bottom: 44px;
    animation: fadeUp 0.7s 0.22s ease both;
  }

  .hero-actions {
    display: flex; flex-wrap: wrap; gap: 14px;
    animation: fadeUp 0.7s 0.32s ease both;
  }
  .btn-primary {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 14px 32px; border-radius: var(--radius-sm);
    background: var(--teal); color: white;
    font-size: 15px; font-weight: 500;
    border: none; cursor: pointer;
    transition: all var(--transition);
    text-decoration: none;
  }
  .btn-primary:hover { background: var(--teal-light); transform: translateY(-2px); box-shadow: 0 8px 24px rgba(13,148,136,0.4); }

  .btn-outline {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 14px 32px; border-radius: var(--radius-sm);
    background: transparent; color: white;
    font-size: 15px; font-weight: 400;
    border: 1px solid rgba(255,255,255,0.35);
    cursor: pointer;
    transition: all var(--transition);
  }
  .btn-outline:hover { border-color: rgba(255,255,255,0.7); background: rgba(255,255,255,0.07); }

  .hero-stats {
    position: absolute; bottom: 0; left: 0; right: 0;
    display: flex;
    background: rgba(10,22,40,0.85);
    backdrop-filter: blur(20px);
    border-top: 1px solid rgba(255,255,255,0.08);
    z-index: 2;
    animation: fadeUp 0.7s 0.5s ease both;
  }
  .hero-stat {
    flex: 1; padding: 22px 28px;
    border-right: 1px solid rgba(255,255,255,0.08);
    display: flex; flex-direction: column; gap: 3px;
  }
  .hero-stat:last-child { border-right: none; }
  .stat-num { font-family: var(--font-display); font-size: 28px; font-weight: 700; color: white; }
  .stat-label { font-size: 12px; font-weight: 400; color: rgba(255,255,255,0.5); letter-spacing: 0.04em; }

  @keyframes fadeUp { from{opacity:0;transform:translateY(22px)} to{opacity:1;transform:translateY(0)} }

  /* ── SERVICES ── */
  .services {
    padding: 96px 5%;
    background: var(--white);
  }
  .section-tag {
    display: inline-block;
    font-size: 12px; font-weight: 500; letter-spacing: 0.1em; text-transform: uppercase;
    color: var(--teal); margin-bottom: 12px;
  }
  .section-title {
    font-family: var(--font-display);
    font-size: clamp(28px, 4vw, 42px);
    font-weight: 700; color: var(--navy);
    line-height: 1.2; margin-bottom: 14px;
  }
  .section-sub {
    font-size: 16px; color: var(--gray-500); max-width: 540px; margin-bottom: 56px;
  }
  .services-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 20px;
  }
  .service-card {
    padding: 32px 28px;
    border: 1px solid var(--gray-100);
    border-radius: var(--radius-md);
    background: var(--cream);
    cursor: pointer;
    transition: all var(--transition);
    position: relative; overflow: hidden;
  }
  .service-card::after {
    content: '';
    position: absolute; bottom: 0; left: 0; right: 0;
    height: 3px; background: var(--teal);
    transform: scaleX(0); transform-origin: left;
    transition: transform var(--transition);
  }
  .service-card:hover { border-color: var(--teal); box-shadow: var(--shadow-md); transform: translateY(-4px); }
  .service-card:hover::after { transform: scaleX(1); }
  .service-icon {
    width: 52px; height: 52px; border-radius: 14px;
    background: var(--teal-pale);
    display: flex; align-items: center; justify-content: center;
    margin-bottom: 20px; font-size: 22px;
  }
  .service-name { font-size: 16px; font-weight: 600; color: var(--navy); margin-bottom: 8px; }
  .service-desc { font-size: 13px; color: var(--gray-500); line-height: 1.6; }

  /* ── FORM SECTION ── */
  .form-section {
    padding: 96px 5%;
    background: var(--navy);
    position: relative; overflow: hidden;
  }
  .form-section::before {
    content: '';
    position: absolute; top: -120px; right: -120px;
    width: 480px; height: 480px; border-radius: 50%;
    background: rgba(13,148,136,0.07);
    pointer-events: none;
  }
  .form-section::after {
    content: '';
    position: absolute; bottom: -80px; left: -80px;
    width: 320px; height: 320px; border-radius: 50%;
    background: rgba(13,148,136,0.05);
    pointer-events: none;
  }
  .form-inner {
    max-width: 1100px; margin: 0 auto;
    display: grid; grid-template-columns: 1fr 1.5fr; gap: 64px;
    align-items: start; position: relative; z-index: 1;
  }
  .form-info .section-tag { color: var(--teal-light); }
  .form-info .section-title { color: white; }
  .form-info .section-sub { color: rgba(255,255,255,0.55); margin-bottom: 36px; }

  .info-item {
    display: flex; align-items: flex-start; gap: 14px;
    margin-bottom: 22px;
  }
  .info-dot {
    width: 38px; height: 38px; border-radius: 10px;
    background: rgba(13,148,136,0.15);
    border: 1px solid rgba(13,148,136,0.3);
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0; font-size: 16px;
  }
  .info-label { font-size: 13px; font-weight: 500; color: rgba(255,255,255,0.9); }
  .info-val { font-size: 13px; color: rgba(255,255,255,0.5); }

  .form-card {
    background: var(--white);
    border-radius: var(--radius-lg);
    padding: 44px 40px;
    box-shadow: var(--shadow-lg);
  }
  .form-title {
    font-family: var(--font-display);
    font-size: 22px; font-weight: 700; color: var(--navy);
    margin-bottom: 6px;
  }
  .form-sub { font-size: 14px; color: var(--gray-500); margin-bottom: 32px; }

  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .form-group { margin-bottom: 18px; }
  .form-group.full { grid-column: 1 / -1; }

  .form-label {
    display: block; font-size: 13px; font-weight: 500; color: var(--navy);
    margin-bottom: 7px;
  }
  .required { color: var(--red); margin-left: 2px; }

  .form-input, .form-select, .form-textarea {
    width: 100%;
    padding: 11px 14px;
    border: 1.5px solid var(--gray-300);
    border-radius: var(--radius-sm);
    font-family: var(--font-body);
    font-size: 14px; color: var(--navy);
    background: var(--white);
    transition: border-color var(--transition), box-shadow var(--transition);
    outline: none;
    appearance: none;
  }
  .form-input:focus, .form-select:focus, .form-textarea:focus {
    border-color: var(--teal);
    box-shadow: 0 0 0 3px rgba(13,148,136,0.12);
  }
  .form-input.error { border-color: var(--red); }
  .form-input::placeholder { color: var(--gray-300); }
  .form-textarea { resize: vertical; min-height: 110px; }
  .form-select { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23888780' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 12px center; padding-right: 36px; cursor: pointer; }

  .error-msg { font-size: 12px; color: var(--red); margin-top: 5px; }

  .form-submit {
    width: 100%; padding: 14px;
    background: var(--teal); color: white;
    border: none; border-radius: var(--radius-sm);
    font-family: var(--font-body);
    font-size: 15px; font-weight: 500;
    cursor: pointer; letter-spacing: 0.02em;
    transition: all var(--transition);
    margin-top: 4px;
  }
  .form-submit:hover { background: var(--teal-light); transform: translateY(-1px); box-shadow: 0 6px 20px rgba(13,148,136,0.35); }
  .form-submit:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }

  .form-note {
    display: flex; align-items: center; gap: 6px;
    font-size: 12px; color: var(--gray-500);
    margin-top: 14px; justify-content: center;
  }

  /* ── SUCCESS ── */
  .success-box {
    text-align: center; padding: 32px 0;
  }
  .success-icon {
    width: 72px; height: 72px; border-radius: 50%;
    background: var(--teal-pale);
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 20px; font-size: 32px;
  }
  .success-title { font-family: var(--font-display); font-size: 22px; font-weight: 700; color: var(--navy); margin-bottom: 10px; }
  .success-msg { font-size: 14px; color: var(--gray-500); line-height: 1.7; margin-bottom: 24px; }
  .success-ref { display: inline-block; padding: 8px 20px; border-radius: 100px; background: var(--teal-pale); font-size: 13px; font-weight: 500; color: var(--teal); margin-bottom: 24px; }

  /* ── DOCTORS ── */
  .doctors {
    padding: 96px 5%;
    background: var(--cream);
  }
  .doctors-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
    gap: 24px;
  }
  .doctor-card {
    background: var(--white);
    border-radius: var(--radius-md);
    overflow: hidden;
    border: 1px solid var(--gray-100);
    transition: all var(--transition);
  }
  .doctor-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-md); }
  .doctor-img {
    height: 200px;
    background: var(--navy-mid);
    display: flex; align-items: center; justify-content: center;
    font-size: 56px;
  }
  .doctor-body { padding: 22px 20px; }
  .doctor-name { font-size: 16px; font-weight: 600; color: var(--navy); margin-bottom: 4px; }
  .doctor-spec { font-size: 13px; color: var(--teal); font-weight: 500; margin-bottom: 10px; }
  .doctor-exp { font-size: 12px; color: var(--gray-500); }

  /* ── URGENCE BANNER ── */
  .urgence {
    background: var(--red);
    padding: 18px 5%;
    display: flex; align-items: center; justify-content: center; gap: 16px;
    text-align: center;
  }
  .urgence-text { font-size: 14px; font-weight: 500; color: white; }
  .urgence-num { font-size: 14px; font-weight: 700; color: white; font-family: var(--font-display); }

  /* ── FOOTER ── */
  .footer {
    background: var(--navy);
    border-top: 1px solid rgba(255,255,255,0.07);
    padding: 56px 5% 28px;
  }
  .footer-grid {
    display: grid;
    grid-template-columns: 2fr 1fr 1fr 1fr;
    gap: 40px; margin-bottom: 48px;
  }
  .footer-brand p { font-size: 13px; color: rgba(255,255,255,0.45); line-height: 1.7; margin-top: 14px; max-width: 280px; }
  .footer-col h4 { font-size: 12px; font-weight: 600; color: rgba(255,255,255,0.7); letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 16px; }
  .footer-link { display: block; font-size: 13px; color: rgba(255,255,255,0.45); text-decoration: none; margin-bottom: 10px; transition: color var(--transition); cursor: pointer; }
  .footer-link:hover { color: var(--teal-light); }
  .footer-bottom {
    border-top: 1px solid rgba(255,255,255,0.07);
    padding-top: 24px; display: flex; justify-content: space-between; align-items: center;
  }
  .footer-copy { font-size: 12px; color: rgba(255,255,255,0.3); }

  /* ── STATS CHART ── */
  .stats-section {
    padding: 96px 5%;
    background: var(--white);
  }
  .stats-header {
    display: flex; align-items: flex-end; justify-content: space-between;
    flex-wrap: wrap; gap: 24px;
    margin-bottom: 48px;
  }
  .stats-tabs {
    display: flex; gap: 8px; flex-wrap: wrap;
  }
  .stats-tab {
    padding: 8px 18px; border-radius: 100px;
    font-size: 13px; font-weight: 500;
    border: 1.5px solid var(--gray-300);
    background: transparent; color: var(--gray-700);
    cursor: pointer; transition: all 0.22s;
  }
  .stats-tab.active {
    background: var(--teal); border-color: var(--teal); color: white;
  }
  .stats-tab:hover:not(.active) { border-color: var(--teal); color: var(--teal); }

  .charts-grid {
    display: grid;
    grid-template-columns: 1.6fr 1fr;
    gap: 20px;
  }
  .chart-card {
    background: var(--cream);
    border: 1px solid var(--gray-100);
    border-radius: var(--radius-md);
    padding: 28px 24px;
  }
  .chart-card-title {
    font-size: 14px; font-weight: 600; color: var(--navy); margin-bottom: 4px;
  }
  .chart-card-sub {
    font-size: 12px; color: var(--gray-500); margin-bottom: 20px;
  }
  .kpi-row {
    display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px;
    margin-bottom: 20px;
  }
  .kpi-box {
    background: var(--cream);
    border: 1px solid var(--gray-100);
    border-radius: var(--radius-md);
    padding: 18px 16px;
  }
  .kpi-num {
    font-family: var(--font-display);
    font-size: 26px; font-weight: 700; color: var(--navy);
  }
  .kpi-lbl { font-size: 12px; color: var(--gray-500); margin-top: 3px; }
  .kpi-trend {
    font-size: 12px; font-weight: 500; margin-top: 6px;
  }
  .kpi-trend.up { color: #0D9488; }
  .kpi-trend.down { color: var(--red); }

  @media (max-width: 900px) {
    .charts-grid { grid-template-columns: 1fr; }
    .kpi-row { grid-template-columns: repeat(2, 1fr); }
  }

  /* ── RESPONSIVE ── */
  @media (max-width: 900px) {
    .form-inner { grid-template-columns: 1fr; gap: 40px; }
    .footer-grid { grid-template-columns: 1fr 1fr; }
    .hero-stats { display: none; }
    .nav-links { display: none; }
    .form-row { grid-template-columns: 1fr; }
  }
  @media (max-width: 600px) {
    .footer-grid { grid-template-columns: 1fr; }
    .form-card { padding: 28px 20px; }
    .hero-content { padding: 110px 5% 60px; }
  }
`;
 
/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */
const SERVICES = [
  { icon: <FaHeartbeat size={22} color="var(--teal)" />, name: "Cardiologie", desc: "Soins avancés du cœur et du système cardiovasculaire." },
  { icon: <FaBrain size={22} color="var(--teal)" />, name: "Neurologie", desc: "Diagnostic et traitement des maladies du système nerveux." },
  { icon: <FaTooth size={22} color="var(--teal)" />, name: "Dentisterie", desc: "Soins dentaires complets et chirurgie maxillo-faciale." },
  { icon: <FaEye size={22} color="var(--teal)" />, name: "Ophtalmologie", desc: "Examens de la vue et interventions chirurgicales oculaires." },
  { icon: <FaBaby size={22} color="var(--teal)" />, name: "Maternité", desc: "Suivi prénatal, accouchement et néonatologie." },
  { icon: <FaBone size={22} color="var(--teal)" />, name: "Orthopédie", desc: "Traitement des os, articulations, muscles et tendons." },
];
 
const DOCTORS = [
  { emoji: "👨‍⚕️", name: "Dr. Martin Fouda", spec: "Cardiologue", exp: "18 ans d'expérience" },
  { emoji: "👩‍⚕️", name: "Dr. Aïssa Ngoumbi", spec: "Neurologue", exp: "14 ans d'expérience" },
  { emoji: "👨‍⚕️", name: "Dr. Paul Mbarga", spec: "Orthopédiste", exp: "21 ans d'expérience" },
  { emoji: "👩‍⚕️", name: "Dr. Celine Atangana", spec: "Gynécologue", exp: "11 ans d'expérience" },
];
 
/* ─────────────────────────────────────────────
   COMPONENTS
───────────────────────────────────────────── */
function Navbar({ onScrollTo }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  return (
    <nav className={`navbar ${scrolled ? "scrolled" : "top"}`}>
      <a className="navbar-logo" href="#">
        <div className="logo-mark">
          <svg width="20" height="20" viewBox="0 0 20 20">
            <path d="M10 2v6H4v4h6v6h4v-6h6V8h-6V2z" />
          </svg>
        </div>
        <div>
          <div className="logo-text" style={{fontFamily: 'Outfit'}}>HôpitalCMR</div>
          <div className="logo-sub">Centre Médical de Référence</div>
        </div>
      </a>
      <div className="nav-links">
        <span className="nav-link" onClick={() => onScrollTo("services")}>Services</span>
        <span className="nav-link" onClick={() => onScrollTo("doctors")}>Médecins</span>
        <span className="nav-link" onClick={() => onScrollTo("form")}>Rendez-vous</span>
        <span className="nav-link">À propos</span>
        <button className="nav-cta" onClick={() => onScrollTo("form")}>Prendre RDV</button>
      </div>
    </nav>
  );
}
 
function Hero({ onCta }) {
  return (
    <section className="hero" id="hero">
      <div className="hero-bg" />
      <div className="hero-overlay" />
      <div className="hero-content">
        <div className="hero-badge">Établissement accrédité ISO 9001</div>
        <h1 className="hero-title" style={{ marginBottom: 28, fontFamily: 'Outfit' }}>
          Votre santé,<br />notre <span>priorité</span><br />absolue.
        </h1>
        <p className="hero-subtitle">
          HôpitalCMR vous offre des soins de pointe dans un environnement humain et bienveillant. 
          Une équipe de plus de 200 spécialistes à votre service, 7j/7, 24h/24.
        </p>
        <div className="hero-actions">
          <button className="btn-primary" onClick={onCta}>
            <span>Prendre un rendez-vous</span>
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </button>
          <button className="btn-outline">
            <span>Nos services</span>
          </button>
        </div>
      </div>
      <div className="hero-stats">
        {[
          { num: "200+", label: "Médecins spécialistes" },
          { num: "50 000+", label: "Patients par an" },
          { num: "35 ans", label: "D'expérience" },
          { num: "98%", label: "Satisfaction patient" },
        ].map((s) => (
          <div className="hero-stat" key={s.label}>
            <span className="stat-num">{s.num}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
 
function Services() {
  return (
    <section className="services" id="services">
      <span className="section-tag">Nos spécialités</span>
      <h2 className="section-title">Des soins complets<br />sous un même toit</h2>
      <p className="section-sub">
        Chaque département est doté d'équipements de dernière génération et dirigé par des experts reconnus.
      </p>
      <div className="services-grid">
        {SERVICES.map((s) => (
          <div className="service-card" key={s.name}>
            <div className="service-icon">{s.icon}</div>
            <div className="service-name">{s.name}</div>
            <div className="service-desc">{s.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
 
function Doctors() {
  return (
    <section className="doctors" id="doctors">
      <span className="section-tag">Notre équipe</span>
      <h2 className="section-title">Des experts à<br />votre écoute</h2>
      <p className="section-sub" style={{ marginBottom: 48 }}>
        Nos médecins combinent excellence académique et approche humaine du soin.
      </p>
      <div className="doctors-grid">
        {DOCTORS.map((d) => (
          <div className="doctor-card" key={d.name}>
            <div className="doctor-img">{d.emoji}</div>
            <div className="doctor-body">
              <div className="doctor-name">{d.name}</div>
              <div className="doctor-spec">{d.spec}</div>
              <div className="doctor-exp">{d.exp}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
 /* ─────────────────────────────────────────────
   PATIENT FORM — Multi-étapes
───────────────────────────────────────────── */

// Maladies suggérées par département (alimente le champ pathologie)
const PATHO_BY_DEPT = {
  Cardiologie:        ["Insuffisance cardiaque","Arythmie","Coronaropathie","HTA","AVC","Phlébite","Autre"],
  Neurologie:         ["Épilepsie","Migraine","Parkinson","Alzheimer","AVC","Sclérose en plaques","Autre"],
  Dentisterie:        ["Caries","Parodontite","Pulpite","Abcès dentaire","Malocclusion","Traumatisme","Autre"],
  Ophtalmologie:      ["Cataracte","Glaucome","DMLA","Myopie","Conjonctivite","Rétinopathie","Autre"],
  Maternité:          ["Grossesse normale","Prééclampsie","Diabète gestationnel","Prématurité","Hémorragie","Autre"],
  Orthopédie:         ["Fracture","Arthrose","Hernie discale","Entorse","Tendinite","Prothèse","Autre"],
  "Médecine générale":["Paludisme","Hypertension","Diabète type 2","Infection respiratoire","Fièvre typhoïde","Anémie","Autre"],
};

const GROUPES_SANGUINS = ["A+","A-","B+","B-","AB+","AB-","O+","O-","Inconnu"];
const TYPES_ASSURANCE  = ["CNPS","Privée","Mutuelle","Aucune"];
const NIVEAUX_URGENCE  = [
  { val:"non",    label:"Non urgent",   color:"#0D9488", desc:"Dans les 7 jours" },
  { val:"faible", label:"Faible",       color:"#EF9F27", desc:"Dans les 48h" },
  { val:"modere", label:"Modéré",       color:"#E87B1B", desc:"Dans les 24h" },
  { val:"urgent", label:"Urgent",       color:"#E24B4A", desc:"Aujourd'hui" },
];

const INIT_FORM = {
  // Étape 1 — Identité
  prenom:"", nom:"", dateNaissance:"", genre:"", nationalite:"Camerounaise", numeroCNI:"",
  // Étape 2 — Contact
  email:"", telephone:"", telephoneUrgence:"",
  ville:"", region:"", adresse:"",
  contactUrgenceNom:"", contactUrgenceLien:"", contactUrgenceTel:"",
  // Étape 3 — Informations médicales
  groupeSanguin:"", allergies:"", antecedents:"", traitements:"", handicap:"non",
  assuranceType:"", assuranceCompagnie:"", assuranceNumero:"",
  // Étape 4 — Rendez-vous
  departement:"", pathologie:"", motif:"", dateRdv:"",
  creneauDebut:"", typeConsultation:"Présentiel", niveauUrgence:"non",
  notesSupplementaires:"",
};

const STEPS = [
  { num:1, label:"Identité",    icon:"👤" },
  { num:2, label:"Contact",     icon:"📞" },
  { num:3, label:"Médical",     icon:"🩺" },
  { num:4, label:"Rendez-vous", icon:"📅" },
];

function validateStep(f, step) {
  const e = {};
  if (step === 1) {
    if (!f.prenom.trim())        e.prenom = "Prénom requis";
    if (!f.nom.trim())           e.nom    = "Nom requis";
    if (!f.dateNaissance)        e.dateNaissance = "Date de naissance requise";
    if (!f.genre)                e.genre  = "Genre requis";
  }
  if (step === 2) {
    if (!f.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = "Email invalide";
    if (f.telephone.replace(/\D/g,"").length < 9)      e.telephone = "Numéro invalide (min. 9 chiffres)";
    if (!f.ville.trim())         e.ville  = "Ville requise";
  }
  if (step === 3) {
    if (!f.groupeSanguin)        e.groupeSanguin = "Groupe sanguin requis";
  }
  if (step === 4) {
    if (!f.departement)          e.departement = "Sélectionnez un département";
    if (!f.pathologie)           e.pathologie  = "Sélectionnez une pathologie";
    if (!f.motif.trim())         e.motif       = "Motif de consultation requis";
    if (!f.dateRdv)              e.dateRdv     = "Date requise";
    if (!f.creneauDebut)         e.creneauDebut= "Créneau requis";
  }
  return e;
}

// Petit composant champ
function Field({ label, required, error, full, children }) {
  return (
    <div style={{ gridColumn: full ? "1/-1" : undefined }}>
      <label style={{ display:"block", fontSize:13, fontWeight:500, color:"#0A1628", marginBottom:6 }}>
        {label}{required && <span style={{ color:"#E24B4A", marginLeft:2 }}>*</span>}
      </label>
      {children}
      {error && <div style={{ fontSize:12, color:"#E24B4A", marginTop:4 }}>{error}</div>}
    </div>
  );
}

function Inp({ id, type="text", placeholder, value, onChange, error, ...rest }) {
  return (
    <input id={id} type={type}
      className={`form-input${error?" error":""}`}
      placeholder={placeholder} value={value} onChange={onChange} {...rest}/>
  );
}
function Sel({ id, value, onChange, error, children }) {
  return (
    <select id={id} className={`form-select${error?" error":""}`} value={value} onChange={onChange}>
      {children}
    </select>
  );
}

function PatientForm() {
  const [step,      setStep]      = useState(1);
  const [form,      setForm]      = useState(INIT_FORM);
  const [errors,    setErrors]    = useState({});
  const [loading,   setLoading]   = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [refNum]                  = useState(() => "RDV-" + Math.random().toString(36).substring(2,8).toUpperCase());

  const set = k => e => setForm(p => ({ ...p, [k]: e.target.value }));

  const goNext = () => {
    const e = validateStep(form, step);
    setErrors(e);
    if (Object.keys(e).length) return;
    setStep(s => s + 1);
    setErrors({});
  };
  const goBack = () => { setStep(s => s - 1); setErrors({}); };

  const handleSubmit = async () => {
    
    const e = validateStep(form, 4);
    setErrors(e);
    if (Object.keys(e).length) return;
    setLoading(true);
    /* ── Payload prêt à envoyer à l'API ──────────────────────────
       POST /api/rendez-vous
       Corps JSON construit à partir du formulaire,
       correspondant exactement au schéma MongoDB ci-dessus.
    ────────────────────────────────────────────────────────────── */
    const payload = {
      referenceRDV: refNum,
      identite:     { prenom:form.prenom, nom:form.nom, dateNaissance:form.dateNaissance, genre:form.genre, nationalite:form.nationalite, numeroCNI:form.numeroCNI },
      contact:      { email:form.email, telephone:form.telephone, telephoneUrgence:form.telephoneUrgence, adresse:{ rue:form.adresse, ville:form.ville, region:form.region, pays:"Cameroun" } },
      contactUrgence: { nom:form.contactUrgenceNom, lienParente:form.contactUrgenceLien, telephone:form.contactUrgenceTel },
      dossierMedical: { groupeSanguin:form.groupeSanguin, allergies:form.allergies.split(",").map(s=>s.trim()).filter(Boolean), antecedents:form.antecedents.split(",").map(s=>s.trim()).filter(Boolean), traitementsCours:form.traitements.split(",").map(s=>s.trim()).filter(Boolean), handicap:form.handicap==="oui" },
      assurance:    { type:form.assuranceType, compagnie:form.assuranceCompagnie, numeroPolice:form.assuranceNumero },
      rendezVous:   { departement:form.departement, pathologie:form.pathologie, motif:form.motif, dateRdv:form.dateRdv, creneauDebut:form.creneauDebut, typeConsultation:form.typeConsultation, niveauUrgence:form.niveauUrgence, notesSupplementaires:form.notesSupplementaires },
    };
    try {
      await axios.post(`${process.env.REACT_APP_API_URL}/createPatients`, payload);
      setLoading(false);
      setSubmitted(true);
      setTimeout(() => {
        window.location.reload();
      }, 1600);
      return;
    } catch (err) {
      console.error("Erreur lors de l'envoi du rendez-vous :", err);
      setLoading(false);
      setErrors(prev => ({ ...prev, submit: "Erreur lors de l'envoi. Veuillez réessayer plus tard." }));
      // Optionnel : message utilisateur rapide
      alert("Impossible d'envoyer la demande. Vérifiez votre connexion et réessayez.");
      return;
    }
   
  };

  // ── Écran de succès
  if (submitted) return (
    <div className="success-box">
      <div className="success-icon">✅</div>
      <div className="success-title">Rendez-vous confirmé !</div>
      <p className="success-msg">
        Merci {form.prenom}. Votre dossier patient a été créé et votre rendez-vous enregistré.<br/>
        Une confirmation sera envoyée à <strong>{form.email}</strong>.
      </p>
      <div className="success-ref">{refNum}</div>
      <div style={{ display:"flex", flexWrap:"wrap", gap:12, justifyContent:"center", marginBottom:20 }}>
        {[
          ["🏥", "Département",  form.departement],
          ["🩺", "Pathologie",   form.pathologie],
          ["📅", "Date RDV",     form.dateRdv],
          ["🕐", "Créneau",      form.creneauDebut],
        ].map(([ic,lb,vl]) => (
          <div key={lb} style={{ background:"#F8F6F1", borderRadius:8, padding:"8px 14px", textAlign:"left", minWidth:130 }}>
            <div style={{ fontSize:11, color:"#888780" }}>{ic} {lb}</div>
            <div style={{ fontSize:13, fontWeight:600, color:"#0A1628" }}>{vl||"—"}</div>
          </div>
        ))}
      </div>
      <button className="form-submit" style={{ maxWidth:240, margin:"0 auto" }}
        onClick={() => { setForm(INIT_FORM); setSubmitted(false); setStep(1); }}>
        Nouveau dossier
      </button>
    </div>
  );

  const grid2 = { display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 };
  const grid1 = { display:"grid", gridTemplateColumns:"1fr", gap:14 };

  return (
    <div>
      {/* ── Titre + progression ── */}
      <div className="form-title">Dossier patient &amp; rendez-vous</div>
      <div className="form-sub">Étape {step} sur 4 — {STEPS[step-1].label}</div>

      {/* ── Stepper ── */}
      <div style={{ display:"flex", alignItems:"center", marginBottom:28, gap:0 }}>
        {STEPS.map((s, i) => (
          <div key={s.num} style={{ display:"flex", alignItems:"center", flex: i < STEPS.length-1 ? 1 : 0 }}>
            <div style={{
              width:36, height:36, borderRadius:"50%", flexShrink:0,
              background: step > s.num ? "#0D9488" : step === s.num ? "#0A1628" : "#F1EFE8",
              border: `2px solid ${step >= s.num ? (step===s.num?"#0A1628":"#0D9488") : "#D3D1C7"}`,
              display:"flex", alignItems:"center", justifyContent:"center",
              fontSize: step > s.num ? 14 : 13,
              color: step >= s.num ? "#fff" : "#888780",
              fontWeight:600, transition:"all 0.3s",
              cursor: step > s.num ? "pointer" : "default",
            }} onClick={() => step > s.num && setStep(s.num)}>
              {step > s.num ? "✓" : s.num}
            </div>
            {i < STEPS.length-1 && (
              <div style={{ flex:1, height:2, background: step > s.num ? "#0D9488" : "#F1EFE8", transition:"background 0.3s", margin:"0 4px" }}/>
            )}
          </div>
        ))}
      </div>

      {/* ══ ÉTAPE 1 — Identité ═════════════════════════════════ */}
      {step === 1 && (
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          <div style={grid2}>
            <Field label="Prénom" required error={errors.prenom}>
              <Inp placeholder="Jean" value={form.prenom} onChange={set("prenom")} error={errors.prenom}/>
            </Field>
            <Field label="Nom de famille" required error={errors.nom}>
              <Inp placeholder="Dupont" value={form.nom} onChange={set("nom")} error={errors.nom}/>
            </Field>
          </div>
          <div style={grid2}>
            <Field label="Date de naissance" required error={errors.dateNaissance}>
              <Inp type="date" value={form.dateNaissance} onChange={set("dateNaissance")} error={errors.dateNaissance}/>
            </Field>
            <Field label="Genre" required error={errors.genre}>
              <Sel value={form.genre} onChange={set("genre")} error={errors.genre}>
                <option value="">Sélectionner</option>
                <option>Homme</option><option>Femme</option><option>Autre</option>
              </Sel>
            </Field>
          </div>
          <div style={grid2}>
            <Field label="Nationalité">
              <Inp placeholder="Camerounaise" value={form.nationalite} onChange={set("nationalite")}/>
            </Field>
            <Field label="N° CNI / Passeport">
              <Inp placeholder="123456789" value={form.numeroCNI} onChange={set("numeroCNI")}/>
            </Field>
          </div>
        </div>
      )}

      {/* ══ ÉTAPE 2 — Contact ══════════════════════════════════ */}
      {step === 2 && (
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          <div style={{ padding:"10px 14px", background:"#CCFBF1", borderRadius:8, fontSize:12, color:"#0A1628", fontWeight:500 }}>
            📬 Coordonnées du patient
          </div>
          <div style={grid2}>
            <Field label="Email" required error={errors.email}>
              <Inp type="email" placeholder="jean.dupont@email.com" value={form.email} onChange={set("email")} error={errors.email}/>
            </Field>
            <Field label="Téléphone principal" required error={errors.telephone}>
              <Inp placeholder="+237 699 123 456" value={form.telephone} onChange={set("telephone")} error={errors.telephone}/>
            </Field>
          </div>
          <div style={grid2}>
            <Field label="Téléphone secondaire">
              <Inp placeholder="+237 222 XX XX XX" value={form.telephoneUrgence} onChange={set("telephoneUrgence")}/>
            </Field>
            <Field label="Ville" required error={errors.ville}>
              <Inp placeholder="Yaoundé" value={form.ville} onChange={set("ville")} error={errors.ville}/>
            </Field>
          </div>
          <div style={grid2}>
            <Field label="Région">
              <Sel value={form.region} onChange={set("region")}>
                <option value="">Sélectionner</option>
                {["Adamaoua","Centre","Est","Extrême-Nord","Littoral","Nord","Nord-Ouest","Ouest","Sud","Sud-Ouest"].map(r=><option key={r}>{r}</option>)}
              </Sel>
            </Field>
            <Field label="Adresse complète">
              <Inp placeholder="Rue de l'Hôpital, Q. Bastos" value={form.adresse} onChange={set("adresse")}/>
            </Field>
          </div>

          <div style={{ padding:"10px 14px", background:"#FAEEDA", borderRadius:8, fontSize:12, color:"#0A1628", fontWeight:500, marginTop:4 }}>
            🚨 Contact d'urgence
          </div>
          <div style={grid2}>
            <Field label="Nom complet">
              <Inp placeholder="Marie Dupont" value={form.contactUrgenceNom} onChange={set("contactUrgenceNom")}/>
            </Field>
            <Field label="Lien de parenté">
              <Sel value={form.contactUrgenceLien} onChange={set("contactUrgenceLien")}>
                <option value="">Sélectionner</option>
                {["Époux/Épouse","Parent","Enfant","Frère/Sœur","Ami(e)","Autre"].map(l=><option key={l}>{l}</option>)}
              </Sel>
            </Field>
          </div>
          <div style={grid1}>
            <Field label="Téléphone du contact d'urgence">
              <Inp placeholder="+237 699 999 999" value={form.contactUrgenceTel} onChange={set("contactUrgenceTel")}/>
            </Field>
          </div>
        </div>
      )}

      {/* ══ ÉTAPE 3 — Informations médicales ══════════════════ */}
      {step === 3 && (
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          <div style={{ padding:"10px 14px", background:"#CCFBF1", borderRadius:8, fontSize:12, color:"#0A1628", fontWeight:500 }}>
            🩸 Données biologiques &amp; antécédents
          </div>
          <div style={grid2}>
            <Field label="Groupe sanguin" required error={errors.groupeSanguin}>
              <Sel value={form.groupeSanguin} onChange={set("groupeSanguin")} error={errors.groupeSanguin}>
                <option value="">Sélectionner</option>
                {GROUPES_SANGUINS.map(g=><option key={g}>{g}</option>)}
              </Sel>
            </Field>
            <Field label="Situation de handicap">
              <Sel value={form.handicap} onChange={set("handicap")}>
                <option value="non">Non</option>
                <option value="oui">Oui</option>
              </Sel>
            </Field>
          </div>
          <Field label="Allergies connues" full>
            <input className="form-input" placeholder="Ex: Pénicilline, Aspirine, Latex… (séparées par des virgules)" value={form.allergies} onChange={set("allergies")}/>
          </Field>
          <Field label="Antécédents médicaux" full>
            <textarea className="form-textarea" style={{ minHeight:72 }}
              placeholder="Ex: Diabète type 2, HTA, Asthme… (séparés par des virgules)"
              value={form.antecedents} onChange={set("antecedents")}/>
          </Field>
          <Field label="Traitements en cours" full>
            <input className="form-input" placeholder="Ex: Metformine 500mg, Amlodipine 5mg… (séparés par des virgules)" value={form.traitements} onChange={set("traitements")}/>
          </Field>

          <div style={{ padding:"10px 14px", background:"#FAEEDA", borderRadius:8, fontSize:12, color:"#0A1628", fontWeight:500, marginTop:4 }}>
            🛡️ Couverture médicale
          </div>
          <div style={grid2}>
            <Field label="Type d'assurance">
              <Sel value={form.assuranceType} onChange={set("assuranceType")}>
                <option value="">Sélectionner</option>
                {TYPES_ASSURANCE.map(t=><option key={t}>{t}</option>)}
              </Sel>
            </Field>
            <Field label="Compagnie d'assurance">
              <Inp placeholder="AXA, NSIA, SAAR…" value={form.assuranceCompagnie} onChange={set("assuranceCompagnie")}/>
            </Field>
          </div>
          <div style={grid1}>
            <Field label="N° de police / carte mutuelle">
              <Inp placeholder="POL-2024-XXXXX" value={form.assuranceNumero} onChange={set("assuranceNumero")}/>
            </Field>
          </div>
        </div>
      )}

      {/* ══ ÉTAPE 4 — Rendez-vous ══════════════════════════════ */}
      {step === 4 && (
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          <div style={grid2}>
            <Field label="Département" required error={errors.departement}>
              <Sel value={form.departement} onChange={e => { set("departement")(e); setForm(p=>({...p,pathologie:""})); }} error={errors.departement}>
                <option value="">Choisir un service</option>
                {Object.keys(PATHO_BY_DEPT).map(d=><option key={d}>{d}</option>)}
              </Sel>
            </Field>
            <Field label="Pathologie / Maladie" required error={errors.pathologie}>
              <Sel value={form.pathologie} onChange={set("pathologie")} error={errors.pathologie}>
                <option value="">Sélectionner</option>
                {(PATHO_BY_DEPT[form.departement]||[]).map(p=><option key={p}>{p}</option>)}
              </Sel>
            </Field>
          </div>
          <Field label="Motif de consultation" required error={errors.motif} full>
            <input className={`form-input${errors.motif?" error":""}`}
              placeholder="Décrivez brièvement votre motif de consultation…"
              value={form.motif} onChange={set("motif")}/>
          </Field>
          <div style={grid2}>
            <Field label="Date souhaitée" required error={errors.dateRdv}>
              <Inp type="date" value={form.dateRdv} onChange={set("dateRdv")} error={errors.dateRdv}
                min={new Date().toISOString().split("T")[0]}/>
            </Field>
            <Field label="Créneau horaire" required error={errors.creneauDebut}>
              <Sel value={form.creneauDebut} onChange={set("creneauDebut")} error={errors.creneauDebut}>
                <option value="">Choisir un créneau</option>
                {["07:00","07:30","08:00","08:30","09:00","09:30","10:00","10:30","11:00","11:30","14:00","14:30","15:00","15:30","16:00","16:30","17:00"].map(h=><option key={h}>{h}</option>)}
              </Sel>
            </Field>
          </div>
          <Field label="Type de consultation">
            <Sel value={form.typeConsultation} onChange={set("typeConsultation")}>
              <option>Présentiel</option>
              <option>Téléconsultation</option>
            </Sel>
          </Field>

          {/* Niveau d'urgence — sélection visuelle */}
          <div>
            <label style={{ display:"block", fontSize:13, fontWeight:500, color:"#0A1628", marginBottom:8 }}>
              Niveau d'urgence <span style={{ color:"#888780", fontWeight:400 }}>(aide à prioriser votre dossier)</span>
            </label>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:8 }}>
              {NIVEAUX_URGENCE.map(n => (
                <div key={n.val}
                  onClick={() => setForm(p=>({...p, niveauUrgence:n.val}))}
                  style={{
                    padding:"10px 8px", borderRadius:8, textAlign:"center", cursor:"pointer",
                    border:`2px solid ${form.niveauUrgence===n.val ? n.color : "#D3D1C7"}`,
                    background: form.niveauUrgence===n.val ? n.color+"18" : "transparent",
                    transition:"all 0.2s",
                  }}>
                  <div style={{ fontSize:12, fontWeight:600, color: form.niveauUrgence===n.val ? n.color : "#444441" }}>{n.label}</div>
                  <div style={{ fontSize:10, color:"#888780", marginTop:2 }}>{n.desc}</div>
                </div>
              ))}
            </div>
          </div>

          <Field label="Notes supplémentaires" full>
            <textarea className="form-textarea" style={{ minHeight:80 }}
              placeholder="Informations utiles pour le médecin, documents à apporter…"
              value={form.notesSupplementaires} onChange={set("notesSupplementaires")}/>
          </Field>
        </div>
      )}

      {/* ── Boutons de navigation ── */}
      <div style={{ display:"flex", gap:12, marginTop:24 }}>
        {step > 1 && (
          <button onClick={goBack}
            style={{ flex:1, padding:"13px", borderRadius:6, border:"1.5px solid #D3D1C7", background:"transparent", color:"#444441", fontSize:14, fontWeight:500, cursor:"pointer", fontFamily:"'DM Sans',sans-serif" }}>
            ← Retour
          </button>
        )}
        {step < 4 ? (
          <button className="form-submit" style={{ flex:2 }} onClick={goNext}>
            Étape suivante →
          </button>
        ) : (
          <button className="form-submit" style={{ flex:2 }} onClick={handleSubmit} disabled={loading}>
            {loading ? "Enregistrement en cours…" : "✓ Confirmer le rendez-vous"}
          </button>
        )}
      </div>

      <div className="form-note" style={{ marginTop:14 }}>
        <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>
        Données chiffrées — conformes à la réglementation camerounaise sur la santé numérique
      </div>
    </div>
  );
}

function FormSection() {
  return (
    <section className="form-section" id="form">
      <div className="form-inner">
        <div className="form-info">
          <span className="section-tag">Consultation</span>
          <h2 className="section-title">Réservez votre<br />rendez-vous</h2>
          <p className="section-sub">Disponible 24h/24 pour vos urgences médicales.</p>
          <div className="info-item"><div className="info-dot">📍</div>
            <div><div className="info-label">Adresse</div><div className="info-val">Av. Ahmadou Ahidjo, Yaoundé</div></div>
          </div>
          <div className="info-item"><div className="info-dot">📞</div>
            <div><div className="info-label">Téléphone</div><div className="info-val">+237 222 23 11 11</div></div>
          </div>
          <div className="info-item"><div className="info-dot">🕐</div>
            <div><div className="info-label">Horaires</div><div className="info-val">Lun – Sam : 07h – 20h<br />Urgences : 24h/24</div></div>
          </div>
          <div className="info-item"><div className="info-dot">✉️</div>
            <div><div className="info-label">Email</div><div className="info-val">contact@hopitalcmr.cm</div></div>
          </div>
        </div>
        <div className="form-card">
          <PatientForm />
        </div>
      </div>
    </section>
  );
}

// Composant affichant la liste des patients ayant pris rendez-vous avec actions
function PatientsTable() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null); // id en cours d'action
  const [error, setError] = useState("");

  // Exemple local si l'API n'est pas disponible
  const FALLBACK = [
    { id: "1", refNum: "RDV-A1B2C3", prenom: "Jean", nom: "Dupont", email: "jean.dupont@email.com", telephone: "+237612345678", departement: "Cardiologie", dateNaissance: "2026-05-12", motif: "Douleurs thoraciques", statut: "En attente" },
    { id: "2", refNum: "RDV-D4E5F6", prenom: "Amina", nom: "Ngono", email: "amina.ngono@mail.com", telephone: "+237699887766", departement: "Ophtalmologie", dateNaissance: "2026-05-14", motif: "Bilan de vue", statut: "Confirmé" },
    { id: "3", refNum: "RDV-G7H8I9", prenom: "Paul", nom: "Mbarga", email: "paul.mbarga@mail.com", telephone: "+237655443322", departement: "Orthopédie", dateNaissance: "2026-05-18", motif: "Douleur genou", statut: "Annulé" },
  ];

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await axios.get((process.env.REACT_APP_API_URL || "") + "/patients");
        if (!mounted) return;
        // s'attendre à un tableau d'objets
        console.log(res.data?.data);
        setPatients(Array.isArray(res.data?.data) ? res.data?.data : FALLBACK);
      } catch (err) {
        // fallback local si erreur / endpoint non disponible
        setPatients(FALLBACK);
        setError("Impossible de charger les données depuis le serveur. Affichage des données locales.");
      } finally {
        if (mounted) setLoading(false);
      }
    };
    load();
    return () => { mounted = false; };
  }, []);

  const updateLocal = (id, patch) => {
    setPatients((p) => p?.map((x) => (x._id === id ? { ...x, ...patch } : x)));
  };

  const handleConfirm = async (id) => {
    if (actionLoading) return;
    setActionLoading(id);
    try {
      // tentative d'appel API, si indisponible on simule localement
      await axios.patch((process.env.REACT_APP_API_URL || "") + `/patients/${id}`, { statut: "Confirmé" });
      updateLocal(id, { statut: "Confirmé" });
    } catch (err) {
      // simulation locale
      updateLocal(id, { statut: "Confirmé" });
    } finally {
      setActionLoading(null);
    }
  };

  const handleCancel = async (id) => {
    if (actionLoading) return;
    setActionLoading(id);
    try {
      await axios.patch((process.env.REACT_APP_API_URL || "") + `/cancelPatients/${id}`, { statut: "Annulé" });
      updateLocal(id, { statut: "Annulé" });
    } catch (err) {
      updateLocal(id, { statut: "Annulé" });
    } finally {
      setActionLoading(null);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Supprimer définitivement ce rendez-vous ?")) return;
    setActionLoading(id);
    try {
      await axios.delete((process.env.REACT_APP_API_URL || "") + `/deletePatients/${id}`);
      setPatients((p) => p.filter((x) => x._id !== id));
    } catch (err) {
      // suppression locale si API indisponible
      setPatients((p) => p.filter((x) => x._id !== id));
    } finally {
      setActionLoading(null);
    }
  };

  const fmtDate = (d) => {
    if (!d) return "-";
    try {
      const dt = new Date(d);
      return dt.toLocaleDateString();
    } catch {
      return d;
    }
  };

  return (
    <section className="services" id="appointments">
      <span className="section-tag">Rendez-vous</span>
      <h2 className="section-title">Patients ayant pris rendez-vous</h2>
      <p className="section-sub">Liste des demandes reçues. Utilisez les actions pour confirmer, annuler ou supprimer un rendez-vous.</p>

      <div style={{ overflowX: "auto", background: "var(--white)", padding: 20, borderRadius: 12, border: "1px solid var(--gray-100)", boxShadow: "var(--shadow-sm)" }}>
        {loading ? (
          <div style={{ padding: 18, textAlign: "center" }}>Chargement…</div>
        ) : (
          <>
            {error && <div style={{ marginBottom: 12, color: "var(--red)", textAlign: "center" }}>{error}</div>}
{(() => {
              const calcAge = (dob) => {
                if (!dob) return null;
                try {
                  const b = new Date(dob);
                  const diff = Date.now() - b.getTime();
                  const y = new Date(diff).getUTCFullYear() - 1970;
                  return y >= 0 ? y : null;
                } catch { return null; }
              };
              const normalized = (p) => {
                const id = p._id || p.id || p.refNum || p.referenceRDV || p.reference || p.ref || "unknown";
                const ref = p.dossierMedical.groupeSanguin || 'A+';
                const prenom = p.prenom || p.identite?.prenom || "";
                const nom = p.nom || p.identite?.nom || "";
                const fullname = (prenom + " " + nom).trim() || p.nomDisplay || p.nomComplet || "—";
                const dob = p.dateNaissance || p.identite?.dateNaissance || p.dob || p.dateNaissanceClient || "18";
                const age = calcAge(dob);
                const telephone = p.contact?.telephone || p.telephone || p.contact?.telephonePrincipal || p.telephonePrincipal || "—";
                const departement = p.rendezVous?.departement || p.departement || "—";
                const dateRdv = p.rendezVous?.dateRdv || p.dateRdv || p.date || "";
                const creneau = p.rendezVous?.creneauDebut || p.creneauDebut || p.creneau || "";
                const motif = p.rendezVous?.motif || p.motif || p.reason || "";
                const typeConsultation = p.rendezVous?.typeConsultation || p.typeConsultation || p.consultationType || "Présentiel";
                const niveauUrgence = (p.rendezVous?.niveauUrgence || p.niveauUrgence || p.urgence || "non").toString();
                const statut = p.rendezVous?.statut || p.statut || p.status || p.state || "En attente";
                const genre = p.identite?.genre || p.genre || "";
                return { id, ref, fullname, age, telephone, departement, dateRdv, creneau, motif, typeConsultation, niveauUrgence, statut, genre };
              };
              const rows = Array.isArray(patients) ? patients.map(normalized) : [];
              return (
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
                  <thead>
                    <tr style={{ textAlign: "left", borderBottom: "1px solid var(--gray-100)" }}>
                      <th style={{ padding: "12px 8px" }}>Patient</th>
                      <th style={{ padding: "12px 8px" }}>G.sanguin</th>
                      <th style={{ padding: "12px 8px" }}>Téléphone</th>
                      <th style={{ padding: "12px 8px" }}>Motif</th>
                      <th style={{ padding: "12px 8px" }}>Département</th>
                      <th style={{ padding: "12px 8px" }}>Date / Créneau</th>
                      <th style={{ padding: "12px 8px" }}>Mode</th>
                      <th style={{ padding: "12px 8px" }}>Urgence</th>
                      <th style={{ padding: "12px 8px" }}>Statut</th>
                      <th style={{ padding: "12px 8px" }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.length === 0 ? (
                      <tr><td colSpan={10} style={{ padding: 16, textAlign: "center" }}>Aucun rendez-vous trouvé.</td></tr>
                    ) : rows.map((r) => {
                      const st = (r.statut || "").toString().toLowerCase();
                      const bg = st.includes("urgent") ? "rgba(226,75,74,0.08)" : st.includes("confirm") || st.includes("confirmé") ? "rgba(13,148,136,0.12)" : "rgba(152,145,40,0.04)";
                      const color = st.includes("urgent") ? "var(--red)" : st.includes("confirm") || st.includes("confirmé") ? "var(--teal)" : "var(--navy)";
                      const urg = (r.niveauUrgence || "").toLowerCase();
                      const urgBg = urg === "urgent" ? "rgba(226,75,74,0.12)" : urg === "modere" ? "rgba(232,123,27,0.10)" : urg === "faible" ? "rgba(239,159,39,0.08)" : "rgba(13,148,136,0.06)";
                      const urgColor = urg === "urgent" ? "var(--red)" : urg === "modere" ? "var(--gold)" : urg === "faible" ? "var(--gold)" : "var(--teal)";
                      return (
                        <tr key={r.id} style={{ borderBottom: "1px solid var(--gray-100)" }}>
                          <td style={{ padding: "12px 8px" }}>
                            <div style={{ fontWeight:600 }}>{r.fullname}</div>
                            <div style={{ fontSize:12, color:"var(--gray-500)" }}>{r.genre ? r.genre : "—"}</div>
                          </td>
                          <td style={{ padding: "12px 8px", fontWeight: 600 }}>{r.ref}</td>
                          <td style={{ padding: "12px 8px" }}>{r.telephone || "—"}</td>
                          <td style={{ padding: "12px 8px", maxWidth: 260 }}>{r.motif ? (r.motif.length > 60 ? r.motif.slice(0,60) + "…" : r.motif) : "—"}</td>
                          <td style={{ padding: "12px 8px", color: "var(--teal)" }}>{r.departement}</td>
                          <td style={{ padding: "12px 8px" }}>{fmtDate(r.dateRdv)}{r.creneau ? ` • ${r.creneau}` : ""}</td>
                          <td style={{ padding: "12px 8px" }}>{r.typeConsultation || "Présentiel"}</td>
                          <td style={{ padding: "12px 8px" }}>
                            <span style={{ display:"inline-block", padding:"6px 10px", borderRadius:999, background: urgBg, color: urgColor, fontWeight:600 }}>
                              {r.niveauUrgence || "non"}
                            </span>
                          </td>
                          <td style={{ padding: "12px 8px" }}>
                            <span style={{
                              display: "inline-block",
                              padding: "6px 10px",
                              borderRadius: 999,
                              background: bg,
                              color
                            }}>{r.statut}</span>
                          </td>
                          <td style={{ padding: "12px 8px", display: "flex", gap: 8, alignItems: "center" }}>
                            <button className="btn-outline" onClick={() => handleCancel(r.id)} disabled={actionLoading && actionLoading !== r.id}>
                              {actionLoading === r.id && !(r.statut||"").toLowerCase().includes("annul") ? "…" : "Annuler"}
                            </button>
                            <button
                              onClick={() => handleDelete(r.id)}
                              disabled={actionLoading && actionLoading !== r.id}
                              style={{
                                padding: "14px 24px",
                                borderRadius: 8,
                                border: "none",
                                background: "var(--red)",
                                color: "white",
                                cursor: "pointer",
                                fontWeight: 600
                              }}
                            >
                              Supprimer
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              );
            })()}
          </>
        )}
      </div>
    </section>
  );
}
 
function Footer() {
  return (
    <>
      <div className="urgence">
        <span className="urgence-text">🚨 Urgences médicales disponibles 24h/24 —</span>
        <span className="urgence-num">Appelez le 15 ou le +237 222 23 11 00</span>
      </div>
      <footer className="footer">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="navbar-logo" style={{ marginBottom: 0 }}>
              <div className="logo-mark"><svg width="20" height="20" viewBox="0 0 20 20" fill="white"><path d="M10 2v6H4v4h6v6h4v-6h6V8h-6V2z"/></svg></div>
              <div><div className="logo-text">HôpitalCMR</div><div className="logo-sub">Centre Médical de Référence</div></div>
            </div>
            <p>Établissement hospitalier de référence au Cameroun depuis 1989. Certifié ISO 9001:2015.</p>
          </div>
          <div className="footer-col">
            <h4>Services</h4>
            {SERVICES.map(s => <span className="footer-link" key={s.name}>{s.name}</span>)}
          </div>
          <div className="footer-col">
            <h4>Hôpital</h4>
            <span className="footer-link">À propos</span>
            <span className="footer-link">Notre équipe</span>
            <span className="footer-link">Accréditations</span>
            <span className="footer-link">Carrières</span>
            <span className="footer-link">Actualités</span>
          </div>
          <div className="footer-col">
            <h4>Patients</h4>
            <span className="footer-link">Prendre RDV</span>
            <span className="footer-link">Dossier médical</span>
            <span className="footer-link">Assurances</span>
            <span className="footer-link">FAQ</span>
            <span className="footer-link">Contact</span>
          </div>
        </div>
        <div className="footer-bottom">
          <span className="footer-copy">© 2025 HôpitalCMR. Tous droits réservés.</span>
          <span className="footer-copy">Politique de confidentialité · Mentions légales</span>
        </div>
      </footer>
    </>
  );
}


/* ─────────────────────────────────────────────
   MOCK API  — simule GET /api/stats?dept=X&year=Y
   Remplacer fetchDeptStats() par un vrai fetch()
   vers votre backend REST ou GraphQL.
───────────────────────────────────────────── */
const MOCK_DB = {
  Cardiologie:       { maladies: ["Insuffisance cardiaque","Arythmie","Coronaropathie","HTA","AVC","Phlébite"],        counts: { 2022:[980,640,720,1100,430,290],  2023:[1120,710,840,1280,510,360],  2024:[1340,820,970,1490,620,410]  }, prise:[28,38,20,14], guerison:96 },
  Neurologie:        { maladies: ["Épilepsie","Migraine","Parkinson","Alzheimer","AVC","Sclérose en plaques"],         counts: { 2022:[540,870,310,190,460,120],   2023:[610,960,350,230,530,150],   2024:[700,1050,400,270,610,180]   }, prise:[35,32,18,15], guerison:94 },
  Dentisterie:       { maladies: ["Caries","Parodontite","Pulpite","Abcès","Malocclusion","Traumatisme"],              counts: { 2022:[1800,620,480,390,270,150],  2023:[2100,700,540,430,310,180],  2024:[2450,810,620,500,360,210]   }, prise:[10,68,8,14],  guerison:99 },
  Ophtalmologie:     { maladies: ["Cataracte","Glaucome","DMLA","Myopie","Conjonctivite","Rétinopathie"],              counts: { 2022:[730,490,310,1200,860,240],  2023:[840,560,370,1380,980,290],  2024:[970,640,430,1580,1100,340]  }, prise:[22,55,12,11], guerison:97 },
  Maternité:         { maladies: ["Grossesse normale","Prééclampsie","Diabète gesta.","Prématurité","Hémorragie","Infection"],counts:{ 2022:[2100,380,290,210,140,180], 2023:[2400,420,330,240,160,200], 2024:[2750,480,380,270,180,230]  }, prise:[40,25,30,5],  guerison:98 },
  Orthopédie:        { maladies: ["Fractures","Arthrose","Hernie discale","Entorse","Tendinite","Prothèse"],           counts: { 2022:[980,760,540,1100,830,210],  2023:[1120,870,620,1260,960,250], 2024:[1290,990,710,1440,1090,290] }, prise:[45,20,25,10], guerison:95 },
  "Médecine générale":{ maladies: ["Paludisme","Hypertension","Diabète type 2","Infections resp.","Fièvre typhoïde","Anémie"],counts:{ 2022:[3750,2900,2100,2200,980,1100], 2023:[4200,3300,2500,2500,1150,1280], 2024:[4820,3780,2950,2870,1340,1490] }, prise:[20,48,18,14], guerison:98 },
};

const DEPARTMENTS = Object.keys(MOCK_DB);
const PRISE_LABELS = ["Hospitalisés","Ambulatoires","Urgences","Consultations"];
const PALETTE_BAR  = ["#0D9488","#14B8A6","#1E3A5F","#EF9F27","#E24B4A","#5DCAA5"];
const PALETTE_PIE  = ["#0D9488","#14B8A6","#E24B4A","#EF9F27"];
const YEARS = ["2026", '2027'];


async function fetchDeptStats(dept, year) {
  try {
    const API_BASE = (process.env.REACT_APP_API_URL || "") + `/stats?dept=${encodeURIComponent(dept)}&year=${encodeURIComponent(year)}`;
    const res = await axios.get(API_BASE);
    if (!res?.data?.success || !res.data.data) throw new Error(res?.data?.message || "No data");

    const row = res.data.data;

    console.log(row)
    // Supporte plusieurs formats de réponse (MOCK_DB style ou agrégation Mongo)
    let maladiesNames = [];
    let patientsCounts = null;
    let total = row.totalPatients ?? null;

    if (row.counts && row.maladies && row.counts[year]) {
      // ancien format MOCK_DB: row.maladies (array of names), row.counts[year] (array of numbers)
      maladiesNames = row.maladies;
      patientsCounts = row.counts[year];
      if (total === null) total = patientsCounts.reduce((a, b) => a + b, 0);
    } else if (Array.isArray(row.maladies) && row.maladies.length && typeof row.maladies[0] === 'object') {
      // nouveau format Mongo: row.maladies = [{ maladie, count, part, ... }, ...]
      maladiesNames = row.maladies.map(m => m.maladie || m.nom || "Non renseigné");
      patientsCounts = row.maladies.map(m => m.count || 0);
      if (total === null) total = patientsCounts.reduce((a, b) => a + b, 0);
    } else if (Array.isArray(row.maladies) && typeof row.maladies[0] === 'string') {
      // fallback: maladies names only
      maladiesNames = row.maladies;
      patientsCounts = row.counts;
    }

    // prise en charge / taux de guérison si fournis
    const priseEnCharge = row.prise || row.priseEnCharge || null;
    const tauxGuerison = row.guerison ?? row.tauxGuerison ?? null;

    // tendance vs année précédente : essayer de calculer si on a les données
    let tendance = null;
    const prevYear = String(Number(year) - 1);

    if (row.counts && row.counts[prevYear]) {
      const prevTotal = row.counts[prevYear].reduce((a, b) => a + b, 0);
      tendance = prevTotal ? Math.round(((total - prevTotal) / prevTotal) * 100) : null;
    } else if (row.growth && typeof row.growth === 'object') {
      // growth may contain per-disease prev/now; sum prev and now
      const vals = Object.values(row.growth);
      const prevTotal = vals.reduce((s, v) => s + (v.prev || 0), 0);
      const nowTotal = vals.reduce((s, v) => s + (v.now || 0), 0);
      tendance = prevTotal ? Math.round(((nowTotal - prevTotal) / prevTotal) * 100) : null;
    } else if (Array.isArray(row.maladies) && row.maladies[0] && typeof row.maladies[0].prevYearCount !== 'undefined') {
      const prevTotal = row.maladies.reduce((s, m) => s + (m.prevYearCount || 0), 0);
      tendance = prevTotal ? Math.round(((total - prevTotal) / prevTotal) * 100) : null;
    }

    return {
      departement: dept,
      annee: String(year),
      maladies: maladiesNames || [],
      patients: patientsCounts || [],
      total,
      priseEnCharge: priseEnCharge || [],
      tauxGuerison,
      tendance,

    };
  } catch (err) {
    throw new Error(err.message || "Erreur lors de la récupération des statistiques");
  }
}


/* ── ApexCharts loader ── */
function useApexCharts() {
  const [ready, setReady] = useState(!!window.ApexCharts);
  useEffect(() => {
    if (window.ApexCharts) { setReady(true); return; }
    const s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/npm/apexcharts@3.49.0/dist/apexcharts.min.js";
    s.onload = () => setReady(true);
    document.head.appendChild(s);
  }, []);
  return ready;
}

/* ── Skeleton loader ── */
function Skeleton({ h = 300 }) {
  return (
    <div style={{ height: h, borderRadius: 10, background: "linear-gradient(90deg,#F1EFE8 25%,#e8e5dc 50%,#F1EFE8 75%)", backgroundSize:"200% 100%", animation:"shimmer 1.4s infinite" }}>
      <style>{`@keyframes shimmer{0%{background-position:200% 0}100%{background-position:-200% 0}}`}</style>
    </div>
  );
}

/* ── Bar chart : patients par maladie ── */
function BarChart({ maladies, patients, dept }) {
  const ref = useRef(null);
  const chartRef = useRef(null);
  const apex = useApexCharts();

  useEffect(() => {
    if (!apex || !ref.current || !maladies) return;
    if (chartRef.current) chartRef.current.destroy();
    chartRef.current = new window.ApexCharts(ref.current, {
      chart: { type:"bar", height:300, toolbar:{show:false}, fontFamily:"'DM Sans',sans-serif", animations:{enabled:true,speed:700,animateGradually:{enabled:true,delay:80}} },
      plotOptions: { bar:{borderRadius:6, columnWidth:"54%", distributed:true} },
      colors: PALETTE_BAR,
      series: [{ name:"Patients", data: patients }],
      xaxis: {
        categories: maladies,
        labels:{ style:{fontSize:"11px", colors: Array(maladies.length).fill("#888780")}, rotate:-32 },
        axisBorder:{show:false}, axisTicks:{show:false},
      },
      yaxis: { labels:{ style:{fontSize:"11px", colors:["#888780"]}, formatter: v => v>=1000?(v/1000).toFixed(1)+"k":v } },
      grid: { borderColor:"#F1EFE8", strokeDashArray:4 },
      dataLabels: { enabled:true, style:{fontSize:"10px", colors:["#fff"]}, formatter: v => v>=1000?(v/1000).toFixed(1)+"k":v, offsetY:-2 },
      legend: { show:false },
      tooltip: { theme:"light", y:{formatter: v => v?.toLocaleString("fr-FR")+" patients"}, style:{fontFamily:"'DM Sans',sans-serif"} },
    });
    chartRef.current.render();
    return () => { if(chartRef.current) chartRef.current.destroy(); };
  }, [apex, maladies, patients]);

  if (!apex || !maladies) return <Skeleton h={300}/>;
  return <div ref={ref}/>;
}

/* ── Donut chart : prise en charge ── */
function DonutChart({ data, total }) {
  const ref = useRef(null);
  const chartRef = useRef(null);
  const apex = useApexCharts();

  useEffect(() => {
    if (!apex || !ref.current || !data) return;
    if (chartRef.current) chartRef.current.destroy();
    chartRef.current = new window.ApexCharts(ref.current, {
      chart: { type:"donut", height:280, toolbar:{show:false}, fontFamily:"'DM Sans',sans-serif", animations:{speed:700} },
      series: data,
      labels: PRISE_LABELS,
      colors: PALETTE_PIE,
      plotOptions: { pie:{ donut:{ size:"66%", labels:{ show:true, total:{ show:true, label:"Total patients", fontSize:"11px", color:"#888780", fontFamily:"'DM Sans',sans-serif", formatter: () => total ? total?.toLocaleString("fr-FR") : "" } } } } },
      dataLabels: { enabled:false },
      legend: { position:"bottom", fontSize:"12px", fontFamily:"'DM Sans',sans-serif", itemMargin:{horizontal:6,vertical:3} },
      tooltip: { y:{formatter: v => v+"%"}, style:{fontFamily:"'DM Sans',sans-serif"} },
      stroke: { width:2, colors:["#F8F6F1"] },
    });
    chartRef.current.render();
    return () => { if(chartRef.current) chartRef.current.destroy(); };
  }, [apex, data, total]);

  if (!apex || !data) return <Skeleton h={280}/>;
  return <div ref={ref}/>;
}

/* ── Sparkline mini-trend ── */
function Sparkline({ series }) {
  const ref = useRef(null);
  const chartRef = useRef(null);
  const apex = useApexCharts();
  useEffect(() => {
    if (!apex || !ref.current || !series) return;
    if (chartRef.current) chartRef.current.destroy();
    chartRef.current = new window.ApexCharts(ref.current, {
      chart:{ type:"area", height:48, sparkline:{enabled:true}, animations:{speed:500} },
      series:[{data:series}],
      colors:["#0D9488"],
      fill:{ type:"gradient", gradient:{shadeIntensity:1, opacityFrom:0.35, opacityTo:0.02 }},
      stroke:{ width:2, curve:"smooth" },
      tooltip:{ enabled:false },
    });
    chartRef.current.render();
    return () => { if(chartRef.current) chartRef.current.destroy(); };
  }, [apex, series]);
  if (!apex || !series) return null;
  return <div ref={ref} style={{marginTop:4}}/>;
}

/* ── API status badge ── */
function ApiBadge({ status }) {
  const cfg = {
    loading: { color:"#EF9F27", dot:"#EF9F27", text:"Chargement API…" },
    success: { color:"#0D9488", dot:"#0D9488", text:"API connectée" },
    error:   { color:"#E24B4A", dot:"#E24B4A", text:"Erreur API" },
  }[status] || {};
  return (
    <div style={{display:"flex",alignItems:"center",gap:7,padding:"5px 13px",borderRadius:100,border:`1px solid ${cfg.color}33`,background:`${cfg.color}11`}}>
      <span style={{width:7,height:7,borderRadius:"50%",background:cfg.dot,display:"inline-block",animation:status==="loading"?"pulse 1.2s infinite":"none"}}/>
      <span style={{fontSize:11,fontWeight:500,color:cfg.color,fontFamily:"'DM Sans',sans-serif"}}>{cfg.text}</span>
      {status==="success" && <span style={{fontSize:11,color:"#888780",fontFamily:"'DM Sans',sans-serif"}}>GET /api/stats</span>}
    </div>
  );
}

/* ── Main StatsSection ── */
function StatsSection() {
  const [dept,    setDept]    = useState("Médecine générale");
  const [year,    setYear]    = useState("2024");
  const [data,    setData]    = useState(null);
  const [status,  setStatus]  = useState("idle"); /* idle | loading | success | error */
  const [errMsg,  setErrMsg]  = useState("");

  /* Fetch déclenché à chaque changement de dept ou year */
  useEffect(() => {
    setStatus("loading");
    setData(null);
    fetchDeptStats(dept, year)
      .then(res => { setData(res); setStatus("success"); })
      .catch(e  => { setErrMsg(e.message); setStatus("error"); });
  }, [dept, year]);

  /* Sparklines : évolution du total sur 3 ans */
  // const sparkSeries = data[dept]
  //   ? YEARS.map(y => data[dept].counts[y].reduce((a,b)=>a+b,0))
  //   : null;

  const kpis = data ? [
    { num: data.total?.toLocaleString("fr-FR"), lbl:"Total patients", trend: data.tendance !== null ? (data.tendance>0?`▲ +${data.tendance}%`:`▼ ${data.tendance}%`) : "—", dir: data.tendance>0?"up":"down" },
    { num: data.patients[0]?.toLocaleString("fr-FR")??"—", lbl: data.maladies[0]??"—", trend:"cas principal", dir:"up" },
    { num: `${data.tauxGuerison} %`, lbl:"Taux de guérison", trend:"▲ objectif 95%", dir:"up" },
    { num: data.priseEnCharge[1]+"%", lbl:"Ambulatoires", trend:"part dominante", dir:"up" },
  ] : Array(4).fill(null);

  return (
    <section className="stats-section" id="statistiques">

      {/* ── En-tête ── */}
      <div className="stats-header">
        <div>
          <span className="section-tag">Données cliniques</span>
          <h2 className="section-title">Patients par département<br />&amp; pathologie</h2>
          <p className="section-sub" style={{marginBottom:0,marginTop:8}}>
            Données récupérées via <code style={{background:"#F1EFE8",padding:"2px 7px",borderRadius:4,fontSize:12}}>GET /api/stats?dept=&amp;year=</code>
          </p>
        </div>
        <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:10}}>
          <ApiBadge status={status}/>
          <div style={{display:"flex",gap:8}}>
            {YEARS.map(y => (
              <button key={y} className={`stats-tab ${year===y?"active":""}`} onClick={()=>setYear(y)}>{y}</button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Sélecteur de département ── */}
      <div style={{display:"flex",gap:10,flexWrap:"wrap",marginBottom:32}}>
        {DEPARTMENTS.map(d => (
          <button key={d}
            onClick={()=>setDept(d)}
            style={{
              padding:"9px 18px", borderRadius:8, border:"1.5px solid",
              borderColor: dept===d ? "#0D9488":"#D3D1C7",
              background: dept===d ? "#CCFBF1":"transparent",
              color: dept===d ? "#0A1628":"#888780",
              fontSize:13, fontWeight: dept===d?600:400,
              fontFamily:"'DM Sans',sans-serif", cursor:"pointer",
              transition:"all 0.22s",
            }}>
            {d}
          </button>
        ))}
      </div>

      {/* ── KPI row ── */}
      <div className="kpi-row" style={{marginBottom:24}}>
        {kpis.map((k,i) => (
          <div className="kpi-box" key={i}>
            {k ? (
              <>
                <div className="kpi-num">{k.num}</div>
                <div className="kpi-lbl">{k.lbl}</div>
                {i===0 && k.spark && <Sparkline series={k.spark}/>}
                <div className={`kpi-trend ${k.dir}`} style={{marginTop:i===0?2:6}}>{k.trend}</div>
              </>
            ) : (
              <><Skeleton h={22}/><div style={{marginTop:8}}><Skeleton h={12}/></div></>
            )}
          </div>
        ))}
      </div>

      {/* ── Erreur ── */}
      {status==="error" && (
        <div style={{background:"#FCEBEB",border:"1px solid #F09595",borderRadius:10,padding:"16px 20px",marginBottom:24,color:"#A32D2D",fontSize:14,fontFamily:"'DM Sans',sans-serif"}}>
          ⚠️ Erreur lors du fetch : {errMsg}
        </div>
      )}

      {/* ── Charts ── */}
      <div className="charts-grid">
        <div className="chart-card">
          {/* breadcrumb API */}
          <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:6}}>
            <span style={{fontSize:11,color:"#888780",fontFamily:"monospace",background:"#F1EFE8",padding:"2px 8px",borderRadius:4}}>
              /api/stats?dept={encodeURIComponent(dept)}&amp;year={year}
            </span>
          </div>
          <div className="chart-card-title">Patients par pathologie — {dept} ({year})</div>
          <div className="chart-card-sub">
            {status==="loading" ? "Récupération des données en cours…"
             : data ? `${data.total?.toLocaleString("fr-FR")} patients · ${data.maladies.length} pathologies recensées`
             : ""}
          </div>
          {status==="loading"
            ? <Skeleton h={300}/>
            : <BarChart maladies={data?.maladies} patients={data?.patients} dept={dept}/>
          }
        </div>

        <div className="chart-card">
          <div className="chart-card-title">Répartition par prise en charge</div>
          <div className="chart-card-sub">
            {status==="loading" ? "Chargement…" : data ? `Département ${dept} · ${year}` : ""}
          </div>
          {status==="loading"
            ? <Skeleton h={280}/>
            : <DonutChart data={data?.priseEnCharge} total={data?.total}/>
          }

          {/* Légende détaillée */}
          {data && (
            <div style={{marginTop:16,display:"flex",flexDirection:"column",gap:8}}>
              {PRISE_LABELS.map((lbl,i) => (
                <div key={lbl} style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                  <div style={{display:"flex",alignItems:"center",gap:8}}>
                    <span style={{width:10,height:10,borderRadius:2,background:PALETTE_PIE[i],flexShrink:0,display:"inline-block"}}/>
                    <span style={{fontSize:13,color:"#444441",fontFamily:"'DM Sans',sans-serif"}}>{lbl}</span>
                  </div>
                  <div style={{display:"flex",alignItems:"center",gap:10}}>
                    <span style={{fontSize:12,color:"#888780",fontFamily:"'DM Sans',sans-serif"}}>
                      {Math.round(data.total * data.priseEnCharge[i] / 100).toLocaleString("fr-FR")} pts
                    </span>
                    <span style={{fontSize:12,fontWeight:600,color:PALETTE_PIE[i],fontFamily:"'DM Sans',sans-serif",minWidth:34,textAlign:"right"}}>
                      {data.priseEnCharge[i]}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── Source note ── */}
      <p style={{textAlign:"center",fontSize:11,color:"#888780",marginTop:24,fontFamily:"'DM Sans',sans-serif"}}>
        Source : Système d'information hospitalier HôpitalCMR — Mise à jour quotidienne via REST API
      </p>
    </section>
  );
}
/* ─────────────────────────────────────────────
   APP
───────────────────────────────────────────── */
export default function App() {
  const refs = {
    services: useRef(null),
    doctors: useRef(null),
    form: useRef(null),
  };
 
  const scrollTo = (key) => {
    const el = document.getElementById(key);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const [isUpdated, setIsUpdated] = useState(false);



  return (
    <>
      <style>{css}</style>
      <Navbar onScrollTo={scrollTo} />
      <Hero onCta={() => scrollTo("form")} />
      <Services />
      {/* <Doctors /> */}
      {/* <StatsSection /> */}
      <FormSection />
      <PatientsTable isUpdated={isUpdated} />
      <Footer />
    </>
  );
}