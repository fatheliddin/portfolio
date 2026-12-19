import { useEffect, useRef, useState } from "react";
import ThreeScene from "./Scene.jsx";
import icons from "./icons.js";
import { LANGS, T } from "./i18n.js";

const NAME = "Fazliddin Abdulazizov";
const EMAIL = "abdulazizovfazliddin487@gmail.com";
const TELEGRAM = "FazliddinAbdulazizov";
const GITHUB = "fatheliddin";

const SECTIONS = ["home", "about", "skills", "contact"];

const SKILLS = [
  ["HTML", "html", "core"],
  ["CSS", "css", "core"],
  ["JavaScript", "js", "core"],
  ["React", "react", "lib"],
  ["jQuery", "jquery", "lib"],
  ["Tailwind CSS", "tailwind", "style"],
  ["Bootstrap", "bootstrap", "style"],
];

/* Tilni eslab qolish: saqlangan til, bo'lmasa o'zbekcha */
function useLang() {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem("lang");
      if (LANGS.includes(saved)) return saved;
    } catch {}
    return "uz";
  });
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = T[lang].title;
    try { localStorage.setItem("lang", lang); } catch {}
  }, [lang]);
  return [lang, setLang];
}

/* Navbarda hozir ko'rinib turgan bo'limni aniqlaydi */
function useActiveSection() {
  const [active, setActive] = useState(SECTIONS[0]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    SECTIONS.forEach((id) => io.observe(document.getElementById(id)));
    return () => io.disconnect();
  }, []);
  return active;
}

/* [data-reveal] elementlar ekranga kirganda yumshoq paydo bo'ladi */
function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" }
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

const d = (n) => ({ "data-reveal": "", style: { "--d": `${n * 0.12}s` } });

function Header({ t, lang, setLang, active }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <header className={`nav ${scrolled || open ? "nav--solid" : ""}`}>
      <div className="container nav__row">
        <a href="#home" className="logo" aria-label={`${NAME} — ${t.nav.home}`}>
          FA
        </a>
        <nav aria-label={t.nav.home} className="nav__main">
          <ul className={`nav__links ${open ? "is-open" : ""}`} id="menu">
            {SECTIONS.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={active === id ? "is-active" : ""}
                  aria-current={active === id ? "true" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="nav__tools">
          <div className="lang" role="group" aria-label={t.langLabel}>
            {LANGS.map((l) => (
              <button
                key={l}
                type="button"
                lang={l}
                className={lang === l ? "is-on" : ""}
                aria-pressed={lang === l}
                onClick={() => setLang(l)}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="burger"
            aria-label={open ? t.menuClose : t.menuOpen}
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(!open)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero({ t }) {
  const ref = useRef(null);
  // Sichqoncha ortidan yuruvchi yumshoq yorug'lik
  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", `${e.clientX - r.left}px`);
    ref.current.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <section id="home" className="hero" ref={ref} onMouseMove={move}>
      <div className="container hero__inner">
        <p className="hero__role" {...d(0)}>{t.role}</p>
        <h1 {...d(1)}>
          Fazliddin
          <br />
          <em>Abdulazizov</em>
        </h1>
        <p className="hero__intro" {...d(2)}>{t.intro}</p>
        <div className="hero__cta" {...d(3)}>
          <a className="btn btn--gold" href="#contact">{t.ctaWrite}</a>
          <a className="btn btn--line" href="#skills">{t.ctaSkills}</a>
        </div>
      </div>
    </section>
  );
}

function About({ t }) {
  return (
    <section id="about" className="section">
      <div className="container about">
        <h2 className="title" {...d(0)}>{t.aboutTitle}</h2>
        <div>
          <p className="about__lead" {...d(1)}>{t.aboutLead}</p>
          <p className="muted" {...d(2)}>{t.aboutText}</p>
        </div>
      </div>
    </section>
  );
}

function Skills({ t }) {
  return (
    <section id="skills" className="section section--alt">
      <div className="container">
        <h2 className="title" {...d(0)}>{t.skillsTitle}</h2>
        <ul className="skills">
          {SKILLS.map(([name, icon, group], i) => (
            <li key={name} {...d((i % 4) + 1)}>
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d={icons[icon]} />
              </svg>
              <span className="skills__name">{name}</span>
              <span className="skills__group">{t.groups[group]}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* Xabar formsubmit.co orqali to'g'ridan-to'g'ri emailga keladi (serversiz) */
function ContactForm({ t }) {
  const [status, setStatus] = useState("idle"); // idle | sending | ok | error

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) return form.reportValidity();
    setStatus("sending");
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.name.value,
          email: form.email.value,
          message: form.message.value,
          _subject: "Portfolio saytidan yangi xabar",
          _replyto: form.email.value,
          _captcha: "false",
          _honey: form._honey.value,
        }),
      });
      const data = await res.json();
      if (!res.ok || data.success === "false") throw new Error(data.message || "xato");
      form.reset();
      setStatus("ok");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate {...d(1)}>
      <label>
        {t.fName}
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        {t.fEmail}
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        {t.fMsg}
        <textarea name="message" rows="5" required />
      </label>
      {/* spamdan himoya: odamlar ko'rmaydi */}
      <input name="_honey" tabIndex="-1" autoComplete="off" className="hp" aria-hidden="true" />
      <button className="btn btn--gold" type="submit" disabled={status === "sending"}>
        {status === "sending" ? t.sending : t.send}
      </button>
      <p className="form__note" role="status">
        {status === "ok" && t.ok}
        {status === "error" && (
          <>
            {t.errBefore} <a href={`mailto:${EMAIL}`}>{EMAIL}</a> {t.errAfter}
          </>
        )}
      </p>
    </form>
  );
}

function Footer({ t }) {
  return (
    <footer id="contact" className="footer">
      <div className="container footer__grid">
        <div>
          <h2 className="title" {...d(0)}>{t.contactTitle}</h2>
          <p className="muted footer__lead" {...d(1)}>{t.contactLead}</p>
          <ul className="links" {...d(2)}>
            <li><a href={`mailto:${EMAIL}`}><span>Email</span>{EMAIL}</a></li>
            <li><a href={`https://t.me/${TELEGRAM}`} target="_blank" rel="noopener noreferrer"><span>Telegram</span>@{TELEGRAM}</a></li>
            <li><a href={`https://github.com/${GITHUB}`} target="_blank" rel="noopener noreferrer"><span>GitHub</span>@{GITHUB}</a></li>
          </ul>
        </div>
        <ContactForm t={t} />
      </div>
      <p className="container copy">© {new Date().getFullYear()} {NAME}</p>
    </footer>
  );
}

export default function App() {
  const [lang, setLang] = useLang();
  const t = T[lang];
  const active = useActiveSection();
  useReveal();
  return (
    <>
      <ThreeScene />
      <Header t={t} lang={lang} setLang={setLang} active={active} />
      <main>
        <Hero t={t} />
        <About t={t} />
        <Skills t={t} />
      </main>
      <Footer t={t} />
    </>
  );
}
