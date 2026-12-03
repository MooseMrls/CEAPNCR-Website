import { useState, useEffect, useRef } from "react";
import "./GeneralAssemblyPage.css";
import logo from "./images/logo.png";
import ga1 from "./images/ga25/ga1.jpg";
import ga2 from "./images/ga25/ga2.jpg";
import ga3 from "./images/ga25/ga3.jpg";
import ga4 from "./images/ga25/ga4.jpg";
import ga5 from "./images/ga25/ga5.jpg";
import ga6 from "./images/ga25/ga6.jpg";
import ga7 from "./images/ga25/ga7.jpg";
import ga8 from "./images/ga25/ga8.jpg";
import ga9 from "./images/ga25/ga9.jpg";
import ga10 from "./images/ga25/ga10.jpg";
import ga11 from "./images/ga25/ga11.jpg";
import ga12 from "./images/ga25/ga12.jpg";
import ga26_1 from "./images/ga26/ga26_1.jpg";
import ga26_2 from "./images/ga26/ga26_2.jpg";
import ga26_3 from "./images/ga26/ga26_3.jpg";
import ga26_4 from "./images/ga26/ga26_4.jpg";
import ga26_5 from "./images/ga26/ga26_5.jpg";
import ga26_6 from "./images/ga26/ga26_6.jpg";
import ga26_7 from "./images/ga26/ga26_7.jpg";
import ga26_8 from "./images/ga26/ga26_8.jpg";
import ga26_9 from "./images/ga26/ga26_9.jpg";
import ga26_10 from "./images/ga26/ga26_10.jpg";
import ga26_11 from "./images/ga26/ga26_11.jpg";
import ga26_12 from "./images/ga26/ga26_12.jpg";
import Navbar from "./Navbar";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
gsap.config({ force3D: true });

/* ─── ICONS ─────────────────────────────── */
const Icon = {
  ArrowLeft: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
    </svg>
  ),
  Calendar: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/>
      <line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
    </svg>
  ),
  MapPin: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
    </svg>
  ),
  Users: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  ),
  Play: () => (
    <svg viewBox="0 0 24 24" fill="white" stroke="white" strokeWidth="1.5" strokeLinejoin="round">
      <polygon points="9 6 18 12 9 18" />
    </svg>
  ),
  Facebook: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  ),
  ExternalLink: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
      <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
    </svg>
  ),
  ChevronRight: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 18 15 12 9 6"/>
    </svg>
  ),
  Star: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" stroke="none">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>
  ),
  Clock: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
    </svg>
  ),
  X: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
    </svg>
  ),
  ChevronLeft: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="15 18 9 12 15 6"/>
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
  Youtube: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/>
    </svg>
  ),
  Send: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
    </svg>
  ),
  Camera: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
      <circle cx="12" cy="13" r="4"/>
    </svg>
  ),
};

const NAV_LINKS = ["Home", "About", "Member Schools", "Events", "General Assembly", "Contact"];

/* ─── DATA ───────────────────────────────── */
const PROGRAM_DAYS = [
  {
    day: "Day 1",
    date: "July 29, 2025 (Tuesday)",
    theme: "Embracing the Jubilee Call",
    subTheme: "Renewal & Dialogue",
    color: "#1a1f6e",
    sessions: [
      { time: "7:00 – 8:00 AM",  title: "Registration",                          desc: "" },
      { time: "8:00 – 9:00 AM",  title: "Eucharistic Celebration",               desc: "Presided by Fr. Glenn William Z. Relucio, Ph.D., Regional Trustee, CEAP NCR." },
      { time: "9:00 – 9:30 AM",  title: "Health Break (AM)",                     desc: "" },
      { time: "9:15 – 9:30 AM",  title: "Product Presentation 1",                desc: "Quipper" },
      { time: "9:30 AM",         title: "Opening Ceremonies",                     desc: "National Anthem & CEAP Hymn · Welcome Remarks (Fr. Louie R. Coronel, O.P., EHL – Secretary General, UST) · Recap of CNGA2024 (Dr. Leo B. Galve) · Perspective Setting (Fr. Kennedy A. Neral, Ph.D.) · Presentation of Participants (Fr. Emilio A. Ascano, LRMS)" },
      { time: "10:00 AM",        title: "Inspirational Message from the CEAP President", desc: "Fr. Karel S. San Juan, SJ, President, CEAP" },
      { time: "10:15 AM",        title: "CEAP Executive Director's Report",       desc: "Mr. Narcy Ador Dionisio, CEAP Executive Director" },
      { time: "10:40 AM",        title: "CEAP NCR Regional Trustee's Report",    desc: "Fr. Glenn William Z. Relucio, Ph.D., Regional Trustee, CEAP NCR" },
      { time: "11:10 AM – 12:10 PM", title: "Keynote Address — \"Pilgrims of Hope: Embracing the Jubilee Call to Mission\"", desc: "Msgr. Gerardo O. Santos, Ed.D., Parish Priest, St. Andrew Parish, Bel-Air" },
      { time: "12:10 – 12:30 PM", title: "CEAP NCR Election Process",            desc: "Simultaneous Casting of Votes · Dr. Virginia R. Fornias, Chair, CEAP NCR Tertiary Education Committee" },
      { time: "12:30 – 1:30 PM", title: "Lunch Break",                           desc: "" },
      { time: "12:45 – 1:15 PM", title: "Cultural Presentation",                 desc: "UST Salinggawi Dance Troupe" },
      { time: "1:15 – 1:30 PM",  title: "Product Presentation 2",               desc: "TechnoKids" },
      { time: "1:30 – 2:30 PM",  title: "Education for a Hope-Filled Future",   desc: "Hon. Juan Edgardo \"Sonny\" M. Angara, Secretary, Department of Education" },
      { time: "2:30 – 3:15 PM",  title: "Health Break (PM)",                    desc: "" },
      { time: "2:45 – 3:00 PM",  title: "Product Presentation 3",               desc: "DIWA" },
      { time: "3:00 – 3:15 PM",  title: "Product Presentation 4",               desc: "RAKSO" },
      { time: "3:15 – 3:45 PM",  title: "Committee Business Meeting and Election of Officers", desc: "Committee Chairpersons" },
      { time: "3:45 – 5:00 PM",  title: "Concurrent Sessions",                  desc: "CS1: Tertiary Education — Bridging Faith and Future: Catholic Higher Education in the Next Decade (Fr. Daniel Franklin E. Pilario, CM, Ph.D. – President, Adamson University)\nCS2: Basic Education — Catholic Basic Education Schools as Pillars of Hope (Mr. Paolo Josef L. Blando, National Teachers College)\nCS3: Advocacy — Catholic Schools as Catalysts for Change: Educating for Social Transformation (Ms. Heidi L. Mendoza)\nCS4: Christian Formation — Sacred Pause: Finding Peace in the Ministry of Presence (Ms. May Buenaobra, La Salle Green Hills)\nCS5: Administrative Services — Enhance Collaboration and Synodality Among CEAP-NCR Schools (Mr. Mark Raymond S. Par, CPA, MBA – Miriam College)" },
      { time: "5:00 PM",         title: "Closing of Day 1",                     desc: "Assigned Committees of the Day" },
    ],
  },
  {
    day: "Day 2",
    date: "July 30, 2025 (Wednesday)",
    theme: "Strengthening Our Pilgrimage",
    subTheme: "Formation & Leadership",
    color: "#1a1f6e",
    sessions: [
      { time: "7:00 – 8:00 AM",  title: "Registration",                          desc: "" },
      { time: "8:00 – 9:00 AM",  title: "Eucharistic Celebration",               desc: "His Eminence Jose F. Cardinal Advincula, D.D., Archbishop of Manila" },
      { time: "9:00 – 9:45 AM",  title: "Health Break (AM)",                     desc: "" },
      { time: "9:15 – 9:30 AM",  title: "Product Presentation 5",               desc: "KCK" },
      { time: "9:30 – 9:45 AM",  title: "Product Presentation 6",               desc: "Phoenix Publishing House" },
      { time: "9:45 – 10:00 AM", title: "Energizer",                             desc: "% Guidance Committee" },
      { time: "10:00 – 10:15 AM", title: "Recap of Day 1",                       desc: "Mr. Neil O. Parinas, Chairperson, CEAP NCR Institute for Continuing Education" },
      { time: "10:15 – 11:30 AM", title: "Plenary Session 1 — \"Leadership with Integrity: Servant Leadership in the Journey of Nation-Building\"", desc: "Dr. Narciso \"Jun\" Erguiza, Jr., President, St. John Integrated School, Angeles City" },
      { time: "11:30 AM – 12:00 NN", title: "Open Forum",                        desc: "" },
      { time: "12:00 – 1:00 PM", title: "Lunch Break",                           desc: "" },
      { time: "12:15 – 12:45 PM", title: "Cultural Presentation",                desc: "Adamson University Dance Company" },
      { time: "1:00 – 2:00 PM",  title: "Plenary Session 2 — Usapang ED with Atty E and Doc D sa CEAP NCR", desc: "Atty. Joseph Noel M. Estrada (Sr. Managing Partner, Estrada and Aquino Law Office) · Dr. Rhodora Angela F. Ferrer (Executive Director, PEAC) · Ms. Evangeline de Peralta (Learner Formation Head, De La Salle Santiago Zobel) · Ms. Remilyn Caluma-de Jesus (Senior High School Teacher, San Beda University) · Mrs. Jennifer Tiu (Parents Coordinating Body President, Holy Child Catholic School) · Mr. Juan Miguel Rubiales (Grade 11 Student, Colegio San Agustin – Makati)" },
      { time: "2:00 – 2:30 PM",  title: "Open Forum",                            desc: "" },
      { time: "2:30 – 3:15 PM",  title: "Health Break (PM)",                    desc: "" },
      { time: "2:45 – 3:00 PM",  title: "Product Presentation 7",               desc: "Phoenix Publishing House" },
      { time: "3:00 – 3:15 PM",  title: "Product Presentation 8",               desc: "SCUOLA" },
      { time: "3:15 – 3:45 PM",  title: "Committee Business Meeting and Election of Officers", desc: "Committee Chairpersons" },
      { time: "3:45 – 5:00 PM",  title: "Concurrent Sessions",                  desc: "CS6: Student Affairs — Beyond Discipline: Empowering Student Affairs to Address Bullying and Nurture Inclusive Communities (Dr. Sheila Marie \"Shake\" Hocson, Director of Guidance Services, Far Eastern University)\nCS7: Student Leadership — Called to Lead in Hope: Shaping #KatolikongLider as Pilgrims on a Mission with Christ (Ms. Cherry Camille Depano, RN, Corporate Secretary, YMCA of Manila)\nCS8: Library Services — Cultivating a Reading Culture for Wisdom and Faith: The Bible (Fr. Francis Alvarez, SJ, Ateneo de Manila University)\nCS9: Guidance & Counselling — Walking with the Young: Mental Health and Spiritual Resilience in Schools (Mr. Von Karlo N. Gonzales, RGC, De La Salle University Laguna Campus)\nCS10: Registrar — From Interaction to Impact: Redefining Frontline Customer Service (Ms. Bianca Monica \"Nix\" L. Lañas, CEO/Founder, Propeller Realty)" },
      { time: "5:00 PM",         title: "Closing of Day 2",                     desc: "Assigned Committees of the Day" },
    ],
  },
  {
    day: "Day 3",
    date: "July 31, 2025 (Thursday)",
    theme: "Commissioning & Sending Forth",
    subTheme: "Action & Commitment",
    color: "#1a1f6e",
    sessions: [
      { time: "7:00 – 8:00 AM",  title: "Registration",                          desc: "" },
      { time: "8:00 – 8:05 AM",  title: "Opening Prayer",                        desc: "AVP" },
      { time: "8:05 – 8:15 AM",  title: "Energizer",                             desc: "% Guidance Committee" },
      { time: "8:15 – 8:30 AM",  title: "Recap of Day 2",                        desc: "Mr. Neil O. Pariñas, Chair, Institute for Continuing Education (ICE)" },
      { time: "8:30 – 9:30 AM",  title: "Plenary Session 3 — \"Synodality in Catholic Education: Walking Together in Mission and Ministry\"", desc: "Fr. Raymond Joseph L. Arre, Superintendent, Diocese of Cubao Educational System (DOCES) · Chair, CEAP Superintendents Conference · Vice President, MaPSA" },
      { time: "9:30 – 10:00 AM", title: "Health Break (AM)",                     desc: "" },
      { time: "10:00 – 11:30 AM", title: "Plenary Session 4 — \"The Future of Catholic Schools: Challenges and Opportunities in the Jubilee Year and Beyond\"", desc: "Mr. Francis Jim B. Tuscano, EdTech Coordinator, Xavier School" },
      { time: "11:30 AM",        title: "Product Presentation 9",               desc: "OrangeApps" },
      { time: "11:45 AM",        title: "Lunch Break",                           desc: "" },
      { time: "12:00 NN",        title: "Cultural Presentation",                 desc: "Kalye A: The Musical (Excerpt)" },
      { time: "1:00 – 2:30 PM",  title: "A.I. Concurrent Sessions",             desc: "CS11: AI for Inclusive Education: Bridging Gaps for Diverse Learners (sponsored by SCOULA) — Fr. Stephen R. Redillas, OP, PhD, University of Santo Tomas\nCS12: Ethical AI Integration in Education: Balancing Innovation with Integrity (sponsored by Phoenix Publishing House) — Dr. Reuben P. Velarde, Asst. Vice President for Business Development, Phoenix Group of Companies\nCS13: AI in School Administration: Streamlining Operations and Decision-Making (sponsored by DIWA Learning Systems) — Dr. Jerrylyn Bacroya-Magbuo, Dean of the College of Arts, Sciences, and Education, FAITH Colleges" },
      { time: "3:00 PM",         title: "Go back to Plenary Hall · Health Break (PM)", desc: "" },
      { time: "3:30 – 4:30 PM",  title: "Eucharistic Celebration",               desc: "His Excellency Most Rev. Rufino C. Sescon, Jr. DD, Bishop of Balanga" },
      { time: "3:30 – 4:30 PM",  title: "Commissioning of the Newly Elected CEAP NCR Trustees", desc: "" },
      { time: "3:30 – 4:30 PM",  title: "Presentation of Resolutions",           desc: "" },
      { time: "4:30 – 5:00 PM",  title: "Closing Remarks & Acknowledgement · Grand Raffle", desc: "Fr. Glenn William Z. Relucio, Ph.D." },
    ],
  },
];

const GALLERY_IMAGES = [
  { src: ga1, caption: "Opening Plenary at UST", id: "ga1" },
  { src: ga2, caption: "Breakout Session — Track B", id: "ga2" },
  { src: ga3, caption: "Panel Discussion", id: "ga3" },
  { src: ga4, caption: "Morning Reflection", id: "ga4" },
  { src: ga5, caption: "Community Fellowship", id: "ga5" },
  { src: ga6, caption: "Workshop Session", id: "ga6" },
  { src: ga7, caption: "Delegates' Night", id: "ga7" },
  { src: ga8, caption: "Closing Mass", id: "ga8" },
  { src: ga9, caption: "Assembly Highlights", id: "ga9" },
  { src: ga10, caption: "Networking and Fellowship", id: "ga10" },
  { src: ga11, caption: "Continuing the Mission", id: "ga11" },
];

const GALLERY_IMAGES_2026 = [
  { src: ga26_3, caption: "General Assembly 2026 Highlights", id: "ga26_3" },
  { src: ga26_2, caption: "Plenary Session", id: "ga26_2" },
  { src: ga26_1, caption: "Educators & Leaders in Mission", id: "ga26_1" },
  { src: ga26_4, caption: "Eucharistic Celebration", id: "ga26_4" },
  { src: ga26_5, caption: "Transforming Catholic Schools", id: "ga26_5" },
  { src: ga26_6, caption: "Keynote & Dialogue", id: "ga26_6" },
  { src: ga26_7, caption: "Assembly Delegation", id: "ga26_7" },
  { src: ga26_8, caption: "Breakout & Collaboration", id: "ga26_8" },
  { src: ga26_9, caption: "Community Fellowship", id: "ga26_9" },
  { src: ga26_10, caption: "Academic Coordinators & Leaders", id: "ga26_10" },
  { src: ga26_11, caption: "New Maps of Hope", id: "ga26_11" },
  { src: ga26_12, caption: "Closing Ceremonies", id: "ga26_12" },
];

const SPEAKERS = [
  { name: "Hon. Juan Edgardo “Sonny” M. Angara",  role: "Secretary of the Department of Education" },
  { name: "Fr. Raymond Joseph L. Arre",          role: "Superintendent, Diocese of Cubao Educational System (DOCES),Chair, CEAP Superintendents Conference Vice President, MaPSA" },
  { name: "Atty. Joseph Noel M. Estrada",               role: "Sr. Managing Partner, Estrada and Aquino Law Office" },
  { name: "Dr. Rhodora Angela F. Ferrer",           role: "Executive Director, PEAC" },
];

const HIGHLIGHTS = [
  { label: "Deepen Spiritual Renewal",          desc: "Reflect on the meaning of the Jubilee Year and its impact on Catholic education, fostering a culture of faith, gratitude, and reconciliation." },
  { label: "Strengthen Missionary Commitment",  desc: "Equip Catholic schools to become vibrant centers of evangelization, social transformation, and lifelong learning in alignment with the Church's vision for the Jubilee." },
  { label: "Enhance Collaboration & Synodality", desc: "Encourage dialogue and synergy among Catholic educational institutions, government agencies, and stakeholders to advance holistic and inclusive education." },
  { label: "Empower Leadership & Formation",    desc: "Provide transformative leadership training, student engagement strategies, and faith formation programs to shape Christ-centered educators and learners." },
  { label: "Innovate for the Future",           desc: "Explore innovative approaches in academic leadership, student services, and digital transformation to ensure Catholic education remains relevant and impactful in the modern world." },
];

const HIGHLIGHTS_2026 = [
  {
    label: "Deepen Shared Mission & Catholic Identity",
    desc: "To deepen the shared mission and Catholic identity of CEAP NCR schools as communities of faith, especially in times of global uncertainty and crisis."
  },
  {
    label: "Explore Future-Ready Approaches",
    desc: "To explore innovative, future-ready, and crisis-responsive approaches in Catholic education."
  },
  {
    label: "Strengthen Solidarity & Mission Outreach",
    desc: "To strengthen solidarity and mission outreach through Misyon I-Skul as a concrete expression of hope."
  },
  {
    label: "Form Resilient Leaders & Learners",
    desc: "To form leaders and learners who can respond with faith, discernment, and resilience in a rapidly changing world."
  }
];

const PROGRAM_DAYS_2026 = [
  {
    day: "Day 1",
    date: "July 29, 2026 (Wednesday)",
    theme: "Mapping Hope in Times of Global Uncertainty",
    subTheme: "Participants: School Heads, Principals, Deans, Administrative Services, Advocacy Heads, Teachers",
    color: "#1a1f6e",
    sessions: [
      { time: "7:00 AM", title: "Registration", desc: "" },
      { time: "8:00 AM", title: "Eucharistic Celebration", desc: "Presided by Most Rev. Dennis C. Villarojo, DD — Bishop of Malolos" },
      { time: "9:00 AM", title: "Health Break", desc: "" },
      { time: "9:10 AM", title: "Product Presentation 1", desc: "Vibal Group, Inc." },
      { time: "9:20 AM", title: "Product Presentation 2", desc: "PSA Helpline.ph" },
      { time: "9:30 AM", title: "Opening Ceremonies", desc: "National Anthem · Welcome Remarks (Fr. Louie R. Coronel, O.P., EHL – Secretary General, University of Santo Tomas) · Presentation of Participants (Fr. Christmar I. Daguno, Ph.D. – Trustee-at-Large, CEAP NCR) · Perspective Setting (Fr. Kennedy A. Neral, Ph.D. – Vice-Regional Trustee, CEAP NCR)" },
      { time: "10:00 AM", title: "CNGA2025 Recap", desc: "AVP" },
      { time: "10:20 AM", title: "CEAP National Report", desc: "Mr. Narcy Dionisio — Executive Director, CEAP" },
      { time: "10:40 AM", title: "CEAP NCR Report", desc: "Fr. Glenn William Z. Relucio, Ph.D. — Regional Trustee, CEAP NCR" },
      { time: "11:00 AM", title: "Keynote Address — \"Mapping Hope in Times of Global Uncertainty: The Mission of Catholic Schools Today\"", desc: "Msgr. Gerardo O. Santos — Parish Priest, St. Andrew the Apostle Parish" },
      { time: "12:00 NN", title: "Lunch Break", desc: "" },
      { time: "12:10 PM", title: "Product Presentation 3", desc: "Scuola Enterprises Inc." },
      { time: "12:30 PM", title: "Cultural Presentation", desc: "Musica Kawayan — Malate Catholic School" },
      { time: "1:00 PM", title: "Energizer", desc: "c/o Guidance & Counselling" },
      { time: "1:10 PM", title: "Misyon I-Skul: Catholic Schools in Mission – A CEAP NCR Map of Hope", desc: "Video Presentation · On-site seeking of Donations/Pledges" },
      { time: "1:40 PM", title: "Plenary Session — \"Bridging Policy and Practice: Advancing Catholic Schools in the 21st Century\"", desc: "Dr. Karol Mark Yee — Executive Director, EDCOM II" },
      { time: "3:00 PM", title: "Plenary Session — \"New Maps of Learning: Navigating the Three-Term Period and Grading System for Hope-Filled Education\"", desc: "Dr. Carmela C. Oracion — OIC - Undersecretary, Learning Systems, Department of Education" },
      { time: "4:30 PM", title: "Plenary Session — \"Building New Maps of Hope: Reimagining General Education for the Future of Higher Education\"", desc: "Dr. Edizon A. Fermin — Vice President for Academic Affairs, National Teachers College" },
      { time: "5:30 PM", title: "Announcement & Closing of Day 1", desc: "Master of Ceremonies: Mr. Noel C. Racho, Ph.D. — Human Resources Division Director, Miriam College" }
    ]
  },
  {
    day: "Day 2",
    date: "July 30, 2026 (Thursday)",
    theme: "Research-Driven Innovations & Formations in an AI World",
    subTheme: "Participants: Presidents, Rectors, Administrators, Coordinators, Guidance, Librarians, Registrars & Leaders",
    color: "#1a1f6e",
    sessions: [
      { time: "7:00 AM", title: "Registration", desc: "" },
      { time: "8:00 AM", title: "Eucharistic Celebration", desc: "Presided by Most Rev. Ruperto C. Santos, D.D. — Bishop of Antipolo" },
      { time: "9:00 AM", title: "Health Break", desc: "" },
      { time: "9:10 AM", title: "Product Presentation 4", desc: "Phoenix Educational Systems Inc." },
      { time: "9:20 AM", title: "Product Presentation 5", desc: "Johnny & Hansel Publications" },
      { time: "9:30 AM", title: "Recap of Day 1", desc: "" },
      { time: "9:35 AM", title: "Plenary Session — \"Beyond Information: Safeguarding the Spiritual and Human Formation of Learners in an AI World\"", desc: "Fr. Johnny Go, SJ — Dean, Gokongwei Brothers School of Education and Learning (GBSEALD)" },
      { time: "10:40 AM", title: "Plenary Session — \"New Maps of Hope: Research-Driven Innovations in Catholic School Communities\"", desc: "Dr. Allan B. De Guzman — 2011 Metrobank Foundation Outstanding Teacher, Higher Education Category · Editor, Educational Gerontology (Routledge: Taylor & Francis, USA)" },
      { time: "11:40 AM", title: "Product Presentation 6", desc: "Diwa Learning Systems Inc." },
      { time: "11:50 AM", title: "Product Presentation 7", desc: "Central Books" },
      { time: "12:00 NN", title: "Lunch Break", desc: "" },
      { time: "12:10 PM", title: "Product Presentation 8", desc: "Phoenix Publishing House" },
      { time: "12:30 PM", title: "Cultural Presentation", desc: "St. Scholastica’s College, Manila" },
      { time: "1:00 PM", title: "Energizer", desc: "" },
      { time: "1:30 PM", title: "Plenary Session — \"Sustaining Access and Mission in Times of Economic Uncertainty: A PEAC Update\"", desc: "Dr. Rhodora Angela F. Ferrer — Executive Director, PEAC" },
      { time: "2:30 PM", title: "Open Forum & Health Break", desc: "" },
      { time: "2:40 PM", title: "Product Presentation 9", desc: "OrangeApps" },
      { time: "3:00 PM", title: "Concurrent Sessions", desc: "CS1 - Student Affairs: Charting New Maps of Hope: Responsible AI Integration in Student Services (Mr. Leo-Martin R. Ocampo – Asst. Prof., Institute of Religion, UST)\nCS2 - Student Leadership: Young Leaders as Builders of Hope (Mr. Carlos Rico J. Rey – Internal Affairs Deputy, Council of Organizations of the Ateneo-Manila [COA-M])\nCS3 - Registrar: Digital Transformation: Continuity and Communication for Stronger Schools (Rev. Fr. Francis B. Lucas – President & CEO, Catholic Media Network)\nCS4 - Administrative Services: Reimagining the Catholic School Ecosystem: Navigating the New Maps of Hope Through Talent, Technology, and Sustainability (Ms. Joanne Mar – HR Director, Mapúa University)" },
      { time: "4:00 PM", title: "End of Day 2 Program", desc: "Master of Ceremonies: Mr. Noel C. Racho, Ph.D. — Human Resources Division Director, Miriam College" }
    ]
  },
  {
    day: "Day 3",
    date: "July 31, 2026 (Friday)",
    theme: "Moral Imperative, Leadership & Commissioning",
    subTheme: "Participants: Presidents, Rectors, Administrators, Coordinators, Guidance, Librarians, Registrars & Leaders",
    color: "#1a1f6e",
    sessions: [
      { time: "7:00 AM", title: "Registration", desc: "" },
      { time: "8:00 AM", title: "Recap of Day 2", desc: "" },
      { time: "8:10 AM", title: "Panel Discussion — \"Forming Leaders with Conscience: Reclaiming Catholic Education’s Moral Imperative in a Time of Social Crisis\"", desc: "Panelists: Mr. Zeke Marcus Macadat (Youth) · Ms. Andrea Gogna (Youth) · Arch. Jonathan V. Manalad (Alumni) · Atty. Almira Nenuca P. Pilar (Stakeholder) · Moderator: Mr. Noel C. Racho, Ph.D. (HR Division Director, Miriam College)" },
      { time: "9:10 AM", title: "Open Forum", desc: "" },
      { time: "9:15 AM", title: "Health Break", desc: "" },
      { time: "9:30 AM", title: "Product Presentation 10", desc: "Rex Bookstore" },
      { time: "9:40 AM", title: "CEAP President’s Message", desc: "Fr. Karel S. San Juan, SJ — President, CEAP" },
      { time: "9:50 AM", title: "CEAP - REX Memorandum of Agreement Signing", desc: "Fr. Karel S. San Juan, SJ (President, CEAP) & Mr. Don Timothy I. Buhain (CEO, Rex Bookstore, Inc.)" },
      { time: "10:00 AM", title: "Plenary Session — \"Leading with Faith, Leading with Vision: Catholic School Leadership for the Next Generation\"", desc: "Most Rev. Socrates B. Villegas, D.D. — Archbishop of Lingayen-Dagupan" },
      { time: "11:00 AM", title: "Open Forum", desc: "" },
      { time: "11:15 AM", title: "Plenary Session — \"Redefining the Jurisprudence of Catholic Education: New Maps, New Mandates, New Hope\"", desc: "Atty. Joseph Noel “Erap” Estrada — Sr. Managing Partner, Estrada Law Firm" },
      { time: "12:15 PM", title: "Lunch Break", desc: "" },
      { time: "12:20 PM", title: "Product Presentation 11", desc: "Quipper" },
      { time: "12:40 PM", title: "Product Presentation 12", desc: "UBIX" },
      { time: "1:00 PM", title: "Cultural Presentation", desc: "LIKSARI Dance Company — Manila Cathedral School" },
      { time: "1:30 PM", title: "Concurrent Sessions", desc: "CS5 - Christian Formation: Spiritual Formation as the Heart of Hope (Mr. Santaner Tedranes Iray – Life Coach, Chief Trainer Drug Check Philippines)\nCS6 - Library: Knowledge Stewardship in the Age of AI and Crisis (Mr. Simon De Leon – Reference and Instruction Librarian, De La Salle University)\nCS7 - Guidance & Counselling: Pastoral Care in Times of Fear and Uncertainty (Fr. Rogie V. Castellano, CP, DMin, RGC, CTP – Guidance Counselor, Emmaus Center, Ateneo de Manila University)\nCS8 - Advocacy: Faith-Based Advocacy for Peace and Truth (Mr. Miguel Karlo L. Abadines – Executive Director, Simbahang Lingkod Ng Bayan)" },
      { time: "3:00 PM", title: "Health Break", desc: "" },
      { time: "3:30 PM", title: "Eucharistic Celebration", desc: "Presided by His Eminence Jose F. Cardinal Advincula, DD — Archbishop of Manila" },
      { time: "4:30 PM", title: "Closing Remarks, Grand Raffle & Home Sweet Home", desc: "Master of Ceremonies: Fr. Daniel L. Estacio (Treasurer, CEAP NCR · Superintendent, Pasig Diocese Schools Systems - PaDSS)" }
    ]
  }
];

/* ─── LIGHTBOX ───────────────────────────── */
function Lightbox({ images, activeIndex, onClose, onPrev, onNext }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft")  onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, onPrev, onNext]);

  return (
    <div className="ga-lightbox" onClick={onClose}>
      <button className="ga-lightbox-close" onClick={onClose}><Icon.X /></button>
      <button className="ga-lightbox-prev" onClick={(e) => { e.stopPropagation(); onPrev(); }}><Icon.ChevronLeft /></button>
      <div className="ga-lightbox-content" onClick={(e) => e.stopPropagation()}>
        <img src={images[activeIndex].src} alt={images[activeIndex].caption} />
        <p className="ga-lightbox-caption">{images[activeIndex].caption}</p>
      </div>
      <button className="ga-lightbox-next" onClick={(e) => { e.stopPropagation(); onNext(); }}><Icon.ChevronRight /></button>
    </div>
  );
}

const YEAR_DATA = {
  2027: {
    heroBadge: "Upcoming: General Assembly 2027",
    isUpcoming: true,
    theme: "\"Pilgrims of Hope, Builders of the Future\"",
    desc: "Join us for the upcoming CEAP NCR General Assembly in 2027 as Catholic educators, leaders, and stakeholders across the National Capital Region continue our shared journey of synodality and educational transformation.",
    dateStartEnd: "July 2027",
    location: "Metro Manila (Venue TBA)",
    delegates: "Registration Upcoming",
    aboutDesc1: "The upcoming CEAP NCR General Assembly 2027 will convene Catholic educators, administrators, and stakeholders from across Metro Manila.",
    aboutDesc2: "Stay tuned for the official dates, theme, venue announcements, and delegate registration details.",
    overviewImg: ga12,
    highlights: [
      { label: "Synodal Journey", desc: "Continuing the mission of Catholic education in communion, faith, and hope." },
      { label: "Educational Innovation", desc: "Equipping school leaders with future-ready tools and transformative pedagogy." }
    ],
    programDays: [
      {
        day: "Day 1",
        date: "July 2027",
        theme: "Opening & Plenary Sessions",
        color: "#1a1f6e",
        sessions: [
          { time: "TBA", title: "Registration & Opening Ceremonies", desc: "Venue and full schedule to be announced." }
        ]
      }
    ],
    speakers: [],
    videoTitle: "General Assembly 2027",
    videoDate: "Upcoming",
    gallery: [],
    galleryDesc: ""
  },
  2026: {
    heroBadge: "General Assembly 2026",
    isUpcoming: false,
    theme: "\"CEAP NCR: Transforming Catholic Schools into New Maps of Hope\"",
    desc: "The flagship three-day gathering of CEAP NCR member schools at the University of Santo Tomas — exploring innovative, future-ready, and crisis-responsive approaches to transform Catholic schools into new maps of hope.",
    dateStartEnd: "July 29–31, 2026",
    location: "Buenaventura G. Paredes, OP (BGPOP) Bldg., University of Santo Tomas, Sampaloc, Manila",
    delegates: "School Heads, Administrators, Educators & Leaders",
    aboutDesc1: "The CEAP NCR General Assembly 2026 at the Buenaventura G. Paredes, OP (BGPOP) Bldg., University of Santo Tomas in Sampaloc, Manila centers on transforming Catholic schools into new maps of hope in times of global uncertainty.",
    aboutDesc2: "Anchored on the theme \"Transforming Catholic Schools into New Maps of Hope,\" the assembly brings together school heads, principals, deans, educators, and student leaders to deepen Catholic identity, explore future-ready approaches, and strengthen solidarity.",
    overviewImg: ga26_3,
    highlights: HIGHLIGHTS_2026,
    programDays: PROGRAM_DAYS_2026,
    speakers: SPEAKERS,
    videoTitle: "CEAP NCR General Assembly 2026",
    videoDate: "July 2026",
    videoShareUrl: "https://www.facebook.com/reel/3174468352762137",
    gallery: GALLERY_IMAGES_2026,
    galleryDesc: "A visual chronicle of the CEAP NCR General Assembly 2026 — Transforming Catholic Schools into New Maps of Hope at the University of Santo Tomas."
  },
  2025: {
    heroBadge: "General Assembly 2025",
    isUpcoming: false,
    theme: "\"Living Synodality as Pilgrims of Hope\"",
    desc: "The flagship three-day gathering of CEAP NCR member schools at the University of Santo Tomas — uniting Catholic educators, administrators, and school leaders from across Metro Manila.",
    dateStartEnd: "July 29–31, 2025",
    location: "University of Santo Tomas, Manila",
    delegates: "120+ Delegates",
    aboutDesc1: "The CEAP NCR General Assembly 2025 was a landmark three-day event held at the University of Santo Tomas, bringing together school heads, administrators, and Catholic educators from across the National Capital Region.",
    aboutDesc2: "Anchored on the theme \"Living Synodality as Pilgrims of Hope,\" the assembly featured plenary sessions, breakout discussions, commission reports, and a closing declaration renewing the commitment of member schools to Catholic education in Metro Manila.",
    overviewImg: ga12,
    highlights: HIGHLIGHTS,
    programDays: PROGRAM_DAYS,
    speakers: SPEAKERS,
    videoTitle: "CEAP NCR General Assembly 2025",
    videoDate: "July 2025",
    videoEmbedUrl: "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F633169446492175%2F&show_text=false&width=476&t=0",
    videoShareUrl: "https://www.facebook.com/reel/633169446492175",
    gallery: GALLERY_IMAGES,
    galleryDesc: "A visual chronicle of the CEAP NCR General Assembly 2025 — three days of synodality, community, and hope at the University of Santo Tomas."
  }
};

/* ─── MAIN COMPONENT ─────────────────────── */
export default function GeneralAssemblyPage({ onBack, onNavigate, activeNav, year = 2026 }) {
  const [scrolled, setScrolled]         = useState(false);
  const [activeDay, setActiveDay]       = useState(0);
  const [lightboxIdx, setLightboxIdx]   = useState(null);
  const [heroSlide, setHeroSlide]       = useState(0);
  const heroTimerRef                    = useRef(null);
  const currentData = YEAR_DATA[year] || YEAR_DATA[2026];
  const initialized = useRef(false);
  const heroImages = currentData.gallery || [];

  // Reset slide and day on year change
  useEffect(() => {
    setHeroSlide(0);
    setActiveDay(0);
  }, [year]);

  // Scroll detection
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll to top on mount
  useEffect(() => { window.scrollTo({ top: 0 }); }, []);

  // Hero background photo crossfade timer (only applies to past assemblies with photos, NOT upcoming)
  useEffect(() => {
    if (currentData.isUpcoming || !heroImages.length) return;
    clearInterval(heroTimerRef.current);
    heroTimerRef.current = setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % heroImages.length);
    }, 4500);
    return () => clearInterval(heroTimerRef.current);
  }, [heroImages.length, currentData.isUpcoming]);

  // GSAP animations — performance-optimized:
  // • force3D: true (compositor-only transforms)
  // • once: true on all ScrollTriggers (no re-trigger overhead)
  // • Shorter stagger values to reduce total animation time
  // • No scale animations (triggers layout recalc) except where truly needed
  // • will-change removed from CSS; GSAP manages it inline during animation only
  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {

        // ── Hero content — staggered fade+slide on mount
        gsap.fromTo(".ga-hero-content > *",
          { y: 32, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, stagger: 0.1, ease: "power3.out", force3D: true, delay: 0.1 }
        );

        // ── Generic section reveals — batch per section for fewer ScrollTriggers
        gsap.utils.toArray(".ga-reveal").forEach((el) => {
          gsap.fromTo(el,
            { y: 28, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.65, ease: "power3.out", force3D: true,
              scrollTrigger: { trigger: el, start: "top 88%", toggleActions: "play none none none", once: true } }
          );
        });

        // ── Highlight items — staggered from a single ScrollTrigger (cheaper)
        gsap.fromTo(".ga-highlight-item",
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, stagger: 0.07, ease: "power2.out", force3D: true,
            scrollTrigger: { trigger: ".ga-highlights-list", start: "top 85%", toggleActions: "play none none none", once: true } }
        );

        // ── Gallery — single batch trigger
        gsap.fromTo(".ga-gallery-item",
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, stagger: 0.06, ease: "power3.out", force3D: true,
            scrollTrigger: { trigger: ".ga-gallery-grid", start: "top 83%", toggleActions: "play none none none", once: true } }
        );

        // ── Speaker cards — single batch trigger
        gsap.fromTo(".ga-speaker-card",
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, stagger: 0.08, ease: "power3.out", force3D: true,
            scrollTrigger: { trigger: ".ga-speakers-grid", start: "top 84%", toggleActions: "play none none none", once: true } }
        );

      });

      // Reduced motion: instantly show everything
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.utils.toArray(
          ".ga-hero-content > *, .ga-reveal, .ga-gallery-item, .ga-speaker-card, .ga-highlight-item"
        ).forEach((el) => gsap.set(el, { opacity: 1, y: 0, x: 0 }));
      });

      return () => mm.revert();
    });

    return () => {
      ctx.revert(); // scoped — only kills this page's tweens & ScrollTriggers
      initialized.current = false;
    };
  }, []);

  // Program day tab — lightweight fade-in only (no x-slide, cheaper)
  useEffect(() => {
    const items = document.querySelectorAll(".ga-program-session");
    if (!items.length) return;
    gsap.fromTo(items,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.35, stagger: 0.04, ease: "power2.out", force3D: true }
    );
  }, [activeDay]);

  return (
    <div className="ga-page">
      {/* ── NAVBAR ── */}
      <Navbar
        activeLink={activeNav || "Events"}
        scrolled={scrolled || currentData.isUpcoming}
        onNavigate={onNavigate}
      />

      {/* ── HERO ─────────────────────────────── */}
      <section className={`ga-hero ga-hero--full ${currentData.isUpcoming ? "ga-hero--upcoming" : ""}`}>
        {/* Full-bleed background photo crossfade fading into the navy title area (ONLY for assemblies with photos) */}
        {!currentData.isUpcoming && heroImages && heroImages.length > 0 && (
          <div className="ga-hero-backdrop">
            {heroImages.map((img, i) => (
              <div
                key={img.id || i}
                className={`ga-hero-backdrop-slide ${i === heroSlide ? "ga-hero-backdrop-slide--active" : ""}`}
              >
                <img src={img.src} alt={img.caption || "Assembly Highlight"} loading={i === 0 ? "eager" : "lazy"} />
              </div>
            ))}
            {/* Smooth gradient fade over header title area */}
            <div className="ga-hero-backdrop-fade" />
          </div>
        )}

        <div className="ga-hero-bg" />
        <div className="ga-hero-orb ga-hero-orb-1" />
        <div className="ga-hero-orb ga-hero-orb-2" />

        <div className={`ga-hero-inner ga-hero-inner--full ${currentData.isUpcoming ? "ga-hero-inner--upcoming" : ""}`}>
          <div className="ga-hero-content ga-hero-content--full">
            <span className="ga-hero-badge">{currentData.heroBadge}</span>
            <h1 className="ga-hero-title">
              CEAP NCR<br /><em>General Assembly</em>
            </h1>
            <p className="ga-hero-theme">
              {currentData.theme}
            </p>
            <p className="ga-hero-desc">
              {currentData.desc}
            </p>
            <div className="ga-hero-meta">
              <span><Icon.Calendar /> {currentData.dateStartEnd}</span>
              <span><Icon.MapPin /> {currentData.location}</span>
              <span><Icon.Users /> {currentData.delegates}</span>
            </div>
          </div>


        </div>

        {/* Simple dotted carousel buttons below the image */}
        {!currentData.isUpcoming && heroImages.length > 0 && (
          <div className="ga-hero-dots" aria-label="Assembly Photos">
            {heroImages.map((_, i) => (
              <button
                key={i}
                className={`ga-hero-dot ${i === heroSlide ? "ga-hero-dot--active" : ""}`}
                onClick={() => {
                  clearInterval(heroTimerRef.current);
                  setHeroSlide(i);
                }}
                aria-label={`Show photo ${i + 1}`}
              />
            ))}
          </div>
        )}
      </section>

      {/* ── STATS ─────────────────────────────── */}
      {/* <div className="ga-stats">
        <div className="ga-stats-inner">
          {GA_STATS.map(({ value, label }) => (
            <div className="ga-stat" key={label}>
              <span className="ga-stat-value">{value}</span>
              <span className="ga-stat-label">{label}</span>
            </div>
          ))}
        </div>
      </div> */}

      {/* ── SECTIONS (Not rendered if upcoming) ─ */}
      {!currentData.isUpcoming && (
        <>
          {/* ── ABOUT / OVERVIEW ─────────────────── */}
          {/* <section className="ga-section">
            <div className="ga-section-inner">
          <div className="ga-overview-grid">
            <div>
              <p className="section-label">About the Assembly</p>
              <h2 className="section-title ga-reveal">A Landmark Gathering for Catholic Education</h2>
              <p className="section-body ga-reveal">
                {currentData.aboutDesc1}
              </p>
              <p className="section-body ga-reveal" style={{ marginTop: "1rem" }}>
                {currentData.aboutDesc2}
              </p>
            </div>
            <div className="ga-overview-img ga-reveal">
                  <img
                    src={currentData.overviewImg}
                    alt="General Assembly overview"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="ga-overview-img-badge">
                    <Icon.Star />
                    <span>{currentData.location.split(',')[0]}</span>
                  </div>
            </div>
          </div>
        </div>
      </section> */}

      {/* ── KEY HIGHLIGHTS / OBJECTIVES ──────── */}
      <section className="ga-section ga-section--gold">
        <div className="ga-section-inner">
          {/* <p className="section-label section-label--navy ga-reveal"></p> */}
          <h2 className="section-title section-title--navy ga-reveal">Objectives</h2>
          <div className="ga-highlights-list">
            {currentData.highlights.map(({ label, desc }) => (
              <div className="ga-highlight-item" key={label}>
                <div className="ga-highlight-dot" />
                <div>
                  <strong>{label}</strong>
                  <p>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROGRAM ───────────────────────────── */}
      <section className="ga-section">
        <div className="ga-section-inner">
          {/* <p className="section-label ga-reveal">3-Day Schedule</p> */}
          <h2 className="section-title ga-reveal">Assembly Program</h2>
          {/* <p className="section-body ga-reveal" style={{ marginBottom: "2.5rem" }}>
            A full three-day program — from the opening Mass and keynote addresses to concurrent sessions, plenary discussions, and the commissioning and sending-forth of newly elected trustees.
          </p> */}

          {/* Day Tabs */}
          <div className="ga-day-tabs">
            {currentData.programDays.map((d, i) => (
              <button
                key={d.day}
                className={`ga-day-tab ${activeDay === i ? "ga-day-tab--active" : ""}`}
                onClick={() => setActiveDay(i)}
                style={{ "--tab-color": d.color }}
              >
                <span className="ga-day-tab-day">{d.day}</span>
              </button>
            ))}
          </div>

          {/* Sessions */}
          {currentData.programDays[activeDay] && (
          <div className="ga-program-panel">
            <div className="ga-program-header">
              <h3>{currentData.programDays[activeDay].date}</h3>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "0.25rem" }}>
                <span
                  className="ga-program-theme-badge"
                  style={{ background: currentData.programDays[activeDay].color }}
                >
                  {currentData.programDays[activeDay].theme}
                </span>
                {currentData.programDays[activeDay].subTheme && (
                  <span style={{ fontSize: "0.75rem", color: "#888", fontStyle: "italic" }}>
                    {currentData.programDays[activeDay].subTheme}
                  </span>
                )}
              </div>
            </div>
            <div className="ga-program-sessions">
              {currentData.programDays[activeDay].sessions.map((s, i) => (
                <div className="ga-program-session" key={i}>
                  <div className="ga-session-time">
                    <Icon.Clock />
                    {s.time}
                  </div>
                  <div className="ga-session-body">
                    <h4>{s.title}</h4>
                    {s.desc && <p>{s.desc}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
          )}
        </div>
      </section>

      {/* ── SPEAKERS ──────────────────────────── */}
      {/* <section className="ga-section ga-section--navy">
        <div className="ga-section-inner">
          <p className="section-label section-label--light ga-reveal">Resource Persons</p>
          <h2 className="section-title section-title--light ga-reveal">Speakers &amp; Panelists</h2>
          <div className="ga-speakers-grid">
            {currentData.speakers && currentData.speakers.length > 0 ? (
              currentData.speakers.map((s) => (
                <div className="ga-speaker-card" key={s.name}>
                  <div className="ga-speaker-img-wrap">
                    <img
                      src={s.img}
                      alt={s.name}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="ga-speaker-info">
                    <h4>{s.name}</h4>
                    <p>{s.role}</p>
                  </div>
                </div>
              ))
            ) : (
              <p style={{ gridColumn: "1 / -1", textAlign: "center", fontStyle: "italic", color: "var(--navy-light)" }}>
                Speakers list will be updated soon.
              </p>
            )}
          </div>
        </div>
      </section> */}

      {/* ── VIDEO SECTION ─────────────────────── */}
      <section className="ga-section">
        <div className="ga-section-inner">
          <p className="section-label ga-reveal">Official Recap</p>
          <h2 className="section-title ga-reveal">
            {currentData.isUpcoming ? "Highlights & Teasers" : "Highlight Video"}
          </h2>

          <div className="ga-video-full-wrapper ga-reveal">
            <a
              href={currentData.videoShareUrl || "https://www.facebook.com/reel/3174468352762137"}
              target="_blank"
              rel="noopener noreferrer"
              className="ga-video-poster-link"
              aria-label="Watch Highlights Video on Facebook"
            >
              <img
                src={currentData.overviewImg || ga12}
                alt={currentData.videoTitle}
                className="ga-video-poster-img"
                loading="lazy"
                decoding="async"
              />
              <div className="ga-video-poster-overlay">
                <div className="ga-video-play-pulse">
                  <div className="ga-play-btn">
                    <Icon.Play />
                  </div>
                </div>
                {/* <div className="ga-video-poster-badge">
                  <Icon.Facebook /> Watch Highlights
                </div> */}
              </div>
            </a>
            <div className="ga-video-full-info">
              <div>
                <h3>{currentData.videoTitle}</h3>
                <p>Catholic Educational Association of the Philippines – National Capital Region</p>
              </div>
              <a
                href={currentData.videoShareUrl || "https://www.facebook.com/reel/3174468352762137"}
                target="_blank"
                rel="noopener noreferrer"
                className="ga-video-fb-btn"
              >
                <Icon.Facebook /> Watch on Facebook
              </a>
            </div>
          </div>
        </div>
      </section>


      </>
    )}

      {/* ── CTA FOOTER BAR ────────────────────── */}
      {/* <section className="ga-cta-bar">
        <div className="ga-cta-inner">
          <div>
            <h2>Watch the Full Assembly Recap</h2>
            <p>The official 3-Day Highlights video is available now on the CEAP NCR Facebook page.</p>
          </div>
          <div className="ga-cta-buttons">
            <a
              href="https://www.facebook.com/ceapncr"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <Icon.Facebook /> Watch on Facebook
            </a>
            <button className="btn-outline" onClick={onBack}>
              ← Back to Events
            </button>
          </div>
        </div>
      </section> */}

      {/* ── FOOTER ───────────────────────────── */}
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
                  { Icon: Icon.Facebook, label: "Facebook", href: "https://www.facebook.com/ceapncrPH/" },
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
                      onClick={() => {
                        if (l === "General Assembly") return;
                        if (l === "Events") { onNavigate?.("Events"); return; }
                        onNavigate?.(l);
                      }}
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

      {/* ── LIGHTBOX ──────────────────────────── */}
      {lightboxIdx !== null && (
        <Lightbox
          images={currentData.gallery}
          activeIndex={lightboxIdx}
          onClose={() => setLightboxIdx(null)}
          onPrev={() => setLightboxIdx((lightboxIdx - 1 + currentData.gallery.length) % currentData.gallery.length)}
          onNext={() => setLightboxIdx((lightboxIdx + 1) % currentData.gallery.length)}
        />
      )}
    </div>
  );
}