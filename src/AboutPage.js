import { useEffect, useState } from "react";
import emailjs from "@emailjs/browser";
import "./AboutPage.css";
import logo from "./images/logo.png";
import glennImg from "./images/regional/glenn.png";
import kenImg from "./images/regional/ken.png";
import danielImg from "./images/regional/daniel.png";
import aileenImg from "./images/regional/aileen.png";
import christmarImg from "./images/regional/christmar.png";
import noelImg from "./images/regional/committee/noel.png";
import pingImg from "./images/regional/committee/ping.png";
import myreenImg from "./images/regional/committee/myreen.png";
import elmgayImg from "./images/regional/committee/elmgay.png";
import bryanImg from "./images/regional/committee/bryan.jpeg";
import virginiaImg from "./images/regional/committee/virginia.png";
import neilImg from "./images/regional/committee/neil.png";
import Navbar from "./Navbar";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ─────────────────────────────────────────
   SVG ICONS
───────────────────────────────────────── */
const Icon = {
  ArrowLeft: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
    </svg>
  ),
  Users: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  ),
  Award: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>
    </svg>
  ),
  BookOpen: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
    </svg>
  ),
  Star: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>
  ),
  ChevronRight: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 18 15 12 9 6"/>
    </svg>
  ),
  MapPin: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
    </svg>
  ),
  Phone: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6.06 6.06l.91-.91a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21.73 16.92z"/>
    </svg>
  ),
  Mail: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
    </svg>
  ),
  Send: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
    </svg>
  ),
  Facebook: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  ),
  Youtube: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/>
    </svg>
  ),
};

/* ─────────────────────────────────────────
   EMAILJS CREDENTIALS
───────────────────────────────────────── */
const EJ_SERVICE_ID          = "service_xnyzegr";
const EJ_PUBLIC_KEY          = "HECJM-eRsITMpWKj5";

const NAV_LINKS = ["Home", "About", "Events", "General Assembly", "Member Schools", "Contact"];

/* ─────────────────────────────────────────
   DATA
───────────────────────────────────────── */
const REGIONAL_COUNCIL = [
  {
    name: "Rev. Fr. Glenn William Z. Relucio, Ph.D.",
    position: "Regional Trustee",
    school: "MaPSA Antipolo Schools",
    role: "Superintendent",
    image: glennImg,
  },
  {
    name: "Rev. Fr. Kennedy A. Neral, Ph.D.",
    position: "Vice Regional Trustee",
    school: "KADSA",
    role: "Superintendent",
    image: kenImg,
  },
  {
    name: "Rev. Fr. Daniel L. Estacio",
    position: "Treasurer",
    school: "PaDSS",
    role: "Superintendent",
    image: danielImg,
  },
  {
    name: "Sr. Aileen U. Bonifacio, SPC",
    position: "Corporate Secretary",
    school: "St. Paul University QC",
    role: "Principal",
    image: aileenImg,
  },
  {
    name: "Rev. Fr. Christmar I. Daguno, LPT, RGC, PhD",
    position: "Trustee-at-Large",
    school: "MOPSS",
    role: "Superintendent",
    image: christmarImg,
  },
];

const COMMITTEES = [
  { name: "Administrative Services",        chair: "Dr. Noel C. Racho",          school: "Miriam College", image: noelImg },
  { name: "Advocacy",                       chair: "Mr. Edward Dunhill P. Chico", school: "Lourdes School Quezon City" },
  { name: "Basic Education",                chair: "Ms. Evangeline de Peralta",   school: "De La Salle Brothers, Inc. / De La Salle Santiago Zobel School" },
  { name: "Christian Formation",            chair: "Dr. Erickson S. Javier",      school: "Pasig Catholic College", image: pingImg },
  { name: "Guidance and Counseling",        chair: "Dr. Myreen P. Cleofe",        school: "University of Santo Tomas", image: myreenImg },
  { name: "Library",                        chair: "Ms. Rowena Cayanan",              school: "St. Paul University Manila" },
  { name: "Registrar",                      chair: "Ms. Vida Marie A. Pacquing",      school: "Assumption Antipolo, Inc." },
  { name: "Student Affairs",                chair: "Ms. Elmgay Valeriano",        school: "De La Salle University", image: elmgayImg },
  { name: "Student Leadership",             chair: "Mr. Bryan M. Gallos",         school: "Holy Child Catholic School", image: bryanImg },
  { name: "Tertiary Education",             chair: "Dr. Virginia R. Fornias",     school: "St. Scholastica's College, Manila", image: virginiaImg },
  { name: "Institute For Continuing Education", chair: "Mr. Neil O. Pariñas",    school: "De La Salle – College of St. Benilde", image: neilImg },
];

const PILLARS = [
  {
    icon: Icon.BookOpen,
    title: "Academic Excellence",
    desc: "Upholding the highest standards of Catholic education across all member institutions in Metro Manila.",
  },
  {
    icon: Icon.Users,
    title: "Collaborative Leadership",
    desc: "Uniting school administrators, educators, and communities in shared mission and governance.",
  },
  {
    icon: Icon.Award,
    title: "Faith Formation",
    desc: "Rooting every program and initiative in Gospel values, service, and authentic Christian witness.",
  },
  {
    icon: Icon.Star,
    title: "Servant Leadership",
    desc: "Forming future leaders who lead with humility, integrity, and deep concern for the common good.",
  },
];

/* ─────────────────────────────────────────
   COMPONENT
───────────────────────────────────────── */
export default function AboutPage({ onBack, onNavigate }) {


  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });

    const raf = requestAnimationFrame(() => {
      ScrollTrigger.getAll().forEach((t) => t.kill());

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Hero text
        gsap.fromTo(".about-hero__title",
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.2 }
        );
        gsap.fromTo(".about-hero__sub",
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", delay: 0.45 }
        );
        gsap.fromTo(".about-hero__badge",
          { scale: 0.8, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.7, ease: "back.out(1.5)", delay: 0.1 }
        );

        // Mission commitment stream items
        gsap.fromTo(".about-vm-stream-item",
          { x: 30, opacity: 0 },
          {
            x: 0, opacity: 1, duration: 0.65, stagger: 0.1, ease: "power2.out",
            scrollTrigger: { trigger: ".about-vm-commitments-stream", start: "top 86%" },
          }
        );

        // Capacity cards (matches council/committee card animation)
        gsap.fromTo(".about-capacity-card",
          { y: 40, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.65, stagger: 0.08, ease: "power2.out",
            scrollTrigger: { trigger: ".about-capacity-grid", start: "top 84%" },
          }
        );

        // Council cards
        gsap.fromTo(".council-card",
          { y: 40, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.65, stagger: 0.09, ease: "power2.out",
            scrollTrigger: { trigger: ".council-grid", start: "top 84%" },
          }
        );

        // Committee cards
        gsap.fromTo(".committee-card",
          { y: 40, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.65, stagger: 0.07, ease: "power2.out",
            scrollTrigger: { trigger: ".committee-grid", start: "top 84%" },
          }
        );

        // Section labels
        gsap.utils.toArray(".section-label").forEach((el) => {
          gsap.fromTo(el,
            { x: -30, opacity: 0 },
            {
              x: 0, opacity: 1, duration: 0.6, ease: "power2.out",
              scrollTrigger: { trigger: el, start: "top 88%" },
            }
          );
        });

        // Reveal generics
        gsap.utils.toArray(".reveal").forEach((el) => {
          gsap.fromTo(el,
            { y: 36, opacity: 0 },
            {
              y: 0, opacity: 1, duration: 0.8, ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 88%" },
            }
          );
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.utils.toArray(".about-vm-stream-item,.about-capacity-card,.council-card,.committee-card,.reveal").forEach((el) => {
          gsap.set(el, { opacity: 1, y: 0, x: 0, scale: 1 });
        });
      });

      return () => {
        mm.revert();
        ScrollTrigger.getAll().forEach((t) => t.kill());
      };
    });

    return () => {
      cancelAnimationFrame(raf);
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div className="about-page">
      {/* ── NAVBAR ─────────────────────────────── */}
      <Navbar activeLink="About" onNavigate={onNavigate} scrolled={false} />

      {/* ── HERO ───────────────────────────────── */}
      <header className="about-hero">
        <div className="about-hero__pattern" />
        <div className="about-hero__orb about-hero__orb--1" />
        <div className="about-hero__orb about-hero__orb--2" />

        <div className="about-hero__inner">
          <div className="about-hero__badge">
            <img src={logo} alt="CEAP NCR" className="about-hero__logo" />
          </div>
          <h1 className="about-hero__title">
            CEAP NCR<br />
            <em>Regional Council</em>
          </h1>
          <p className="about-hero__sub">
            Catholic Educational Association of the Philippines<br />
            National Capital Region
          </p>
        </div>
      </header>

      {/* ── VISION & MISSION (EDITORIAL MASTERPIECE) ── */}
      <section className="about-section about-section--light about-vm-section">
        <div className="section-inner">
          <div className="about-intro reveal">
            <span className="section-label">Identity &amp; Purpose</span>
            <h2 className="section-title">Our Vision &amp; <em>Mission</em></h2>
            <p className="section-body">
              The moral foundation and strategic roadmap steering Catholic educational excellence across the National Capital Region.
            </p>
          </div>

          <div className="about-vm-spread">
            {/* 1. VISION: Monumental Illuminated Proclamation */}
            <div className="about-vm-vision-panel reveal reveal-delay-1">
              <div className="about-vm-watermark-cross" aria-hidden="true">
                <svg viewBox="0 0 100 100" fill="none" stroke="currentColor">
                  <circle cx="50" cy="50" r="45" strokeWidth="0.8" strokeDasharray="2 3" />
                  <path d="M50 10v80M15 42h70" strokeWidth="1.2" />
                  <circle cx="50" cy="42" r="6" strokeWidth="0.8" />
                </svg>
              </div>

              <div className="about-vm-pill-tag">
                <span className="about-vm-pill-dot" />
                <span>The Vision</span>
              </div>

              <div className="about-vm-vision-body">
                <span className="about-vm-quote-icon" aria-hidden="true">“</span>
                <blockquote className="about-vm-vision-statement">
                  CEAP-NCR envisions a <strong>communion of Catholic educational institutions</strong> journeying together in faith, committed to the <strong>transformation of society</strong> rooted in Gospel values, promoting <strong>unity, cooperation, and the common good</strong>.
                </blockquote>
              </div>
            </div>

            {/* 2. MISSION: Flowing Commitment Pathway */}
            <div className="about-vm-mission-panel reveal reveal-delay-2">
              <div className="about-vm-mission-intro">
                <div className="about-vm-pill-tag about-vm-pill-tag--gold">
                  <span className="about-vm-pill-dot about-vm-pill-dot--gold" />
                  <span>The Mission</span>
                </div>
                <h3 className="about-vm-mission-callout">
                  In pursuit of its vision, <em>CEAP-NCR commits itself to:</em>
                </h3>
              </div>

              <div className="about-vm-commitments-stream">
                {/* Commitment 01 */}
                <div className="about-vm-stream-item">
                  <div className="about-vm-stream-marker">
                    <span className="about-vm-stream-number">01</span>
                    <div className="about-vm-stream-line" />
                  </div>
                  <div className="about-vm-stream-body">
                    <h4 className="about-vm-stream-heading">Societal Transformation</h4>
                    <p className="about-vm-stream-text">
                      Set clear directions for its member schools to actively participate in societal transformation.
                    </p>
                  </div>
                  <div className="about-vm-stream-icon" aria-hidden="true">
                    <Icon.Award />
                  </div>
                </div>

                {/* Commitment 02 */}
                <div className="about-vm-stream-item">
                  <div className="about-vm-stream-marker">
                    <span className="about-vm-stream-number">02</span>
                    <div className="about-vm-stream-line" />
                  </div>
                  <div className="about-vm-stream-body">
                    <h4 className="about-vm-stream-heading">Integral Evangelization</h4>
                    <p className="about-vm-stream-text">
                      Promote integral evangelization, nurturing faith and moral values in educational communities.
                    </p>
                  </div>
                  <div className="about-vm-stream-icon" aria-hidden="true">
                    <Icon.BookOpen />
                  </div>
                </div>

                {/* Commitment 03 */}
                <div className="about-vm-stream-item">
                  <div className="about-vm-stream-marker">
                    <span className="about-vm-stream-number">03</span>
                  </div>
                  <div className="about-vm-stream-body">
                    <h4 className="about-vm-stream-heading">Responsive Programs &amp; Services</h4>
                    <p className="about-vm-stream-text">
                      Initiate and provide relevant and responsive programs and services that address contemporary educational and social needs.
                    </p>
                  </div>
                  <div className="about-vm-stream-icon" aria-hidden="true">
                    <Icon.Users />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ORGANIZATIONAL CAPACITY ──────────────── */}
      <section className="about-section about-section--alt about-capacity-section">
        <div className="section-inner">
          <div className="about-capacity-header reveal">
            <span className="section-label">Institutional Strength</span>
            <h2 className="section-title">Organizational Capacity</h2>
            <p className="about-capacity-lead">
              CEAP NCR continues to demonstrate strong institutional capacity through its established governance structure, active committee system, and consistent delivery of high-impact programs. With 185 member schools, the organization fosters collaboration, innovation, and mission-driven education across the region.
            </p>
          </div>

          <div className="about-capacity-subhead reveal reveal-delay-1">
            <h3 className="about-capacity-subtitle">Key Indicators of Organizational Capacity</h3>
          </div>

          <div className="about-capacity-grid">
            <div className="about-capacity-card">
              <div className="about-capacity-icon">
                <Icon.Users />
              </div>
              <h4 className="about-capacity-title">Collaborative Network</h4>
              <p className="about-capacity-desc">
                CEAP NCR brings together schools from various dioceses, enabling resource-sharing and unified advocacy efforts.
              </p>
            </div>

            <div className="about-capacity-card">
              <div className="about-capacity-icon">
                <Icon.BookOpen />
              </div>
              <h4 className="about-capacity-title">Committee-Led Initiatives</h4>
              <p className="about-capacity-desc">
                The region is supported by functional committees (e.g., Guidance and Counseling, Student Affairs, Administrative Services) that implement targeted programs.
              </p>
            </div>

            <div className="about-capacity-card">
              <div className="about-capacity-icon">
                <Icon.Award />
              </div>
              <h4 className="about-capacity-title">Logistical Competence</h4>
              <p className="about-capacity-desc">
                Programs are hosted in reputable venues such as UST, Miriam College, La Salle Greenhills, Lourdes School of Mandaluyong, St. Paul University QC, and San Felipe Neri Parochial School, indicating strong institutional partnerships and event planning ability.
              </p>
            </div>

            <div className="about-capacity-card">
              <div className="about-capacity-icon">
                <Icon.Star />
              </div>
              <h4 className="about-capacity-title">Holistic Approach</h4>
              <p className="about-capacity-desc">
                CEAP NCR addresses both administrative and pedagogical concerns—from retirement preparation to values integration in the curriculum.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── REGIONAL COUNCIL ───────────────────── */}
      <section className="about-section about-section--dark">
        <div className="section-inner">
          <div className="reveal">
            <span className="section-label section-label--light">Leadership</span>
            <h2 className="section-title section-title--light">Regional Council</h2>
            <p className="section-body" style={{ color: "rgba(255,255,255,0.65)", marginBottom: "3rem" }}>
              The CEAP NCR Regional Council is composed of distinguished Catholic educators and 
              religious leaders guiding the region's educational mission.
            </p>
          </div>

          <div className="council-grid">
            {REGIONAL_COUNCIL.map((member) => (
              <div key={member.name} className="council-card">
                <div className="council-card__position-badge">
                  {member.position}
                </div>
                <div className="council-card__avatar" style={{ overflow: "hidden" }}>
                  <img src={member.image} alt={member.name} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: member.imagePosition || "center 20%" }} />
                </div>
                <h3 className="council-card__name">{member.name}</h3>
                <p className="council-card__role">{member.role}</p>
                <p className="council-card__school">{member.school}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── COMMITTEES ─────────────────────────── */}
      <section className="about-section about-section--light">
        <div className="section-inner">
          <div className="reveal">
            <span className="section-label">Structure</span>
            <h2 className="section-title">Standing Committees</h2>
            <p className="section-body" style={{ marginBottom: "2.5rem" }}>
              Each committee is chaired by a dedicated educator from a member school, overseeing 
              a specific area of Catholic education in the NCR.
            </p>
          </div>

          <div className="committee-grid">
            {COMMITTEES.map((c, i) => (
              <div key={c.name} className="committee-card" style={{ animationDelay: `${i * 0.04}s` }}>
                <div className="committee-card__badge">{c.name}</div>
                <div className="committee-card__avatar" style={{ overflow: "hidden", padding: c.image ? 0 : undefined }}>
                  {c.image ? (
                    <img src={c.image} alt={c.chair} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 20%" }} />
                  ) : (
                    c.chair.split(" ").filter(w => /^[A-Z]/.test(w) && w.length > 1).slice(0, 2).map(w => w[0]).join("")
                  )}
                </div>
                <h3 className="committee-card__name">{c.chair}</h3>
                <p className="committee-card__label">Committee Chair</p>
                <p className="committee-card__school">{c.school}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────── */}
      <footer>
        <div className="footer-inner">

          <div className="footer-top" style={{ gridTemplateColumns: "2fr 1fr 1.4fr" }}>

            {/* Brand */}
            <div className="footer-brand">
              <div className="footer-brand__logo">
                <img src={logo} alt="CEAP NCR Logo" className="footer-logo-img" />
                <div>
                  <div className="footer-logo-name">CEAP NCR</div>
                  <div className="footer-logo-sub">Catholic Educational Association</div>
                </div>
              </div>
              <p>
                Championing Catholic education in the National Capital Region since 1941 — uniting
                schools in faith, service, and academic excellence.
              </p>
              <div className="footer-socials">
                {[
                  { Icon: Icon.Facebook, label: "Facebook", href: "https://www.facebook.com/ceapncrPH" },
                  { Icon: Icon.Youtube, label: "YouTube", href: "https://www.youtube.com/@ceapncrph6072" },
                ].map(({ Icon: I, label, href }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="footer-social-btn" aria-label={label}>
                    <I />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer-col">
              <h5>Quick Links</h5>
              <ul>
                {NAV_LINKS.map((l) => (
                  <li key={l}>
                    <button
                      className="footer-bottom-link"
                      style={{ fontSize: "0.85rem", color: "rgba(255, 255, 255, 0.5)", padding: 0, background: "none", border: "none", cursor: "pointer", textAlign: "left" }}
                      onClick={() => onNavigate?.(l)}
                    >
                      {l}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="footer-col">
              <h5>Contact Us</h5>
              <ul className="footer-contact-list">
                <li>
                  <span className="footer-contact-icon"><Icon.MapPin /></span>
                  <span>6th Flr. St. John Building 1521 Paz St.<br />Paco, Manila 1007</span>
                </li>
                <li>
                  <span className="footer-contact-icon"><Icon.Phone /></span>
                  <span>(02) 8 564-3712 to 13</span>
                </li>
                <li>
                  <span className="footer-contact-icon"><Icon.Mail /></span>
                  <span>info@ceapncr.org.ph</span>
                </li>
              </ul>
            </div>

          </div>

          <div className="footer-bottom">
            <p>Powered by: <a href="https://sean-m.vercel.app" target="_blank" rel="noopener noreferrer" className="footer-dev-link">CEAP NCR · Sean Morales</a></p>
            <p>© 2026 Catholic Educational Association of the Philippines – National Capital Region. All Rights Reserved.</p>
            <p>
              <button className="footer-bottom-link" onClick={() => {}}>Privacy Policy</button>
              {" · "}
              <button className="footer-bottom-link" onClick={() => {}}>Terms of Use</button>
              {" · "}
              <button className="footer-bottom-link" onClick={() => {}}>Sitemap</button>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}