import Image from "next/image";
import {
  about,
  experiences,
  firstRepoYear,
  profile,
  projects,
  type Experience,
  type Project,
} from "./data";
import { BrandMark } from "./brand-mark";
import { ContactForm } from "./contact-form";
import { ProjectIndex } from "./project-index";
import { ThemeSwitcher } from "./theme-switcher";
import { TimelineScroll } from "./timeline-scroll";

const techCount = new Set(projects.flatMap((p) => p.stack)).size;
const figures = [
  // Seuls les projets avec une démo publique comptent (Deckbuilder n'en a pas).
  { value: projects.filter((p) => p.demo).length, label: "projets en ligne", color: "sky" },
  { value: techCount, label: "technos", color: "lime" },
  { value: firstRepoYear, label: "premier dépôt", color: "lilac" },
] as const;
// Liens vers d'autres sites : nouvel onglet, sans accès de la page ouverte à celle-ci.
const external = { target: "_blank", rel: "noopener noreferrer" } as const;

const stackMarquee = [
  "Next.js",
  "NestJS",
  "PostgreSQL",
  "Prisma",
  "Supabase",
  "React",
  "Playwright",
  "Vitest",
  "Docker",
];

export default function Home() {
  const contacts = [
    { label: profile.email, href: `mailto:${profile.email}`, external: false },
    { label: "GitHub", href: profile.github, external: true },
    profile.linkedin && { label: "LinkedIn", href: profile.linkedin, external: true },
  ].filter(Boolean) as { label: string; href: string; external: boolean }[];

  return (
    <>
      <header className="nav wrap">
        <a href="#" className="brand">
          <BrandMark className="brand-mark" />
          <span className="brand-name">
            <span className="brand-full">{profile.name}</span>
            <span className="brand-short">{profile.shortName}</span>
          </span>
        </a>
        <nav className="nav-links" aria-label="Sections">
          <a href="#projets">
            <span className="jp" aria-hidden>
              作品
            </span>
            Projets
          </a>
          <a href="#contact">
            <span className="jp" aria-hidden>
              連絡
            </span>
            Contact
          </a>
        </nav>
      </header>

      <main>
        <section className="hero wrap">
          <div>
            <div className="sun only-japon" aria-hidden />
            <p className="eyebrow">
              <span className="only-sobre">{profile.role}</span>
              <span className="only-brutal">● {profile.role}</span>
            </p>
            <h1 className="hero-title">
              <span className="only-sobre">{profile.headlines.sobre}</span>
              <span className="only-japon">{profile.headlines.japon}</span>
              <span className="only-brutal">
                Salut, moi c&apos;est <mark>{profile.name.split(" ")[0]}</mark>.
              </span>
            </h1>
            <p className="hero-intro">{profile.intro}</p>
            <div className="cta">
              <a href="#contact" className="btn btn-primary">
                Proposer une mission
              </a>
              <a href="#projets" className="btn">
                Voir les projets
              </a>
              <a href={profile.cv} className="btn" download>
                Télécharger mon CV
              </a>
            </div>
          </div>
          <div className="vert only-japon" aria-hidden>
            作品集・二〇二六
          </div>
          <aside className="statcard only-brutal" aria-label="Fiche perso">
            <span className="sticker">fiche perso</span>
            <h2>{profile.name}</h2>
            <dl>
              <div>
                <dt>Classe</dt>
                <dd>Full-stack</dd>
              </div>
              <div>
                <dt>Langue</dt>
                <dd>TypeScript</dd>
              </div>
              <div>
                <dt>Projets</dt>
                <dd>{projects.length}</dd>
              </div>
            </dl>
          </aside>
        </section>

        <div className="marquee only-brutal" aria-hidden>
          <div className="marquee-track">
            {[...stackMarquee, ...stackMarquee].map((s, i) => (
              <span key={i}>{s}</span>
            ))}
          </div>
        </div>

        <section id="presentation" className="section about wrap">
          <h2 className="section-label">
            <span className="jp" aria-hidden>
              紹介
            </span>
            <span className="jp-sub">Présentation</span>
          </h2>
          <div className="about-body">
            <div className="about-photo">
              <Image
                src="/about/matthias.jpg"
                alt={profile.name}
                width={400}
                height={500}
                sizes="13rem"
              />
            </div>
            <p className="about-lead">{about.paragraphs[0]}</p>
            <div className="about-text">
              {about.paragraphs.slice(1).map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="about-more">
              <dl className="about-facts">
                {about.facts.map((f) => (
                  <div key={f.label}>
                    <dt>{f.label}</dt>
                    <dd>{f.value}</dd>
                  </div>
                ))}
              </dl>
              <TimelineScroll label="Parcours">
                <ol className="about-timeline">
                  {about.timeline.map((t) => (
                    <li key={t.what}>
                      <span className="about-when">{t.when}</span>
                      <span className="about-what">{t.what}</span>
                      {t.where && <span className="about-where">{t.where}</span>}
                    </li>
                  ))}
                </ol>
              </TimelineScroll>
            </div>
          </div>
        </section>

        <section id="experience" className="section wrap">
          <h2 className="section-label">
            <span className="jp" aria-hidden>
              経歴
            </span>
            <span className="jp-sub">Expérience</span>
          </h2>
          <ol className="jobs">
            {experiences.map((x) => (
              <JobCard key={x.company + x.period} job={x} />
            ))}
          </ol>
        </section>

        <section id="projets" className="section wrap">
          <div className="section-side">
            <h2 className="section-label">
              <span className="jp" aria-hidden>
                作品
              </span>
              <span className="jp-sub">Projets choisis</span>
            </h2>
            <ProjectIndex
              items={projects.map(({ slug, kanji, name, period }) => ({
                slug,
                kanji,
                name,
                period,
              }))}
            />
          </div>
          <dl className="figures only-brutal">
            {figures.map((f) => (
              <div key={f.label} data-color={f.color}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
          <div className="projects">
            {projects.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </div>
        </section>
      </main>

      <footer id="contact" className="contact">
        <div className="wrap">
          <div className="contact-inner">
            <h2 className="section-label contact-label">
              <span className="jp" aria-hidden>
                連絡
              </span>
              <span className="jp-sub">Contact</span>
            </h2>
            <div>
              <h2>
                <span className="only-sobre">Travaillons ensemble.</span>
                <span className="only-japon">Un projet, une question, un café ?</span>
                <span className="only-brutal">On construit un truc ?</span>
              </h2>
              <p>
                Une mission freelance, une collaboration, ou envie de voir le code d&apos;un dépôt
                privé ? Écris-moi ici.
              </p>
              <ContactForm fallbackEmail={profile.email} />
              <ul>
                {contacts.map((c) => (
                  <li key={c.href}>
                    <a href={c.href} className="link" {...(c.external ? external : {})}>
                      {c.label}
                    </a>
                  </li>
                ))}
              </ul>
              <a href={profile.cv} className="btn contact-cv" download>
                Télécharger mon CV
              </a>
            </div>
          </div>
          <p className="footer">© 2026 {profile.name}</p>
        </div>
      </footer>

      <ThemeSwitcher />
    </>
  );
}

function ProjectCard({ project: p, index }: { project: Project; index: number }) {
  return (
    <article id={p.slug} className="project" data-color={p.color}>
      {p.sticker && <span className="sticker only-brutal">{p.sticker}</span>}
      <div className="project-num" aria-hidden>
        {p.kanji}
      </div>
      {p.image ? (
        <div className={`shot${p.image.portrait ? " portrait" : ""}`}>
          <Image
            src={p.image.src}
            alt={p.image.alt}
            width={p.image.width}
            height={p.image.height}
            sizes={
              index === 0
                ? "(min-width: 1024px) 720px, (min-width: 768px) 480px, 100vw"
                : "(min-width: 1024px) 600px, (min-width: 768px) 480px, 100vw"
            }
            priority={index === 0}
          />
        </div>
      ) : (
        <div className="shot">
          <div className="shot-wip">
            <span className="shot-wip-title">Chantier en cours</span>
            <span>Capture et démo à venir</span>
          </div>
        </div>
      )}
      <div className="project-body">
        <div className="meta">
          <span>{p.tagline}</span>
          <span>{p.period}</span>
        </div>
        <h3>{p.name}</h3>
        <p className="summary">{p.summary}</p>
        <ul className="highlights">
          {p.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
        <ul className="stack">
          {p.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <div className="links">
          {p.demo && (
            <a href={p.demo} className="link" {...external}>
              Voir la démo ↗
            </a>
          )}
          {p.code && (
            <a href={p.code} className="link" {...external}>
              Code source ↗
            </a>
          )}
          {!p.code && <span className="muted">Code privé, sur demande</span>}
          {p.note && <span className="muted">{p.note}</span>}
        </div>
      </div>
    </article>
  );
}

function JobCard({ job: x }: { job: Experience }) {
  return (
    <li className="job" data-color={x.color}>
      <div className="job-side">
        <span className="job-period">{x.period}</span>
        {x.place && <span className="job-place">{x.place}</span>}
      </div>
      <div className="job-body">
        <p className="job-company">{x.company}</p>
        <h3>{x.role}</h3>
        {x.context && <p className="summary">{x.context}</p>}
        {x.achievements.length > 0 && (
          <ul className="highlights">
            {x.achievements.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        )}
        {x.stack.length > 0 && (
          <ul className="stack">
            {x.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        )}
      </div>
    </li>
  );
}
