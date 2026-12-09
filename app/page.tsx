"use client";

import Image from "next/image";
import { ArrowUpRight, ChevronDown, ChevronUp, Download, Github, Linkedin, Mail, MapPin, Menu, X } from "lucide-react";
import { motion, useScroll } from "framer-motion";
import { useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";
import Reveal from "@/components/Reveal";
import {
  capabilities,
  education,
  experience,
  featured,
  metrics,
  profile,
  projectFilters,
  projects,
} from "@/data/portfolio";

const navItems = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#projects", label: "More apps" },
  { href: "#contact", label: "Contact" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<(typeof projectFilters)[number]>("All");
  const [showAll, setShowAll] = useState(false);
  const { scrollYProgress } = useScroll();

  const filtered = projects.filter((p) => activeFilter === "All" || p.group === activeFilter);
  const visible = showAll ? filtered : filtered.slice(0, 6);

  return (
    <main className="siteShell">
      <motion.div className="scrollProgress" style={{ scaleX: scrollYProgress }} />

      <header className="navWrap">
        <nav className="nav container" aria-label="Primary">
          <a className="brand" href="#home" onClick={() => setMenuOpen(false)}>
            <span className="brandMark">AM</span>
            <span className="brandName">{profile.name}</span>
          </a>
          <div className="navLinks">
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>{item.label}</a>
            ))}
          </div>
          <div className="navActions">
            <a className="button small ghost cvNav" href={profile.cv} target="_blank" rel="noopener noreferrer">
              <Download size={15} /> CV
            </a>
            <ThemeToggle />
            <button
              className="menuButton"
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
        {menuOpen && (
          <motion.div id="mobile-navigation" className="mobileMenu container" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>
            ))}
            <a href={profile.cv} target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)}>Download CV</a>
          </motion.div>
        )}
      </header>

      <section id="home" className="hero container">
        <motion.div className="heroCopy" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="availability"><span className="availabilityDot" />{profile.availability}</div>
          <p className="eyebrow">{profile.role} · {profile.location}</p>
          <h1>Production Flutter apps, built to scale and shipped to the stores.</h1>
          <p className="heroLead">
            I design and build real-time iOS and Android apps with Clean Architecture, Firebase and Supabase.
            12+ apps delivered end to end, from live order tracking and fleet dispatch to Arabic-first marketplaces.
          </p>
          <div className="heroActions">
            <a className="button primary" href={profile.cv} target="_blank" rel="noopener noreferrer">Download CV <Download size={16} /></a>
            <a className="button secondary" href="#work">See my work <ArrowUpRight size={16} /></a>
            <a className="button ghost" href={`mailto:${profile.email}`}>Email me <Mail size={16} /></a>
          </div>
          <div className="socialLinks">
            <a href={profile.github} target="_blank" rel="noopener noreferrer"><Github size={17} />GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={17} />LinkedIn</a>
          </div>
        </motion.div>

        <motion.aside className="profileCard" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.08 }}>
          <div className="profilePhoto">
            <Image src="/profile/ahmed.png" alt="Ahmed Maher, Senior Flutter Developer" width={700} height={900} sizes="(max-width: 920px) 90vw, 400px" priority className="portraitImage" />
          </div>
          <div className="profileMeta">
            <strong>{profile.name}</strong>
            <span>{profile.role}</span>
            <span className="profileLoc"><MapPin size={14} /> {profile.location}</span>
          </div>
        </motion.aside>
      </section>

      <section className="metricsBar container" aria-label="Career highlights">
        {metrics.map((m) => (
          <div className="metric" key={m.label}>
            <strong>{m.value}</strong>
            <span>{m.label}</span>
          </div>
        ))}
      </section>

      <section id="work" className="section container">
        <Reveal>
          <div className="sectionHead">
            <span className="sectionLabel">01 / Selected work</span>
            <h2>Apps people use every day.</h2>
            <p>Flagship products I built and shipped, with my role and what each one proves.</p>
          </div>
        </Reveal>
        <div className="featuredList">
          {featured.map((item, i) => (
            <Reveal key={item.name} delay={i * 0.03}>
              <article className="featuredCard">
                <div className="featuredMain">
                  <p className="kicker">{item.kicker}</p>
                  <h3>{item.name}</h3>
                  <p className="featuredRole">{item.role}</p>
                  <p className="featuredSummary">{item.summary}</p>
                  <ul className="checkList">
                    {item.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                  <div className="tags">
                    {item.stack.map((t) => <span key={t}>{t}</span>)}
                  </div>
                  <div className="storeLinks">
                    {item.links.map((l) => (
                      <a key={l.href} className="storeLink" href={l.href} target="_blank" rel="noopener noreferrer" aria-label={`${item.name}: ${l.label}`}>
                        {l.label} <ArrowUpRight size={14} />
                      </a>
                    ))}
                  </div>
                </div>
                <div className="featuredSide">
                  <Image src={item.image} alt={`${item.name} logo`} width={160} height={160} className="featuredLogo" />
                  <div className="featuredMetric">
                    <strong>{item.metric.value}</strong>
                    <span>{item.metric.label}</span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="experience" className="section container">
        <Reveal>
          <div className="sectionHead">
            <span className="sectionLabel">02 / Experience</span>
            <h2>Where I have delivered.</h2>
            <p>Five years across product teams and client work, moving from feature developer to owning architecture and releases.</p>
          </div>
        </Reveal>
        <div className="experienceList">
          {experience.map((item, i) => (
            <Reveal key={`${item.company}-${item.period}`} delay={i * 0.03}>
              <article className="experienceRow">
                <div className="expMeta">
                  <span className="period">{item.period}</span>
                  <h3>{item.company}</h3>
                  <p>{item.role}</p>
                </div>
                <div className="expBody">
                  <p className="expSummary">{item.summary}</p>
                  <ul className="checkList">
                    {item.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="capabilities" className="section container">
        <Reveal>
          <div className="sectionHead">
            <span className="sectionLabel">03 / Capabilities</span>
            <h2>The stack behind the apps.</h2>
            <p>What I use day to day, grouped by the problem it solves.</p>
          </div>
        </Reveal>
        <div className="capGrid">
          {capabilities.map((group, i) => (
            <Reveal key={group.title} delay={(i % 3) * 0.04}>
              <article className="capCard">
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="projects" className="section container">
        <Reveal>
          <div className="sectionHead">
            <span className="sectionLabel">04 / More apps</span>
            <h2>The wider portfolio.</h2>
            <p>More apps I have shipped across delivery, marketplaces and services.</p>
          </div>
        </Reveal>
        <div className="projectToolbar" role="group" aria-label="Filter projects">
          <div className="filterButtons">
            {projectFilters.map((f) => (
              <button
                key={f}
                type="button"
                className={`filterButton ${activeFilter === f ? "active" : ""}`}
                aria-pressed={activeFilter === f}
                onClick={() => { setActiveFilter(f); setShowAll(false); }}
              >
                {f}
              </button>
            ))}
          </div>
          <span className="projectCount">{filtered.length} apps</span>
        </div>
        <div className="projectsGrid">
          {visible.map((p) => (
            <article className="projectCard" key={p.name}>
              <div className="projectTop">
                <Image src={p.image} alt={`${p.name} logo`} width={56} height={56} className="projectLogo" />
                <div>
                  <h3>{p.name}</h3>
                  <span className="projectCat">{p.category}</span>
                </div>
              </div>
              <p>{p.description}</p>
              <div className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
              {(p.appStore || p.googlePlay) && (
                <div className="storeLinks">
                  {p.appStore && (
                    <a className="storeLink" href={p.appStore} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} on the App Store`}>App Store <ArrowUpRight size={14} /></a>
                  )}
                  {p.googlePlay && (
                    <a className="storeLink" href={p.googlePlay} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} on Google Play`}>Google Play <ArrowUpRight size={14} /></a>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
        {filtered.length > 6 && (
          <div className="moreProjects">
            <button className="button secondary" type="button" onClick={() => setShowAll(!showAll)}>
              {showAll ? <>Show fewer <ChevronUp size={17} /></> : <>Show all {filtered.length} apps <ChevronDown size={17} /></>}
            </button>
          </div>
        )}
      </section>

      <section className="section container educationSection" aria-label="Education and languages">
        <Reveal>
          <div className="educationCard">
            <div>
              <span className="sectionLabel">05 / Education</span>
              <h2>{education.degree}</h2>
              <p>{education.school} · {education.years}</p>
            </div>
            <div className="languages">
              <span className="sectionLabel">Languages</span>
              <p>{education.languages}</p>
            </div>
          </div>
        </Reveal>
      </section>

      <section id="contact" className="section container">
        <Reveal>
          <div className="contactCard">
            <span className="sectionLabel">06 / Contact</span>
            <h2>Open to senior Flutter roles.</h2>
            <p>Remote worldwide, or relocating to the GCC and Europe. If you are hiring or have an app to build, I would like to hear about it.</p>
            <div className="heroActions contactActions">
              <a className="button primary" href={`mailto:${profile.email}`}>{profile.email} <Mail size={16} /></a>
              <a className="button secondary" href={profile.cv} target="_blank" rel="noopener noreferrer">Download CV <Download size={16} /></a>
              <a className="button ghost" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </Reveal>
      </section>

      <footer className="footer container">
        <div><strong>{profile.name}</strong><span>{profile.role}</span></div>
        <span>© 2026</span>
      </footer>
    </main>
  );
}
