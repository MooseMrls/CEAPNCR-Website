import { useState, useEffect } from "react";
import "./VirtueSeriesPage.css";
import logo from "./images/logo.png";
import Navbar from "./Navbar";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import book01 from "./images/books/book_01.png";
import book02 from "./images/books/book_02.png";
import book03 from "./images/books/book_03.png";
import book04 from "./images/books/book_04.png";
import book05 from "./images/books/book_05.png";
import book06 from "./images/books/book_06.png";
import book07 from "./images/books/book_07.png";
import book08 from "./images/books/book_08.png";
import book09 from "./images/books/book_09.png";
import book10 from "./images/books/book_10.png";
import book11 from "./images/books/book_11.png";
import book12 from "./images/books/book_12.png";

gsap.registerPlugin(ScrollTrigger);

/* ─────────────────────────────────────────
   SVG ICONS
───────────────────────────────────────── */
const Icon = {
  BookOpen: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  ),
  Heart: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  ),
  ShieldCheck: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  ),
  GraduationCap: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </svg>
  ),
  Cross: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="2" x2="12" y2="22" />
      <line x1="5" y1="8" x2="19" y2="8" />
    </svg>
  ),
  ArrowLeft: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="19" y1="12" x2="5" y2="12" />
      <polyline points="12 19 5 12 12 5" />
    </svg>
  ),
  ChevronRight: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 18 15 12 9 6" />
    </svg>
  ),
  MapPin: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  Phone: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6.06 6.06l.91-.91a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21.73 16.92z" />
    </svg>
  ),
  Mail: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  ),
  Facebook: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  ),
  Youtube: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
    </svg>
  ),
  ExternalLink: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  ),
  Layers: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  ),
  Check: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  ),
};

/* ─────────────────────────────────────────
   BOOK DATA
───────────────────────────────────────── */
const BOOK_ITEMS = [
  { id: 1, grade: "Grade 1", series: "GMRC VIRTUE Series (RA 11476)", mainTitle: "INSPIRING GOOD MANNERS IN EVERYDAY LIFE", subTitle: "Good Manners Matters", category: "Elementary", color: "#e85244", image: book01 },
  { id: 2, grade: "Grade 2", series: "GMRC VIRTUE Series (RA 11476)", mainTitle: "INSPIRING GOOD MANNERS IN EVERYDAY LIFE", subTitle: "Good Manners for the Heart", category: "Elementary", color: "#28b5a2", image: book02 },
  { id: 3, grade: "Grade 3", series: "GMRC VIRTUE Series (RA 11476)", mainTitle: "INSPIRING GOOD MANNERS IN EVERYDAY LIFE", subTitle: "Good & Graceful Manners", category: "Elementary", color: "#f5a236", image: book03 },
  { id: 4, grade: "Grade 4", series: "GMRC VIRTUE Series (RA 11476)", mainTitle: "REINFORCING GOOD MANNERS IN EVERYDAY LIFE", subTitle: "Upright Conduct", category: "Elementary", color: "#ab62bd", image: book04 },
  { id: 5, grade: "Grade 5", series: "GMRC VIRTUE Series (RA 11476)", mainTitle: "REINFORCING GOOD MANNERS IN EVERYDAY LIFE", subTitle: "Holy & Sacred Conduct", category: "Elementary", color: "#74cc47", image: book05 },
  { id: 6, grade: "Grade 6", series: "GMRC VIRTUE Series (RA 11476)", mainTitle: "REINFORCING GOOD MANNERS IN EVERYDAY LIFE", subTitle: "Virtuous Behavior", category: "Elementary", color: "#e8588f", image: book06 },
  { id: 7, grade: "Grade 7", series: "VE VIRTUE Series (RA 11476)", mainTitle: "TREASURING VALUES EDUCATION IN EVERYDAY LIFE", subTitle: "Faithful Footprints", category: "Junior High School", color: "#3d7beb", image: book07 },
  { id: 8, grade: "Grade 8", series: "VE VIRTUE Series (RA 11476)", mainTitle: "TREASURING VALUES EDUCATION IN EVERYDAY LIFE", subTitle: "Loving God and Neighbor", category: "Junior High School", color: "#d9383a", image: book08 },
  { id: 9, grade: "Grade 9", series: "VE VIRTUE Series (RA 11476)", mainTitle: "UNFOLDING GOOD MANNERS IN EVERYDAY LIFE", subTitle: "Patriotic Involvement", category: "Junior High School", color: "#2ed193", image: book09 },
  { id: 10, grade: "Grade 10", series: "VE VIRTUE Series (RA 11476)", mainTitle: "UNFOLDING GOOD MANNERS IN EVERYDAY LIFE", subTitle: "Virtuous Decisions", category: "Junior High School", color: "#6b5ce7", image: book10 },
  { id: 11, grade: "Grade 11", series: "VE VIRTUE Series (RA 11476)", mainTitle: "EMPOWERING GOOD MANNERS IN EVERYDAY LIFE", subTitle: "Leading with Integrity", category: "Senior High School", color: "#ea6e49", image: book11 },
  { id: 12, grade: "Grade 12", series: "VE VIRTUE Series (RA 11476)", mainTitle: "EMPOWERING GOOD MANNERS IN EVERYDAY LIFE", subTitle: "Serving with Compassion", category: "Senior High School", color: "#18a599", image: book12 },
];

const PILLARS = [
  { icon: <Icon.ShieldCheck />, title: "Harmonized Curriculum", num: "01", description: "Seamlessly blends Good Manners and Right Conduct (GMRC) and Values Education (VE) directly with Christian Living Education (CLE)." },
  { icon: <Icon.Cross />, title: "Faith & Spiritual Growth", num: "02", description: "Strengthens learners' profound love for God and nurtures their active witness through liturgical and sacramental life." },
  { icon: <Icon.Heart />, title: "Holistic Character Shaping", num: "03", description: "Fosters ethical awareness, moral integrity, compassion, and authentic concern for neighbor, community, and the common good." },
  { icon: <Icon.GraduationCap />, title: "Empowering Mission Schools", num: "04", description: "Tailored specifically to elevate the pedagogical and spiritual landscape in Catholic mission schools across the National Capital Region." },
];

const CATEGORIES = ["All", "Elementary", "Junior High School", "Senior High School"];

const CATEGORY_META = {
  "Elementary": { label: "Elementary", grades: "Grades 1–6", count: 6 },
  "Junior High School": { label: "Junior High School", grades: "Grades 7–10", count: 4 },
  "Senior High School": { label: "Senior High School", grades: "Grades 11–12", count: 2 },
};

export default function VirtueSeriesPage({ onBack, onNavigate }) {
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });

    const raf = requestAnimationFrame(() => {
      ScrollTrigger.getAll().forEach((t) => t.kill());

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Hero entrance
        gsap.fromTo(".vs-hero__eyebrow", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out", delay: 0.15 });
        gsap.fromTo(".vs-hero__title", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", delay: 0.25 });
        gsap.fromTo(".vs-hero__sub", { y: 25, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: 0.45 });
        gsap.fromTo(".vs-hero__metrics", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: "power3.out", delay: 0.6 });
        gsap.fromTo(".vs-hero__showcase-stack", { y: 40, opacity: 0, scale: 0.94 }, { y: 0, opacity: 1, scale: 1, duration: 1, ease: "power3.out", delay: 0.35 });

        // Pillar stream items
        gsap.fromTo(".vs-pillar-item", { x: -30, opacity: 0 }, {
          x: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power2.out",
          scrollTrigger: { trigger: ".vs-pillars-stream", start: "top 85%" },
        });

        // Book cards
        gsap.fromTo(".vs-book-card", { y: 50, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.6, stagger: 0.06, ease: "power2.out",
          scrollTrigger: { trigger: ".vs-books-grid", start: "top 85%" },
        });

        // Section labels
        gsap.utils.toArray(".section-label").forEach((el) => {
          gsap.fromTo(el, { x: -25, opacity: 0 }, {
            x: 0, opacity: 1, duration: 0.5, ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 88%" },
          });
        });

        // Reveal items
        gsap.utils.toArray(".vs-reveal").forEach((el) => {
          gsap.fromTo(el, { y: 30, opacity: 0 }, {
            y: 0, opacity: 1, duration: 0.7, ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%" },
          });
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.utils.toArray(".vs-pillar-item,.vs-book-card,.vs-reveal,.vs-hero__showcase-stack").forEach((el) => {
          gsap.set(el, { opacity: 1, y: 0, x: 0, scale: 1 });
        });
      });

      return () => { mm.revert(); ScrollTrigger.getAll().forEach((t) => t.kill()); };
    });

    return () => { cancelAnimationFrame(raf); ScrollTrigger.getAll().forEach((t) => t.kill()); };
  }, []);

  const filteredBooks = BOOK_ITEMS.filter((b) => activeCategory === "All" || b.category === activeCategory);

  return (
    <div className="virtue-page">
      <Navbar activeLink="Virtue Series" onNavigate={onNavigate} />

      {/* ── HERO — Split layout with book showcase ── */}
      <header className="vs-hero">
        <div className="vs-hero__pattern" />
        <div className="vs-hero__orb vs-hero__orb--1" />
        <div className="vs-hero__orb vs-hero__orb--2" />
        <div className="vs-hero__orb vs-hero__orb--3" />

        <div className="vs-hero__inner">
          <div className="vs-hero__copy">


            <h1 className="vs-hero__title">
              CEAP NCR<br /><em>Virtue Series</em>
            </h1>

            <p className="vs-hero__sub">
              A comprehensive educational framework harmonizing Good Manners & Right Conduct (GMRC) and Values Education with Christian Living — shaping character, empowering mission schools, and deepening faith across Grades 1–12.
            </p>

       
          </div>

          <div className="vs-hero__showcase">
            <div className="vs-hero__showcase-stack">
              <div className="vs-hero__showcase-book vs-hero__showcase-book--back">
                <img src={book07} alt="Grade 7" loading="eager" />
              </div>
              <div className="vs-hero__showcase-book vs-hero__showcase-book--mid">
                <img src={book04} alt="Grade 4" loading="eager" />
              </div>
              <div className="vs-hero__showcase-book vs-hero__showcase-book--front">
                <img src={book01} alt="Grade 1" loading="eager" />
              </div>
            </div>
          </div>
        </div>

      </header>


      {/* ── ABOUT THE INITIATIVE (Pillars as editorial stream) ── */}
      <section className="about-section about-section--light vs-about-section">
        <div className="section-inner">
          <div className="vs-about-layout">
            <div className="vs-about-copy vs-reveal">
              <span className="section-label">About the Initiative</span>
              <h2 className="section-title">
                Transforming Character Through<br />Harmonized Faith & Values
              </h2>
              <p className="section-body">
                The <strong>CEAP NCR Virtue Series</strong> is a comprehensive educational benchmark designed by the Catholic Educational Association of the Philippines – National Capital Region. It seamlessly weaves Good Manners and Right Conduct (GMRC) and Values Education (VE) directly with Christian Living Education (CLE), raising pedagogical quality and character formation across member institutions.
              </p>
            </div>

            <div className="vs-pillars-stream">
              {PILLARS.map((pillar, idx) => (
                <div key={idx} className="vs-pillar-item">
                  <div className="vs-pillar-item__marker">
                    <span className="vs-pillar-item__num">{pillar.num}</span>
                    {idx < PILLARS.length - 1 && <div className="vs-pillar-item__line" />}
                  </div>
                  <div className="vs-pillar-item__body">
                    <h3 className="vs-pillar-item__title">{pillar.title}</h3>
                    <p className="vs-pillar-item__desc">{pillar.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* ── CURRICULUM COLLECTION ── */}
      <section className="vs-catalog-section" id="curriculum">
        <div className="vs-catalog-bg-accent" aria-hidden="true" />
        <div className="section-inner">
          <div className="vs-catalog-header vs-reveal">
            <div>
              <span className="section-label">Textbook Collection</span>
              <h2 className="section-title">Curriculum & Instructional Materials</h2>
              <p className="section-body">
                Explore the complete textbook modules developed specifically for each grade level, organized from Elementary through Senior High School.
              </p>
            </div>
          </div>

          {/* Category tabs */}
          <div className="vs-filter-row vs-reveal">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`vs-filter-chip${activeCategory === cat ? " vs-filter-chip--active" : ""}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat === "All" ? (
                  <>
                    <Icon.Layers />
                    <span>All Levels</span>
                    <span className="vs-filter-chip__count">12</span>
                  </>
                ) : (
                  <>
                    <span>{CATEGORY_META[cat].label}</span>
                    <span className="vs-filter-chip__count">{CATEGORY_META[cat].count}</span>
                  </>
                )}
              </button>
            ))}
          </div>

          {/* Active category info strip */}
          {/* {activeCategory !== "All" && (
            <div className="vs-category-strip vs-reveal">
              <div className="vs-category-strip__info">
                <strong>{activeCategory}</strong>
                <span>{CATEGORY_META[activeCategory].grades} · {CATEGORY_META[activeCategory].count} textbooks</span>
              </div>
            </div>
          )} */}

          {/* Books Grid */}
          <div className="vs-books-grid">
            {filteredBooks.map((book) => (
              <div key={book.id} className="vs-book-card">
                <div className="vs-book-card__cover">
                  <div className="vs-book-card__cover-bg" style={{ background: `linear-gradient(145deg, ${book.color}18 0%, var(--navy-dark) 50%)` }} />
                  <span className="vs-book-card__grade-tag" style={{ backgroundColor: book.color }}>
                    {book.grade}
                  </span>
                  <img
                    src={book.image}
                    alt={`${book.grade} - ${book.subTitle}`}
                    className="vs-book-card__img"
                    loading="lazy"
                  />
                </div>

                <div className="vs-book-card__info">
                  <div className="vs-book-card__category">{book.category}</div>
                  <h3 className="vs-book-card__title">{book.subTitle}</h3>
                  <p className="vs-book-card__main-title">{book.mainTitle}</p>
                  <div className="vs-book-card__series">
                    <Icon.BookOpen />
                    <span>{book.series}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── INSTITUTIONAL ADOPTION HIGHLIGHT ── */}
      <section className="vs-adopt-section">
        <div className="vs-adopt-section__glow" aria-hidden="true" />
        <div className="section-inner">
          <div className="vs-adopt-clean vs-reveal">
            <div className="vs-adopt-clean__copy">
    
              <h2 className="section-title vs-adopt-clean__title">
                Adopt the <em>Virtue Series</em> for Your School
              </h2>
              <p className="vs-adopt-clean__desc">
                Equip your educators and learners with a unified GMRC, Values Education, and Christian Living curriculum tailored for Catholic schools.
              </p>
            </div>

            <div className="vs-adopt-clean__aside">
              <div className="vs-adopt-clean__actions">
                <a
                  href="https://bit.ly/cnhwtof"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary vs-adopt-btn-primary"
                >
                  <span>Order Textbooks</span>
                  <Icon.ExternalLink />
                </a>
                <button
                  className="vs-adopt-btn-secondary"
                  onClick={() => onNavigate?.("Contact")}
                >
                  Inquire With CEAP NCR
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer>
        <div className="footer-inner">
          <div className="footer-top" style={{ gridTemplateColumns: "2fr 1fr 1.4fr" }}>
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

            <div className="footer-col">
              <h5>Quick Links</h5>
              <ul>
                {["Home", "About", "Events", "General Assembly", "Member Schools", "Virtue Series", "Contact"].map((l) => (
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
