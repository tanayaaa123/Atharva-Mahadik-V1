import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  ArrowRight, Users, MousePointerClick, CircleDollarSign, UserCheck, RefreshCw, PieChart,
  TrendingDown, Gem, PackageCheck, Globe, TrendingUp, Gauge, Heart, Building2, Home,
  Clock, Lightbulb, Handshake, Menu, X, Play,
} from "lucide-react";
import { brands } from "./brands.js";
import hero from "./assets/hero.jpg";
import poster from "./assets/poster.jpg";
import { config, youtubeId } from "./config.js";

const ease = [0.22, 1, 0.36, 1];
const inView = { once: true, margin: "-80px" };

const objectives = [
  { t: "Acquire more customers", i: Users },
  { t: "Improve customer conversion", i: MousePointerClick },
  { t: "Increase revenue per customer", i: CircleDollarSign },
  { t: "Improve customer retention", i: UserCheck },
  { t: "Grow transaction frequency", i: RefreshCw },
  { t: "Improve contribution margins", i: PieChart },
  { t: "Reduce customer acquisition costs", i: TrendingDown },
  { t: "Unlock new revenue streams", i: Gem },
  { t: "Improve product adoption", i: PackageCheck },
  { t: "Enter new markets", i: Globe },
  { t: "Increase customer lifetime value", i: TrendingUp },
  { t: "Improve operational productivity", i: Gauge },
];

const work = [
  { n: "AMONG", d: "Rethinking the dating experience.", i: Heart, c: "c1" },
  { n: "Rental Discovery", d: "Making property search simpler.", i: Building2, c: "c2" },
  { n: "Good Broker", d: "A better way to buy & sell.", i: Home, c: "c3" },
  { n: "TEMPO", d: "Building better habit patterns.", i: Clock, c: "c4" },
  { n: "India’s Got Ideas", d: "Turning ideas into impact.", i: Lightbulb, c: "c5" },
];

const navItems = [
  ["Home", "home"], ["Product Ideas", "work"], ["Business Opportunities", "companies"], ["Writing & Speaking", "more"],
];

function useActiveSection() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const ids = ["home", "companies", "work", "engage", "more", "speaking"];
    const map = { engage: "work", speaking: "more" };
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(map[e.target.id] || e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ids.forEach((id) => { const el = document.getElementById(id); el && obs.observe(el); });
    return () => obs.disconnect();
  }, []);
  return active;
}

function Nav() {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  return (
    <header className="nav">
      <div className="nav-in">
        <a href="#home" className="brand">ATHARV MAHADIK</a>
        <nav className="links" aria-label="Primary">
          {navItems.map(([l, id]) => (
            <a key={id} href={`#${id}`} className={active === id ? "active" : ""}>
              {l}
              {active === id && <motion.span layoutId="underline" className="ul" transition={{ duration: 0.4, ease }} />}
            </a>
          ))}
        </nav>
        <a href="#contact" className="btn nav-btn">Get in Touch <ArrowRight size={15} /></a>
        <button className="burger" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div className="drawer" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease }}>
            {navItems.map(([l, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{l}</a>)}
            <a href="#contact" onClick={() => setOpen(false)} className="btn">Get in Touch <ArrowRight size={15} /></a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* Picker-style wheel: the current objective sits in the highlighted band, the others roll past it. */
const ROW = 52;
function ObjectiveWheel() {
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = objectives.length;
  const n = step % total;

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setStep((v) => v + 1), 2800);
    return () => clearInterval(id);
  }, [paused]);

  const jump = (k) => setStep((v) => v + ((k - (v % total) + total) % total));

  return (
    <div className="drum" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="drum-head">
        <span>Business objectives</span>
        <b>{String(n + 1).padStart(2, "0")}<em> / {total}</em></b>
      </div>
      <div className="drum-win" style={{ height: ROW * 5 }}>
        <div className="drum-band" style={{ height: ROW }} />
        {objectives.map((o, k) => {
          const off = ((((k - n + 6) % total) + total) % total) - 6; // -6 … 5
          const a = Math.abs(off);
          const visible = a <= 2;
          return (
            <motion.button key={o.t} type="button" className={`row ${off === 0 ? "on" : ""}`}
              style={{ height: ROW, transformPerspective: 600 }} tabIndex={visible ? 0 : -1} aria-hidden={!visible}
              onClick={() => jump(k)} initial={false}
              animate={{ y: off * ROW, rotateX: -off * 14, opacity: !visible ? 0 : off === 0 ? 1 : a === 1 ? 0.68 : 0.3, scale: off === 0 ? 1 : a === 1 ? 0.95 : 0.9 }}
              transition={{ duration: 0.75, ease }}>
              <span className="num">{String(k + 1).padStart(2, "0")}</span>
              <span className="lbl">{o.t}</span>
            </motion.button>
          );
        })}
      </div>
      <div className="drum-dots" aria-hidden="true">
        {objectives.map((o, k) => <i key={o.t} className={k === n ? "on" : ""} />)}
      </div>
    </div>
  );
}

function Hero() {
  const lines = [
    [["Product strategies", "a"]],
    [["that drive KPIs", "a"], [" and", ""]],
    [["bring a smile on your", ""]],
    [["board members’ faces.", "a"]],
  ];
  return (
    <section id="home" className="hero">
      <motion.div className="hero-img" initial={{ clipPath: "inset(0 0 0 100%)" }} animate={{ clipPath: "inset(0 0 0 0%)" }} transition={{ duration: 1.5, ease }}>
        <motion.img src={hero} alt="Conference room overlooking a city skyline"
          initial={{ scale: 1.22 }} animate={{ scale: [1.22, 1.07, 1.14], x: [0, 0, -22] }}
          transition={{ duration: 28, times: [0, 0.06, 1], ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }} />
        <motion.i className="sweep" style={{ skewX: -18 }} initial={{ x: "-120%" }} animate={{ x: "320%" }}
          transition={{ duration: 3.2, ease: "easeInOut", delay: 2.2, repeat: Infinity, repeatDelay: 9 }} />
      </motion.div>
      <div className="hero-in">
        <h1>
          {lines.map((ln, i) => (
            <span className="mask" key={i}>
              <motion.span initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 0.9, ease, delay: 0.15 + i * 0.12 }}>
                {ln.map(([t, c], j) => <span key={j} className={c}>{t}</span>)}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.span className="rule" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.8, ease, delay: 0.8 }} />
        <motion.p className="tags" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
          Product Strategy · Private Equity · Strategy Consulting
        </motion.p>
      </div>
      <motion.div className="hero-wheel" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, ease, delay: 1 }}>
        <ObjectiveWheel />
      </motion.div>
    </section>
  );
}

function Heading({ eyebrow, title, text, aside }) {
  return (
    <motion.div className="heading" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={inView} transition={{ duration: 0.7, ease }}>
      <div className="eyebrow"><span>{eyebrow}</span><i /></div>
      <div className="heading-row"><h2>{title}</h2>{aside}</div>
      {text && <p>{text}</p>}
    </motion.div>
  );
}

function Mark({ path, rule }) {
  const ref = useRef(null);
  const [vb, setVb] = useState("0 0 24 24");
  useLayoutEffect(() => {
    const b = ref.current.getBBox();
    setVb(`${b.x} ${b.y} ${b.width} ${b.height}`);
  }, []);
  return <svg viewBox={vb} aria-hidden="true"><path ref={ref} d={path} fill="currentColor" fillRule={rule || "nonzero"} /></svg>;
}

const order = ["Uber", "Swiggy", "Zomato", "CRED", "Airbnb", "Apple"];
const heights = { Uber: 26, Swiggy: 54, Zomato: 28, CRED: 40, Airbnb: 50, Apple: 52 };
const companies = order.map((name) => ({ name, h: heights[name], ...brands[name] }));

function Companies() {
  return (
    <section id="companies" className="companies">
      <div className="block">
        <Heading eyebrow="Company opportunities" title="Existing businesses. New possibilities." />
        <ul className="logo-grid">
          {companies.map((c, k) => (
            <motion.li key={c.name} className="tile" style={{ "--brand": c.hex }}
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={inView}
              transition={{ duration: 0.6, ease, delay: (k % 3) * 0.09 + Math.floor(k / 3) * 0.12 }} whileHover={{ y: -5 }}>
              <span className={`logo ${c.type}`} style={{ color: c.hex, "--h": `${c.h}px`, animationDelay: `${k * -1.1}s` }} role="img" aria-label={c.name}>
                <Mark path={c.path} rule={c.rule} />
              </span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section id="work" className="block">
      <Heading eyebrow="Explore my work" title="From ideas to impact."
        text="Product concepts, business opportunities and strategic explorations across industries and domains."
        aside={<a href="#work" className="text-link">Explore all <ArrowRight size={15} /></a>} />
      <ul className="work-grid">
        {work.map(({ n, d, i: Icon, c }, k) => (
          <motion.li key={n} className={`wcard ${c}`} initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={inView}
            transition={{ duration: 0.6, ease, delay: k * 0.08 }} whileHover={{ y: -6 }}>
            <a href="#work" aria-label={`${n}: ${d}`}>
              <Icon size={40} strokeWidth={1.4} className="wicon" />
              <div className="wtext"><h3>{n}</h3><p>{d}</p></div>
              <span className="go"><ArrowRight size={15} /></span>
            </a>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}

/* ---------- Books: vector covers on a 3D book ---------- */
const SERIF = "Newsreader, Georgia, serif";
function Lines({ lines, fill, size = 33, x = 26, y = 70, gap = 38 }) {
  return (
    <text fontFamily={SERIF} fontWeight="500" fontSize={size} fill={fill}>
      {lines.map((l, i) => <tspan key={l} x={x} y={y + i * gap}>{l}</tspan>)}
    </text>
  );
}
const leaf = (cx, cy, r, f) => <ellipse key={`${cx}${cy}`} cx={cx} cy={cy} rx="21" ry="8.5" fill={f} transform={`rotate(${r} ${cx} ${cy})`} />;

const covers = {
  sand: {
    spine: "#bfa17a", title: "Nobody Asked You to Live This Way",
    art: (
      <>
        <defs><linearGradient id="sandBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#efe0c6" /><stop offset="1" stopColor="#dfc7a2" /></linearGradient></defs>
        <rect width="300" height="450" fill="url(#sandBg)" />
        <Lines lines={["Nobody", "Asked You", "to Live This", "Way"]} fill="#3a2a1c" />
        <circle cx="214" cy="292" r="17" fill="#f8eedb" opacity=".9" />
        <path d="M0 322 Q80 296 150 316 T300 306 V450 H0Z" fill="#d6b88d" />
        <path d="M0 364 Q100 334 190 360 T300 348 V450 H0Z" fill="#c29f72" />
        <path d="M0 408 Q90 388 170 402 T300 394 V450 H0Z" fill="#a98056" />
      </>
    ),
  },
  red: {
    spine: "#6a161c", title: "Applauded and Afraid",
    art: (
      <>
        <defs><linearGradient id="redBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a8282f" /><stop offset="1" stopColor="#7a161c" /></linearGradient></defs>
        <rect width="300" height="450" fill="url(#redBg)" />
        <Lines lines={["Applauded", "and", "Afraid"]} fill="#f4cfc6" size={34} />
        <ellipse cx="150" cy="418" rx="62" ry="8" fill="#000" opacity=".3" />
        <g fill="#111">
          <rect x="118" y="300" width="64" height="74" rx="6" />
          <rect x="110" y="372" width="80" height="11" rx="2" />
          <rect x="116" y="383" width="5" height="34" /><rect x="179" y="383" width="5" height="34" />
          <rect x="126" y="383" width="4" height="30" opacity=".6" /><rect x="170" y="383" width="4" height="30" opacity=".6" />
        </g>
        <rect x="126" y="308" width="48" height="58" rx="3" fill="#000" opacity=".35" />
      </>
    ),
  },
  cream: {
    spine: "#c9bba0", title: "The Things Nobody Taught Us to Say",
    art: (
      <>
        <rect width="300" height="450" fill="#eee5d5" />
        <Lines lines={["The Things", "Nobody", "Taught Us", "to Say"]} fill="#2b241d" size={32} gap={36} y={68} />
        <path d="M232 452 C226 400 238 350 222 296" stroke="#5d7d4c" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        {leaf(244, 426, 38, "#7a9b64")}{leaf(214, 404, -38, "#6a8c57")}{leaf(244, 376, 34, "#7a9b64")}
        {leaf(212, 350, -34, "#6a8c57")}{leaf(238, 326, 30, "#7a9b64")}{leaf(214, 304, -24, "#6a8c57")}{leaf(223, 286, 82, "#7a9b64")}
      </>
    ),
  },
};

function Book({ id, delay }) {
  const c = covers[id];
  return (
    <motion.div className="book3d" initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={inView}
      transition={{ duration: 0.8, ease, delay }} whileHover={{ y: -8 }}>
      <div className="book" style={{ "--spine": c.spine }} role="img" aria-label={`${c.title} book`}>
        <div className="face front">
          <svg viewBox="0 0 300 450" aria-hidden="true">{c.art}</svg>
          <span className="hinge" />
        </div>
        <div className="face spine" />
        <div className="face pages" />
        <div className="face back" />
      </div>
    </motion.div>
  );
}

function Engage() {
  const cols = [
    { i: Lightbulb, h: "Acquire an idea.", p: "Explore independently developed product concepts and business models.", l: "Explore opportunities", href: "#work" },
    { i: Handshake, h: "Hire my thinking.", p: "Bring me a business challenge. Let’s explore solutions together.", l: "Discuss a challenge", href: "#contact" },
  ];
  return (
    <section id="engage" className="engage">
      <motion.div className="panel light" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={inView} transition={{ duration: 0.7, ease }}>
        <div className="eyebrow"><span>Engage with my thinking</span><i /></div>
        <div className="two">
          {cols.map(({ i: Icon, h, p, l, href }) => (
            <div key={h}>
              <Icon size={30} strokeWidth={1.5} className="eicon" />
              <h3>{h}</h3><p>{p}</p>
              <a href={href} className="text-link">{l} <ArrowRight size={15} /></a>
            </div>
          ))}
        </div>
      </motion.div>
      <motion.div id="more" className="panel dark" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={inView} transition={{ duration: 0.7, ease, delay: 0.1 }}>
        <div className="more-text">
          <h3>More from me</h3>
          <p>Books, articles and speaking appearances on product, business and strategy.</p>
          <a href="#speaking" className="text-link inv">Explore writings & talks <ArrowRight size={15} /></a>
        </div>
        <div className="books">
          <Book id="sand" delay={0.2} /><Book id="red" delay={0.32} /><Book id="cream" delay={0.44} />
        </div>
      </motion.div>
    </section>
  );
}

function Speaking() {
  const id = youtubeId(config.videoUrl);
  const [playing, setPlaying] = useState(false);
  const [thumb, setThumb] = useState(id ? `https://i.ytimg.com/vi/${id}/maxresdefault.jpg` : poster);
  const [hint, setHint] = useState(false);
  const play = () => (id ? setPlaying(true) : setHint(true));
  // YouTube serves a tiny grey placeholder when there is no HD thumbnail; fall back to the standard one.
  const checkThumb = (e) => { if (id && e.target.naturalWidth <= 120) setThumb(`https://i.ytimg.com/vi/${id}/hqdefault.jpg`); };
  return (
    <section id="speaking" className="speaking">
      <div className="speak-bg" style={{ backgroundImage: `url(${thumb})` }} aria-hidden="true" />
      <div className="speak-in">
        <motion.div initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={inView} transition={{ duration: 0.8, ease }}>
          <div className="eyebrow"><span>Speaking &amp; Appearances</span><i /></div>
          <h2>ERP Expo 2025</h2>
          <p className="speak-sub">Panel Discussion: The Next Chapter for Indian Businesses</p>
          <p className="speak-text">Conversations, panels and places I’ve shared my thinking.</p>
          <button type="button" className="btn light" onClick={play}>Watch the discussion <Play size={15} fill="currentColor" /></button>
          {hint && import.meta.env.DEV && <p className="vhint">Add the YouTube link in src/config.js to enable playback.</p>}
        </motion.div>
        <motion.div className="vwrap" initial={{ opacity: 0, y: 30, scale: 0.97 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={inView} transition={{ duration: 0.9, ease, delay: 0.12 }}>
          <div className="vframe">
            {playing ? (
              <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`} title="ERP Expo 2025 panel discussion"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
            ) : (
              <button type="button" className="vposter" onClick={play} aria-label="Play the ERP Expo 2025 panel discussion">
                <img src={thumb} alt="Atharv Mahadik speaking on the ERP Expo 2025 panel" onLoad={checkThumb} />
                <span className="vshade" />
                <span className="vplay"><Play size={30} fill="currentColor" /></span>
                <span className="vcap"><b>ERP Expo 2025</b><small>Panel discussion</small></span>
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="foot-in">
        <a href="#home" className="brand">ATHARV MAHADIK</a>
        <div className="foot-links"><a href="#home">About</a><span>|</span><a href={`mailto:${config.contactEmail}`}>Contact</a></div>
        <p>BUILD BETTER. GROW STRONGER.</p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <main>
        <Hero />
        <Companies />
        <Work />
        <Engage />
        <Speaking />
      </main>
      <Footer />
    </MotionConfig>
  );
}
