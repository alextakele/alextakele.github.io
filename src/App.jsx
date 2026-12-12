import { useEffect, useState } from 'react';
import {
  ArrowUpRight, Award, BookOpen, Briefcase, Check, ChevronLeft, ChevronRight, Download, FlaskConical,
  ArrowUp, Bot, Copy, Github, Globe, GraduationCap, Link2, Linkedin, Lock, Mail, MapPin, Menu, MessageCircle, Moon, PenLine,
  Phone, Presentation, Send, Sparkles, Sun, X,
} from 'lucide-react';
import {
  profile, experience, categories, projects, publications, research, teaching, awards,
  education, certifications, skills, languages, automations,
} from './data';

const ORDER = {
  industry: ['experience', 'projects', 'automation', 'skills', 'research', 'teaching', 'education', 'contact'],
  academia: ['research', 'teaching', 'experience', 'projects', 'automation', 'education', 'skills', 'contact'],
};

const SOCIALS = [
  { key: 'linkedin', label: 'LinkedIn', icon: Linkedin },
  { key: 'github', label: 'GitHub', icon: Github },
  { key: 'scholar', label: 'Google Scholar', icon: GraduationCap },
  { key: 'medium', label: 'Medium', icon: PenLine },
];

const NAV = { experience: 'Experience', projects: 'Projects', automation: 'AI & Automation', research: 'Research', teaching: 'Teaching', contact: 'Contact' };

const store = {
  get: (key) => { try { return localStorage.getItem(key); } catch { return null; } },
  set: (key, value) => { try { localStorage.setItem(key, value); } catch { return; } },
};

function initialView() {
  const fromUrl = new URLSearchParams(window.location.search).get('view');
  if (fromUrl === 'academia' || fromUrl === 'industry') return fromUrl;
  return store.get('view') || 'industry';
}

function initialTheme() {
  const saved = store.get('theme');
  if (saved) return saved;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('shown'); observer.unobserve(e.target); }
      }),
      { threshold: 0.08 },
    );
    const scan = () => document.querySelectorAll('.reveal:not(.shown)').forEach((el) => observer.observe(el));
    scan();
    const watcher = new MutationObserver(scan);
    watcher.observe(document.getElementById('root'), { childList: true, subtree: true });
    return () => { observer.disconnect(); watcher.disconnect(); };
  }, []);
}

function useActiveSection(ids) {
  const [active, setActive] = useState('');
  useEffect(() => {
    const onScroll = () => {
      let current = '';
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < 140) current = id;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [ids.join()]);
  return active;
}

function Section({ id, icon: Icon, title, intro, children }) {
  return (
    <section id={id} className="section reveal">
      <header className="section-head">
        <span className="section-icon"><Icon size={18} /></span>
        <h2>{title}</h2>
      </header>
      {intro && <p className="section-intro">{intro}</p>}
      {children}
    </section>
  );
}

function Tags({ items }) {
  return <div className="tags">{items.map((t) => <span key={t} className="tag">{t}</span>)}</div>;
}

function Nav({ view, setView, theme, setTheme, order }) {
  const [open, setOpen] = useState(false);
  const links = order.filter((id) => NAV[id]);
  const active = useActiveSection(links);
  const go = () => setOpen(false);

  return (
    <nav className="nav">
      <div className="nav-inner">
        <a href="#top" className="brand" onClick={go}>
          <span className="brand-mark">AT</span>
          <span className="brand-name">{profile.name}</span>
        </a>
        <div className={`nav-links ${open ? 'open' : ''}`}>
          {links.map((id) => (
            <a key={id} href={`#${id}`} onClick={go} className={active === id ? 'active' : ''}>{NAV[id]}</a>
          ))}
          <a href={profile.cv} className="btn btn-primary btn-sm" target="_blank" rel="noreferrer" onClick={go}>
            <Download size={15} /> CV
          </a>
        </div>
        <div className="nav-tools">
          <div className="view-switch" role="group" aria-label="View as">
            {['industry', 'academia'].map((v) => (
              <button key={v} className={view === v ? 'on' : ''} onClick={() => setView(v)} aria-pressed={view === v}>
                {v === 'industry' ? 'Industry' : 'Academia'}
              </button>
            ))}
          </div>
          <button className="icon-btn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Switch colour theme">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className="icon-btn menu-btn" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </nav>
  );
}

function Hero({ view }) {
  const { links } = profile;
  return (
    <section id="top" className="hero">
      <div className="hero-text reveal">
        <p className="eyebrow"><MapPin size={14} /> {profile.location}</p>
        <h1>{profile.name}</h1>
        <p className="hero-role">{profile.headline[view]}</p>
        <p className="hero-tagline">{profile.tagline[view]}</p>
        <div className="open-to" aria-label="Roles I am open to">
          <span className="open-label"><span className="dot" /> Open to work</span>
          {profile.openTo.map((r) => <span key={r} className="role-chip">{r}</span>)}
        </div>
        <div className="hero-actions">
          <a className="btn btn-primary" href={profile.cv} target="_blank" rel="noreferrer"><Download size={16} /> Download CV</a>
          <a className="btn btn-ghost" href={view === 'industry' ? '#projects' : '#research'}>
            {view === 'industry' ? 'See projects' : 'See publications'} <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="socials">
          {SOCIALS.map(({ key, label, icon: Icon }) => (
            <a key={key} href={links[key]} target="_blank" rel="noreferrer"><Icon size={16} /> {label}</a>
          ))}
        </div>
      </div>
      <div className="hero-photo reveal">
        <img src={profile.photo} alt={profile.name} width="320" height="411" />
        <span className="status"><span className="dot" /> {profile.availability}</span>
      </div>
      <div className="stats reveal">
        {profile.stats.map((s) => (
          <div key={s.label} className="stat">
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
      <div className="guide reveal">
        <div>
          <span className="guide-label">Hiring?</span>
          <a href="#experience">Experience</a><a href="#projects">Projects</a><a href="#automation">AI & Automation</a><a href="#skills">Skills</a>
          <a href={profile.cv} target="_blank" rel="noreferrer">CV</a>
        </div>
        <div>
          <span className="guide-label guide-label-2">Academic?</span>
          <a href="#research">Publications</a><a href="#teaching">Teaching</a><a href="#education">Education</a>
          <a href={profile.links.scholar} target="_blank" rel="noreferrer">Scholar</a>
        </div>
      </div>
      <div className="about reveal">
        {profile.about.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <Section id="experience" icon={Briefcase} title="Experience">
      <ol className="timeline">
        {experience.map((job) => (
          <li key={job.org + job.role} className="job reveal">
            <div className="job-top">
              <div>
                <h3>{job.role}</h3>
                <p className="job-org">
                  {job.url ? <a href={job.url} target="_blank" rel="noreferrer">{job.org}</a> : job.org}
                  <span> · {job.place}</span>
                </p>
              </div>
              <div className="job-meta">
                <span className="period">{job.period}</span>
                <span className="pill">{job.type}</span>
              </div>
            </div>
            <p className="job-summary">{job.summary}</p>
            {job.points.length > 0 && (
              <ul className="points">
                {job.points.map(([head, text]) => <li key={head}><b>{head}:</b> {text}</li>)}
              </ul>
            )}
            <Tags items={job.tags} />
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Gallery({ images }) {
  const [i, setI] = useState(0);
  if (!images.length) return null;
  const move = (d) => setI((i + d + images.length) % images.length);
  return (
    <figure className="gallery">
      <img src={images[i].src} alt={images[i].caption} loading="lazy" />
      <figcaption>
        {images.length > 1 && <button className="icon-btn" onClick={() => move(-1)} aria-label="Previous image"><ChevronLeft size={18} /></button>}
        <span>{images[i].caption}</span>
        {images.length > 1 && <span className="count">{i + 1}/{images.length}</span>}
        {images.length > 1 && <button className="icon-btn" onClick={() => move(1)} aria-label="Next image"><ChevronRight size={18} /></button>}
      </figcaption>
    </figure>
  );
}

function Pipeline({ steps }) {
  return (
    <ol className="pipeline" aria-label="How the system works">
      {steps.map((step, i) => <li key={step}><span className="step">{i + 1}</span>{step}</li>)}
    </ol>
  );
}

function linkIcon(label) {
  if (/github|code/i.test(label)) return Github;
  if (/article|medium|paper/i.test(label)) return PenLine;
  return Globe;
}

function ShareButton({ id }) {
  const [copied, setCopied] = useState(false);
  const share = async (e) => {
    e.stopPropagation();
    const url = `${window.location.origin}${window.location.pathname}#project-${id}`;
    try { await navigator.clipboard.writeText(url); } catch { window.prompt('Copy this link', url); }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return (
    <button className="btn btn-ghost btn-sm" onClick={share}>
      {copied ? <Check size={14} /> : <Link2 size={14} />} {copied ? 'Link copied' : 'Share'}
    </button>
  );
}

function ProjectLinks({ project, compact }) {
  return (
    <div className="project-links">
      {project.links.map((l, i) => {
        const Icon = linkIcon(l.label);
        return (
          <a key={l.url} className={`btn btn-sm ${i === 0 && !compact ? 'btn-primary' : 'btn-ghost'}`} href={l.url} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>
            <Icon size={14} /> {l.label}
          </a>
        );
      })}
      {!compact && <ShareButton id={project.id} />}
      {project.confidential && !compact && <span className="note"><Lock size={13} /> Company or partner work: described without data, code or screenshots</span>}
    </div>
  );
}

function ProjectDetail({ project }) {
  return (
    <div className="detail">
      <p><b>The problem.</b> {project.problem}</p>
      <p><b>What I built</b></p>
      <ul className="points">{project.built.map((b) => <li key={b}>{b}</li>)}</ul>
      <p className="result"><Sparkles size={15} /> <span><b>Result.</b> {project.result}</span></p>
    </div>
  );
}

function Modal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [onClose]);
  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={project.title} onClick={(e) => e.stopPropagation()}>
        <button className="icon-btn modal-close" onClick={onClose} aria-label="Close"><X size={20} /></button>
        <span className="kicker">{project.category}</span>
        <h3>{project.title}</h3>
        <p className="muted">{project.role}</p>
        <Gallery images={project.images} />
        <p>{project.summary}</p>
        <ProjectDetail project={project} />
        <Tags items={project.stack} />
        <ProjectLinks project={project} />
      </div>
    </div>
  );
}

function Projects() {
  const [filter, setFilter] = useState('All');
  const [open, setOpenState] = useState(null);

  const setOpen = (project) => {
    setOpenState(project);
    window.history.replaceState(null, '', project ? `#project-${project.id}` : '#projects');
  };

  useEffect(() => {
    const id = window.location.hash.replace('#project-', '');
    const project = projects.find((p) => p.id === id);
    if (!project) return;
    if (project.flagship) document.getElementById(`card-${id}`)?.scrollIntoView({ block: 'start' });
    else setOpenState(project);
  }, []);
  const shown = projects.filter((p) => filter === 'All' || p.category === filter);
  const flagships = shown.filter((p) => p.flagship);
  const others = shown.filter((p) => !p.flagship);

  return (
    <Section id="projects" icon={FlaskConical} title="Projects" intro="Production systems, research prototypes and software, each with my role and the result.">
      <div className="filters" role="tablist">
        {categories.map((c) => (
          <button key={c} className={filter === c ? 'on' : ''} onClick={() => setFilter(c)} role="tab" aria-selected={filter === c}>{c}</button>
        ))}
      </div>
      {flagships.map((p) => (
        <article key={p.id} id={`card-${p.id}`} className="flagship card reveal">
          <div className="flagship-body">
            <span className="kicker">Featured · {p.category}</span>
            <h3>{p.title}</h3>
            <p className="muted">{p.role}</p>
            <p>{p.summary}</p>
            <ProjectDetail project={p} />
            <Tags items={p.stack} />
            <ProjectLinks project={p} />
          </div>
          {p.images.length > 0 ? <Gallery images={p.images} /> : p.pipeline && <Pipeline steps={p.pipeline} />}
        </article>
      ))}
      <div className="grid">
        {others.map((p) => (
          <article
            key={p.id}
            id={`card-${p.id}`}
            className="card project clickable reveal"
            role="button"
            tabIndex={0}
            aria-label={`${p.title}: read more`}
            onClick={() => setOpen(p)}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setOpen(p))}
          >
            <span className="kicker">{p.category}</span>
            <h3>{p.title}</h3>
            <p className="muted small">{p.role}</p>
            <p>{p.summary}</p>
            <p className="result small"><Sparkles size={14} /> <span>{p.result}</span></p>
            <Tags items={p.stack.slice(0, 5)} />
            <div className="card-foot">
              <span className="link-btn">Read more <ArrowUpRight size={14} /></span>
              <ProjectLinks project={p} compact />
            </div>
          </article>
        ))}
      </div>
      {open && <Modal project={open} onClose={() => setOpen(null)} />}
    </Section>
  );
}

function Research() {
  const [type, setType] = useState('All');
  const list = publications.filter((p) => type === 'All' || p.type === type);
  return (
    <Section id="research" icon={BookOpen} title="Research & Publications" intro="Applied machine learning for health, agriculture and finance in Ethiopia and across Africa, with a focus on explainability.">
      <div className="split">
        <div>
          <div className="filters">
            {['All', 'Journal', 'Preprint'].map((t) => (
              <button key={t} className={type === t ? 'on' : ''} onClick={() => setType(t)}>{t === 'Journal' ? 'Peer-reviewed' : t}</button>
            ))}
            <a className="filters-link" href={profile.links.scholar} target="_blank" rel="noreferrer">Google Scholar <ArrowUpRight size={14} /></a>
          </div>
          <ol className="pubs">
            {list.map((p) => (
              <li key={p.url} className="pub reveal">
                <div className="pub-meta">
                  <span className="year">{p.year}</span>
                  <span className={`pill ${p.type === 'Journal' ? 'pill-strong' : ''}`}>{p.type === 'Journal' ? 'Peer-reviewed' : 'Preprint'}</span>
                  {p.firstAuthor && <span className="pill pill-accent">First author</span>}
                </div>
                <a href={p.url} target="_blank" rel="noreferrer" className="pub-title">{p.title}</a>
                <p className="muted small"><i>{p.venue}</i></p>
                {p.note && <p className="small">{p.note}</p>}
              </li>
            ))}
          </ol>
        </div>
        <aside className="side">
          <div className="card">
            <h3 className="side-title">Research interests</h3>
            <ul className="plain">{research.interests.map((r) => <li key={r}>{r}</li>)}</ul>
          </div>
          <div className="card">
            <h3 className="side-title">Funded projects</h3>
            {research.projects.map((r) => (
              <div key={r.title} className="mini">
                <p className="small"><b>{r.role}</b> · {r.funder}, {r.year}</p>
                <p className="small muted">{r.title}</p>
              </div>
            ))}
          </div>
          <div className="card">
            <h3 className="side-title">Other studies</h3>
            <ul className="plain small">{research.studies.map((r) => <li key={r}>{r}</li>)}</ul>
            <h3 className="side-title">Service</h3>
            <ul className="plain small">{research.service.map((r) => <li key={r}>{r}</li>)}</ul>
          </div>
        </aside>
      </div>
    </Section>
  );
}

function Teaching() {
  return (
    <Section id="teaching" icon={Presentation} title="Teaching & Awards" intro="Seven years of university teaching, curriculum design and professional training.">
      <div className="grid grid-2">
        {teaching.highlights.map(([head, text]) => (
          <div key={head} className="card reveal">
            <h3 className="card-title">{head}</h3>
            <p className="small">{text}</p>
          </div>
        ))}
      </div>
      <h3 className="sub">Awards & recognition</h3>
      <ul className="awards">
        {awards.map((a) => (
          <li key={a.title} className="reveal">
            <Award size={18} />
            <div><b>{a.title}</b> <span className="muted">· {a.year}</span><p className="small muted">{a.detail}</p></div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Education() {
  return (
    <Section id="education" icon={GraduationCap} title="Education & Certifications">
      <div className="split">
        <ul className="edu">
          {education.map((e) => (
            <li key={e.degree} className="reveal">
              <div className="job-top">
                <h3>{e.degree}</h3>
                <span className="period">{e.period}</span>
              </div>
              <p className="job-org">{e.org}</p>
              <p className="small muted">{e.note}</p>
            </li>
          ))}
        </ul>
        <aside className="side">
          <div className="card">
            <h3 className="side-title">Certifications</h3>
            <ul className="plain small">
              {certifications.map((c) => (
                <li key={c.name}>
                  {c.url ? <a href={c.url} target="_blank" rel="noreferrer">{c.name}</a> : c.name}
                  <span className="muted"> · {c.org}{c.year ? `, ${c.year}` : ''}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="card">
            <h3 className="side-title">Languages</h3>
            <ul className="plain small">{languages.map((l) => <li key={l}>{l}</li>)}</ul>
          </div>
        </aside>
      </div>
    </Section>
  );
}

function Automation() {
  return (
    <Section id="automation" icon={Bot} title="AI Engineering & Automation" intro="LLM services, scheduled pipelines and alerts I have built and run, taken from the projects above.">
      <div className="grid grid-3">
        {automations.map((a, i) => (
          <div key={a.title} className="card auto-card reveal">
            <span className="auto-num">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="card-title">{a.title}</h3>
            <p className="kicker">{a.where}</p>
            <p className="small">{a.how}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" icon={Sparkles} title="Skills" intro="Tools I have used in delivered work, grouped by what they are for.">
      <div className="grid grid-3">
        {skills.map((s) => (
          <div key={s.group} className="card reveal">
            <h3 className="card-title">{s.group}</h3>
            <Tags items={s.items} />
          </div>
        ))}
      </div>
    </Section>
  );
}

function EmailCopy({ email }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(email); } catch { window.prompt('Copy my email', email); }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return (
    <div className="email-row">
      <Mail size={16} /><a href={`mailto:${email}`}>{email}</a>
      <button className="icon-btn" onClick={copy} aria-label="Copy email address">{copied ? <Check size={16} /> : <Copy size={16} />}</button>
    </div>
  );
}

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 900);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <button className={`to-top ${show ? 'on' : ''}`} onClick={() => window.scrollTo({ top: 0 })} aria-label="Back to top">
      <ArrowUp size={18} />
    </button>
  );
}

function Contact() {
  const { links } = profile;
  const channels = [
    { icon: Mail, label: 'Email', url: `mailto:${links.email}` },
    { icon: Linkedin, label: 'LinkedIn', url: links.linkedin },
    { icon: Github, label: 'GitHub', url: links.github },
    { icon: GraduationCap, label: 'Google Scholar', url: links.scholar },
    { icon: PenLine, label: 'Medium', url: links.medium },
    { icon: Send, label: 'Telegram', url: links.telegram },
    { icon: MessageCircle, label: 'WhatsApp', url: links.whatsapp },
    { icon: Phone, label: 'Call', url: `tel:${links.phone.replace(/\s/g, '')}` },
  ];
  return (
    <Section id="contact" icon={Mail} title="Contact">
      <div className="contact card reveal">
        <div>
          <h3>Let’s work together</h3>
          <p className="muted">{profile.availability}. I usually reply within a day.</p>
          <EmailCopy email={links.email} />
          <div className="hero-actions">
            <a className="btn btn-primary" href={`mailto:${links.email}`}><Mail size={16} /> Email me</a>
            <a className="btn btn-ghost" href={profile.cv} target="_blank" rel="noreferrer"><Download size={16} /> Download CV</a>
          </div>
        </div>
        <div className="channels">
          {channels.map(({ icon: Icon, label, url }) => (
            <a key={label} className="channel" href={url} target={url.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
              <Icon size={18} /> <span>{label}</span> <ArrowUpRight size={14} className="channel-arrow" />
            </a>
          ))}
        </div>
      </div>
    </Section>
  );
}

const SECTIONS = { experience: Experience, projects: Projects, automation: Automation, research: Research, teaching: Teaching, education: Education, skills: Skills, contact: Contact };

export default function App() {
  const [view, setViewState] = useState(initialView);
  const [theme, setThemeState] = useState(initialTheme);
  const order = ORDER[view];

  const setView = (v) => { setViewState(v); store.set('view', v); };
  const setTheme = (t) => { setThemeState(t); store.set('theme', t); };

  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  useReveal();

  return (
    <>
      <Nav view={view} setView={setView} theme={theme} setTheme={setTheme} order={order} />
      <main className="container">
        <Hero view={view} />
        {order.map((id) => { const Block = SECTIONS[id]; return <Block key={id} />; })}
      </main>
      <BackToTop />
      <footer className="footer">
        <p>© {new Date().getFullYear()} {profile.name} · Built with React</p>
      </footer>
    </>
  );
}
