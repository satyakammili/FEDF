import { useState, useEffect, useRef } from 'react'
import './App.css'

/* ── DATA ── */
const FEATURES = [
  { icon: "📡", title: "Live Status Dashboard", desc: "Real-time departure & arrival updates with gate info, delays, and terminal changes — all in one glance." },
  { icon: "🔔", title: "Push Notifications", desc: "Subscribe to flights and get instant alerts for status changes, gate updates, and delay warnings." },
  { icon: "🔍", title: "Search by Flight No.", desc: "Instantly look up any flight by its number and get comprehensive status, route, and timing details." },
  { icon: "🗺", title: "Interactive Map View", desc: "Visualize active flights on a live map with real-time position tracking and route overlays." },
  { icon: "📜", title: "Flight History Log", desc: "Access detailed historical data for past flights including actual vs scheduled times and patterns." },
  { icon: "🏷", title: "Filter by Airline", desc: "Quickly narrow down results by airline, status, origin, or destination with smart filtering." },
  { icon: "📲", title: "Mobile Responsive", desc: "Seamless experience across all devices — check flight status from your phone, tablet, or desktop." },
  { icon: "⏱", title: "Live Polling Updates", desc: "Auto-refreshing data with configurable polling intervals ensures you always see the latest info." },
  { icon: "🛡", title: "Admin Panel", desc: "Full administrative control to manage flights, airlines, and system settings with role-based access." },
]

const BOARD_FLIGHTS = [
  { code: "AV-2847", airline: "AeroVision Air", from: "JFK", to: "LHR", dep: "14:30", arr: "02:45", gate: "B22", status: "ontime" },
  { code: "AV-1093", airline: "SkyBridge", from: "LAX", to: "NRT", dep: "16:15", arr: "21:30", gate: "A14", status: "boarding" },
  { code: "AV-5621", airline: "CloudNine", from: "SFO", to: "CDG", dep: "09:00", arr: "05:20", gate: "C08", status: "delayed" },
  { code: "AV-3384", airline: "Horizon Jet", from: "ORD", to: "DXB", dep: "22:10", arr: "19:45", gate: "D31", status: "ontime" },
  { code: "AV-7720", airline: "AeroVision Air", from: "MIA", to: "GRU", dep: "11:45", arr: "22:10", gate: "—", status: "cancelled" },
]

const TECH = ["React.js", "Vite", "JavaScript ES6+", "CSS3", "Node.js", "Express.js", "REST APIs", "Axios", "React Router", "Context API", "LocalStorage", "HTML5"]

const STATUS_LABELS = { ontime: "On Time", delayed: "Delayed", boarding: "Boarding", cancelled: "Cancelled" }

/* ── HOOKS ── */
function useScrollReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('reveal--visible'); obs.unobserve(el) } }, { threshold: 0.12 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return ref
}

function useNavScroll() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', h, { passive: true })
    return () => window.removeEventListener('scroll', h)
  }, [])
  return scrolled
}

/* ── COMPONENTS ── */
function Nav({ scrolled }) {
  return (
    <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`} id="nav">
      <div className="nav__logo">
        <div className="nav__logo-icon">✈</div>
        <span className="nav__logo-text">Aero<span>Vision</span></span>
      </div>
      <div className="nav__links">
        <a href="#features" className="nav__link">Features</a>
        <a href="#live-board" className="nav__link">Live Board</a>
        <a href="#tech" className="nav__link">Tech Stack</a>
        <a href="#cta" className="nav__cta">Track a Flight</a>
      </div>
    </nav>
  )
}

function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero__badge">
        <span className="hero__badge-dot"></span>
        Live Tracking Active
      </div>
      <h1 className="hero__title">
        Real-Time<br />Flight Status<br /><span className="hero__title-accent">Tracker</span>
      </h1>
      <p className="hero__subtitle">
        Track departures, arrivals, gate changes, and delays in real time.
        Get push alerts for subscribed flights — all in one elegant dashboard.
      </p>
      <div className="hero__actions">
        <a href="#features" className="btn btn--primary" id="btn-explore">
          Explore Features <span className="btn__arrow">→</span>
        </a>
        <a href="#live-board" className="btn btn--ghost" id="btn-board">View Live Board</a>
      </div>

      {/* Floating flight card */}
      <div className="hero__flight-card">
        <div className="flight-card__header">
          <div className="flight-card__airline">
            <div className="flight-card__airline-logo">✈</div>
            <div className="flight-card__airline-info">
              <span className="flight-card__flight-no">AV-2847</span>
              <span className="flight-card__airline-name">AeroVision Air</span>
            </div>
          </div>
          <span className="flight-card__status flight-card__status--ontime">On Time</span>
        </div>
        <div className="flight-card__route">
          <div className="flight-card__city">
            <div className="flight-card__city-code">JFK</div>
            <div className="flight-card__city-name">New York</div>
          </div>
          <div className="flight-card__route-line">
            <span className="flight-card__plane-icon">✈</span>
          </div>
          <div className="flight-card__city" style={{ textAlign: 'right' }}>
            <div className="flight-card__city-code">LHR</div>
            <div className="flight-card__city-name">London</div>
          </div>
        </div>
        <div className="flight-card__details">
          <div className="flight-card__detail">
            <span className="flight-card__detail-label">Departure</span>
            <span className="flight-card__detail-value">14:30</span>
          </div>
          <div className="flight-card__detail">
            <span className="flight-card__detail-label">Arrival</span>
            <span className="flight-card__detail-value">02:45</span>
          </div>
          <div className="flight-card__detail">
            <span className="flight-card__detail-label">Gate</span>
            <span className="flight-card__detail-value">B22</span>
          </div>
          <div className="flight-card__detail">
            <span className="flight-card__detail-label">Terminal</span>
            <span className="flight-card__detail-value">T4</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function StatsBar() {
  return (
    <div className="stats">
      <div className="stat"><span className="stat__number">10<span>+</span></span><span className="stat__label">Modules</span></div>
      <div className="stat"><span className="stat__number">500<span>+</span></span><span className="stat__label">Flights Tracked</span></div>
      <div className="stat"><span className="stat__number">50<span>+</span></span><span className="stat__label">Airlines</span></div>
      <div className="stat"><span className="stat__number">99.9<span>%</span></span><span className="stat__label">Uptime</span></div>
    </div>
  )
}

function FeaturesSection() {
  const hRef = useScrollReveal()
  const gRef = useScrollReveal()
  return (
    <section className="section" id="features">
      <div className="section__header reveal" ref={hRef}>
        <div className="section__label"><span className="section__label-line"></span>Features</div>
        <h2 className="section__title">Everything You Need to Track Flights</h2>
        <p className="section__desc">A comprehensive suite of modules designed for real-time flight monitoring, smart alerts, and seamless user experience.</p>
      </div>
      <div className="features-grid reveal" ref={gRef}>
        {FEATURES.map((f, i) => (
          <div className="feature-card" key={i}>
            <div className="feature-card__icon">{f.icon}</div>
            <h3 className="feature-card__title">{f.title}</h3>
            <p className="feature-card__desc">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function LiveBoardSection() {
  const hRef = useScrollReveal()
  const bRef = useScrollReveal()
  return (
    <section className="section" id="live-board">
      <div className="section__header reveal" ref={hRef}>
        <div className="section__label"><span className="section__label-line"></span>Live Board</div>
        <h2 className="section__title">Departure Board Preview</h2>
        <p className="section__desc">A real-time flight information display — the heart of AeroVision's dashboard experience.</p>
      </div>
      <div className="board reveal" ref={bRef}>
        <div className="board__header">
          <span className="board__title">Departures — Today</span>
          <span className="board__badge"><span className="board__badge-dot"></span>Live</span>
        </div>
        <table className="board__table">
          <thead>
            <tr><th>Flight</th><th>Airline</th><th>Route</th><th>Departure</th><th>Arrival</th><th>Gate</th><th>Status</th></tr>
          </thead>
          <tbody>
            {BOARD_FLIGHTS.map((f, i) => (
              <tr key={i}>
                <td><span className="board__flight-code">{f.code}</span></td>
                <td>{f.airline}</td>
                <td>{f.from} → {f.to}</td>
                <td style={{ fontFamily: 'var(--font-mono)' }}>{f.dep}</td>
                <td style={{ fontFamily: 'var(--font-mono)' }}>{f.arr}</td>
                <td style={{ fontFamily: 'var(--font-mono)' }}>{f.gate}</td>
                <td><span className={`board__status board__status--${f.status}`}>{STATUS_LABELS[f.status]}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

function TechSection() {
  const hRef = useScrollReveal()
  const gRef = useScrollReveal()
  return (
    <section className="section" id="tech">
      <div className="section__header reveal" ref={hRef}>
        <div className="section__label"><span className="section__label-line"></span>Tech Stack</div>
        <h2 className="section__title">Built With Modern Tools</h2>
        <p className="section__desc">Powered by industry-standard technologies for performance, scalability, and developer experience.</p>
      </div>
      <div className="tech-grid reveal" ref={gRef}>
        {TECH.map((t, i) => <span className="tech-chip" key={i}>{t}</span>)}
      </div>
    </section>
  )
}

function CTASection() {
  const ref = useScrollReveal()
  return (
    <section className="cta" id="cta">
      <div className="cta__inner reveal" ref={ref}>
        <h2 className="cta__title">Ready to Track Your Next Flight?</h2>
        <p className="cta__desc">Enter any flight number and get instant real-time status updates, gate info, and delay alerts.</p>
        <a href="#hero" className="btn btn--primary">Start Tracking <span className="btn__arrow">→</span></a>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer__inner">
        <div>
          <div className="footer__brand">Aero<span>Vision</span></div>
          <div className="footer__copy">© 2026 AeroVision. Real-time flight tracking.</div>
        </div>
        <div className="footer__links">
          <a href="#features" className="footer__link">Features</a>
          <a href="#live-board" className="footer__link">Live Board</a>
          <a href="#tech" className="footer__link">Tech Stack</a>
        </div>
      </div>
    </footer>
  )
}

/* ── APP ── */
function App() {
  const scrolled = useNavScroll()
  return (
    <>
      <Nav scrolled={scrolled} />
      <Hero />
      <StatsBar />
      <FeaturesSection />
      <LiveBoardSection />
      <TechSection />
      <CTASection />
      <Footer />
    </>
  )
}

export default App
