import axios from "axios";
import { useState, useEffect, useRef } from "react";
import { FaHeartbeat, FaBrain, FaTooth, FaEye, FaBaby, FaBone } from "react-icons/fa";
 
/* ─────────────────────────────────────────────
   DESIGN TOKENS
───────────────────────────────────────────── */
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
    --font-display: 'Outfit', Onest, serif;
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
   PATIENT FORM
───────────────────────────────────────────── */
const INIT = {
  prenom: "", nom: "", email: "", telephone: "",
  dateNaissance: "", genre: "", departement: "",
  motif: "", dateNaissance: "", urgence: "non",
  message: "",
};
 
function validate(f) {
  const e = {};
  if (!f.prenom.trim()) e.prenom = "Prénom requis";
  if (!f.nom.trim()) e.nom = "Nom requis";
  if (!f.email.includes("@")) e.email = "Email invalide";
  if (f.telephone.replace(/\D/g, "").length < 9) e.telephone = "Numéro invalide";
  if (!f.dateNaissance) e.dateNaissance = "Date requise";
  if (!f.departement) e.departement = "Sélectionnez un département";
  if (!f.motif.trim()) e.motif = "Motif requis";
  if (!f.dateNaissance) e.dateNaissance = "Date requise";
  return e;
}
 
function PatientForm() {
  const [form, setForm] = useState(INIT);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [refNum] = useState(() => "RDV-" + Math.random().toString(36).substring(2, 8).toUpperCase());
 
  const set = (k) => (e) => setForm((p) => ({ ...p, [k]: e.target.value }));
 
  const handleSubmit = async () => {
    const e = validate(form);
    setErrors(e);
    if (Object.keys(e).length) return;
    setLoading(true);

    //axios post request to backend
    try {
      await axios.post(process.env.REACT_APP_API_URL + "/createPatients", { ...form, refNum });
        // Handle success (e.g., show a success message)
      setLoading(false);
      setSubmitted(true);
    } catch (error) {
      console.error("Error submitting form:", error);
      setLoading(false);
      setErrors({ submit: "Une erreur est survenue. Veuillez réessayer plus tard." });
      setSubmitted(false);
    }

    
  };
 
  if (submitted) return (
    <div className="success-box">
      <div className="success-icon">✅</div>
      <div className="success-title">Rendez-vous confirmé !</div>
      <p className="success-msg">
        Merci {form.prenom}. Votre demande de rendez-vous a bien été enregistrée.<br />
        Un email de confirmation vous sera envoyé à <strong>{form.email}</strong>.
      </p>
      <div className="success-ref">{refNum}</div>
      <button className="form-submit" style={{ maxWidth: 260, margin: "0 auto" }}
        onClick={() => { setForm(INIT); setSubmitted(false); }}>
        Nouvelle demande
      </button>
    </div>
  );
 
  const Field = ({ id, label, required, error, children }) => (
    <div className="form-group" style={id === "message" ? { gridColumn: "1/-1" } : {}}>
      <label className="form-label" htmlFor={id}>
        {label}{required && <span className="required">*</span>}
      </label>
      {children}
      {error && <div className="error-msg">{error}</div>}
    </div>
  );
 
  return (
    <div>
      <div className="form-title">Demande de rendez-vous</div>
      <div className="form-sub">Remplissez ce formulaire — notre équipe vous contactera sous 24h.</div>
 
      <div className="form-row">
        <Field id="prenom" label="Prénom" required error={errors.prenom}>
          <input id="prenom" className={`form-input ${errors.prenom ? "error" : ""}`}
            placeholder="Jean" value={form.prenom} onChange={set("prenom")} />
        </Field>
        <Field id="nom" label="Nom" required error={errors.nom}>
          <input id="nom" className={`form-input ${errors.nom ? "error" : ""}`}
            placeholder="Dupont" value={form.nom} onChange={set("nom")} />
        </Field>
        <Field id="email" label="Email" required error={errors.email}>
          <input id="email" type="email" className={`form-input ${errors.email ? "error" : ""}`}
            placeholder="jean.dupont@email.com" value={form.email} onChange={set("email")} />
        </Field>
        <Field id="telephone" label="Téléphone" required error={errors.telephone}>
          <input id="telephone" className={`form-input ${errors.telephone ? "error" : ""}`}
            placeholder="+237 6XX XXX XXX" value={form.telephone} onChange={set("telephone")} />
        </Field>
        <Field id="dateNaissance" label="Date de naissance" required error={errors.dateNaissance}>
          <input id="dateNaissance" type="date" className={`form-input ${errors.dateNaissance ? "error" : ""}`}
            value={form.dateNaissance} onChange={set("dateNaissance")} />
        </Field>
        <Field id="genre" label="Genre" error={errors.genre}>
          <select id="genre" className="form-select" value={form.genre} onChange={set("genre")}>
            <option value="">Sélectionner</option>
            <option>Homme</option>
            <option>Femme</option>
            <option>Autre</option>
          </select>
        </Field>
        <Field id="departement" label="Département" required error={errors.departement}>
          <select id="departement" className={`form-select ${errors.departement ? "error" : ""}`}
            value={form.departement} onChange={set("departement")}>
            <option value="">Choisir un service</option>
            {SERVICES.map((s) => <option key={s.name}>{s.name}</option>)}
            <option>Médecine générale</option>
          </select>
        </Field>
        <Field id="dateNaissance" label="Date souhaitée" required error={errors.dateNaissance}>
          <input id="dateNaissance" type="date" className={`form-input ${errors.dateNaissance ? "error" : ""}`}
            value={form.dateNaissance} onChange={set("dateNaissance")}
            min={new Date().toISOString().split("T")[0]} />
        </Field>
        <Field id="motif" label="Motif de consultation" required error={errors.motif}>
          <input id="motif" className={`form-input ${errors.motif ? "error" : ""}`}
            placeholder="Ex: douleurs thoraciques, bilan de santé…"
            value={form.motif} onChange={set("motif")} />
        </Field>
        <Field id="urgence" label="Niveau d'urgence" error={errors.urgence}>
          <select id="urgence" className="form-select" value={form.urgence} onChange={set("urgence")}>
            <option value="non">Non urgent</option>
            <option value="faible">Faible</option>
            <option value="modere">Modéré</option>
            <option value="urgent">Urgent</option>
          </select>
        </Field>
        <Field id="message" label="Informations complémentaires" error={errors.message}>
          <textarea id="message" className="form-textarea"
            placeholder="Antécédents médicaux, allergies, traitements en cours…"
            value={form.message} onChange={set("message")} />
        </Field>
      </div>
 
      <button className="form-submit" onClick={handleSubmit} disabled={loading}>
        {loading ? "Envoi en cours…" : "Confirmer la demande de rendez-vous →"}
      </button>
      <div className="form-note">
        <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>
        Vos données sont protégées et traitées en toute confidentialité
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
    setPatients((p) => p?.map((x) => (x.id === id ? { ...x, ...patch } : x)));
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
      await axios.patch((process.env.REACT_APP_API_URL || "") + `/patients/${id}`, { statut: "Annulé" });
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
      await axios.delete((process.env.REACT_APP_API_URL || "") + `/patients/${id}`);
      setPatients((p) => p.filter((x) => x.id !== id));
    } catch (err) {
      // suppression locale si API indisponible
      setPatients((p) => p.filter((x) => x.id !== id));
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
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
              <thead>
                <tr style={{ textAlign: "left", borderBottom: "1px solid var(--gray-100)" }}>
                  <th style={{ padding: "12px 8px" }}>Réf</th>
                  <th style={{ padding: "12px 8px" }}>Nom</th>
                  <th style={{ padding: "12px 8px" }}>Email</th>
                  <th style={{ padding: "12px 8px" }}>Téléphone</th>
                  <th style={{ padding: "12px 8px" }}>Département</th>
                  <th style={{ padding: "12px 8px" }}>Date RDV</th>
                  <th style={{ padding: "12px 8px" }}>Statut</th>
                  <th style={{ padding: "12px 8px" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {patients?.length === 0 ? (
                  <tr><td colSpan={8} style={{ padding: 16, textAlign: "center" }}>Aucun rendez-vous trouvé.</td></tr>
                ) : patients?.map((p) => (
                  <tr key={p.id || p.refNum} style={{ borderBottom: "1px solid var(--gray-100)" }}>
                    <td style={{ padding: "12px 8px", fontWeight: 600 }}>{p.refNum}</td>
                    <td style={{ padding: "12px 8px" }}>{p.prenom} {p.nom}</td>
                    <td style={{ padding: "12px 8px", color: "var(--gray-700)" }}>{p.email}</td>
                    <td style={{ padding: "12px 8px" }}>{p.telephone}</td>
                    <td style={{ padding: "12px 8px", color: "var(--teal)" }}>{p.departement}</td>
                    <td style={{ padding: "12px 8px" }}>{fmtDate(p.dateNaissance)}</td>
                    <td style={{ padding: "12px 8px" }}>
                      <span style={{
                        display: "inline-block",
                        padding: "6px 10px",
                        borderRadius: 999,
                        background: p.statut === "Confirmé" ? "rgba(13,148,136,0.12)" : p.statut === "Annulé" ? "rgba(226,75,74,0.08)" : "rgba(152, 145, 40, 0.04)",
                        color: p.statut === "Confirmé" ? "var(--teal)" : p.statut === "Annulé" ? "var(--red)" : "var(--navy)"
                      }}>{p.statut}</span>
                    </td>
                    <td style={{ padding: "12px 8px", display: "flex", gap: 8, alignItems: "center" }}>
                      {/* <button className="btn-primary" onClick={() => handleConfirm(p.id || p.refNum)} disabled={actionLoading && actionLoading !== (p.id || p.refNum)}>
                        {actionLoading === (p.id || p.refNum) && p.statut !== "Confirmé" ? "…" : "Confirmer"}
                      </button>
                      <button className="btn-outline" onClick={() => handleCancel(p.id || p.refNum)} disabled={actionLoading && actionLoading !== (p.id || p.refNum)}>
                        {actionLoading === (p.id || p.refNum) && p.statut !== "Annulé" ? "…" : "Annuler"}
                      </button>
                      <button
                        onClick={() => handleDelete(p.id || p.refNum)}
                        disabled={actionLoading && actionLoading !== (p.id || p.refNum)}
                        style={{
                          padding: "10px 12px",
                          borderRadius: 8,
                          border: "none",
                          background: "var(--red)",
                          color: "white",
                          cursor: "pointer",
                          fontWeight: 600
                        }}
                      >
                        Supprimer
                      </button> */}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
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
 
  return (
    <>
      <style>{css}</style>
      <Navbar onScrollTo={scrollTo} />
      <Hero onCta={() => scrollTo("form")} />
      <Services />
      {/* <Doctors /> */}
      <FormSection />
      <PatientsTable />
      <Footer />
    </>
  );
}