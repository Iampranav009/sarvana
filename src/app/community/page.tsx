import type { Metadata } from "next";
import { Wordmark } from "@/components/Wordmark";
import "./community.css";

export const metadata: Metadata = {
  title: "Sarvana Community — Builders, Founders, Creators",
  description:
    "The Sarvana community: events, meetups, hackathons and workshops for builders, founders and creators. Build bold. Grow faster.",
  alternates: { canonical: "https://community.sarvanaa.in/" },
  openGraph: {
    title: "Sarvana Community — Builders, Founders, Creators",
    description:
      "Events, meetups, hackathons and workshops for builders, founders and creators, hosted by Sarvana.",
    url: "https://community.sarvanaa.in/",
    siteName: "Sarvana Community",
    type: "website",
    locale: "en_IN",
  },
};

const INSTAGRAM = "https://www.instagram.com/sarvanaa.in/";
const MAIN_SITE = "https://sarvanaa.in";

const services = [
  ["Web Design & Development", "Fast, bold websites that turn visitors into customers."],
  ["App Development", "Mobile and web apps built for real users and real growth."],
  [
    "AI Agents & Automation",
    "AI agents and workflow automation that save time and scale support, sales and operations.",
  ],
  [
    "CRM & Internal Tools",
    "Custom CRM and internal systems that keep teams and customers organised.",
  ],
  ["E-commerce", "Online stores with smooth checkout, payments and growth built in."],
  [
    "Brand Design & Social Media",
    "Logos, brand identity and social content that make businesses look sharper.",
  ],
  ["Custom Software & SaaS", "Custom software and SaaS products, from idea to launch."],
  [
    "Cloud & Integrations",
    "Cloud deployment and integrations that connect your tools and keep them running.",
  ],
] as const;

const hostCards = [
  [
    "Hackathons",
    "Build fast, in teams, against the clock — and demo something real at the end.",
  ],
  [
    "Workshops",
    "Hands-on sessions on web, apps, AI agents and the tools builders actually use.",
  ],
  [
    "Meetups",
    "Founders, developers and creators in one room — ideas, feedback and real connections.",
  ],
  [
    "Demo days",
    "Show what you shipped, get honest feedback, and find your first users and collaborators.",
  ],
] as const;

function Cards({ items }: { items: readonly (readonly [string, string])[] }) {
  return (
    <div className="comm-grid">
      {items.map(([title, text], index) => (
        <article className="comm-card" key={title}>
          <p className="comm-num">{String(index + 1).padStart(2, "0")}</p>
          <h3>{title}</h3>
          <p>{text}</p>
        </article>
      ))}
    </div>
  );
}

export default function CommunityPage() {
  return (
    <div className="comm-page">
      <header className="comm-header">
        <div className="comm-wrap comm-nav">
          <a href="#top" aria-label="Sarvana Community home">
            <Wordmark className="comm-logo" priority />
          </a>
          <nav className="comm-links" aria-label="Page">
            <a href="#about">Community</a>
            <a href="#services">Services</a>
            <a href="#events">Events</a>
            <a href="#host">What we host</a>
          </nav>
          <a className="comm-btn" href={INSTAGRAM} target="_blank" rel="noopener">
            Join us
          </a>
        </div>
      </header>

      <main id="top">
        <div className="comm-hero">
          <div className="comm-wrap">
            <p className="comm-eyebrow">Sarvana Community</p>
            <h1>
              Builders.
              <br />
              Founders.
              <br />
              <span className="comm-cyan">Creators.</span>
            </h1>
            <p className="comm-lead">
              One community for the people building what’s next — events,
              meetups, hackathons and workshops, hosted by Sarvana.
            </p>
            <div className="comm-cta">
              <a className="comm-btn" href={INSTAGRAM} target="_blank" rel="noopener">
                Join the community
              </a>
              <a className="comm-btn comm-ghost" href="#events">
                See events
              </a>
            </div>
          </div>
        </div>

        <section className="comm-section" id="about">
          <div className="comm-wrap">
            <h2>
              About the <span className="comm-cyan">community</span>
            </h2>
            <p className="comm-sub">
              Sarvana is a creative technology studio that designs and builds
              websites, apps, AI agents, CRM and e-commerce systems. The
              Sarvana community is where that energy goes public — a place to
              meet other builders, learn in the open, ship real things and
              grow together.
            </p>
            <p className="comm-sub">
              Whether you’re a student shipping your first project, a founder
              building a company, or a creator growing a brand, you belong
              here. Build bold. Grow faster.
            </p>
          </div>
        </section>

        <section className="comm-section" id="services">
          <div className="comm-wrap">
            <h2>
              Our <span className="comm-cyan">services</span>
            </h2>
            <p className="comm-sub">
              What Sarvana builds for ambitious businesses — from first idea to
              launch and growth.
            </p>
            <Cards items={services} />
            <div className="comm-cta comm-cta-spaced">
              <a className="comm-btn" href={MAIN_SITE} target="_blank" rel="noopener">
                Start a project
              </a>
              <a className="comm-btn comm-ghost" href={INSTAGRAM} target="_blank" rel="noopener">
                DM “BUILD” on Instagram
              </a>
            </div>
          </div>
        </section>

        <section className="comm-section" id="events">
          <div className="comm-wrap">
            <h2>
              Upcoming <span className="comm-cyan">events</span>
            </h2>
            <p className="comm-sub">
              Every Sarvana event will be announced and hosted here.
            </p>
            <div className="comm-events-empty">
              <p className="comm-big">
                New events
                <br />
                dropping soon
              </p>
              <p>
                We’re lining up the first community events. Follow along so you
                don’t miss the announcement — and if you want to bring an event
                to the community, talk to us.
              </p>
              <div className="comm-cta comm-cta-center">
                <a className="comm-btn" href={INSTAGRAM} target="_blank" rel="noopener">
                  Get event updates
                </a>
                <a className="comm-btn comm-ghost" href={INSTAGRAM} target="_blank" rel="noopener">
                  Host an event with Sarvana
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="comm-section" id="host">
          <div className="comm-wrap">
            <h2>
              What we <span className="comm-cyan">host</span>
            </h2>
            <Cards items={hostCards} />
          </div>
        </section>

        <section className="comm-section">
          <div className="comm-wrap">
            <h2>
              Join the <span className="comm-cyan">community</span>
            </h2>
            <p className="comm-sub">
              DM us <strong>“BUILD”</strong> on Instagram and tell us what
              you’re working on. That’s your way in.
            </p>
            <div className="comm-cta comm-cta-spaced">
              <a className="comm-btn" href={INSTAGRAM} target="_blank" rel="noopener">
                DM “BUILD” on Instagram
              </a>
              <a className="comm-btn comm-ghost" href={MAIN_SITE} target="_blank" rel="noopener">
                Visit sarvanaa.in
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="comm-footer">
        <div className="comm-wrap comm-foot">
          <Wordmark className="comm-foot-logo" />
          <p>Build bold. Grow faster.</p>
          <p>
            <a href={MAIN_SITE} target="_blank" rel="noopener">
              sarvanaa.in
            </a>{" "}
            ·{" "}
            <a href={INSTAGRAM} target="_blank" rel="noopener">
              @sarvanaa.in
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
