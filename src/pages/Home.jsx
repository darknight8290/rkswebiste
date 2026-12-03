import "./Home.css";
import { useEffect, useState } from "react";
import HeroRibbon from "../components/HeroRibbon/HeroRibbon";
import Reveal from "../components/Reveal/Reveal";
import MusicLicences from "../components/MusicLicences/MusicLicences";
import { Link } from "react-router-dom";
import serviceData from "../data/servicesData";

import {
  ShieldCheck,
  Users,
  Building2,
  Eye,
  Award,
  Handshake,
  ArrowUpRight,
  BriefcaseBusiness,
  ClipboardList,
  PhoneCall,
  Plus,
} from "lucide-react";

/* SERVICES */
const serviceIcons = [
  Users,
  Building2,
  Building2,
  BriefcaseBusiness,
  ShieldCheck,
  Eye,
  ShieldCheck,
];

const services = serviceData.map((service, index) => ({
  ...service,
  icon: serviceIcons[index] || ShieldCheck,
}));

/* VALUES */
const values = [
  {
    number: "01",
    title: "Trust & Integrity",
    description:
      "Honest, accountable people you can rely on with your property, your staff and your guests.",
    icon: ShieldCheck,
  },
  {
    number: "02",
    title: "Disciplined Team",
    description:
      "Alert, well-presented guards who follow procedure and stay calm under pressure.",
    icon: Users,
  },
  {
    number: "03",
    title: "Client First",
    description:
      "We listen first, then build security around your site, your schedule and your needs.",
    icon: Handshake,
  },
  {
    number: "04",
    title: "Consistent Standards",
    description:
      "The same professional service on the first day and on every day after.",
    icon: Award,
  },
];

/* PROCESS */
const process = [
  {
    number: "01",
    title: "Understand",
    description:
      "We discuss your premises, timings, risks and expectations before anything else.",
    icon: Eye,
  },
  {
    number: "02",
    title: "Plan",
    description:
      "We shape the right team size, shifts and duties for your exact requirements.",
    icon: ClipboardList,
  },
  {
    number: "03",
    title: "Deploy",
    description:
      "Briefed, uniformed guards take their posts with clear instructions and responsibilities.",
    icon: ShieldCheck,
  },
  {
    number: "04",
    title: "Support",
    description:
      "We stay in touch, listen to feedback and adjust as your needs change.",
    icon: PhoneCall,
  },
];

/* PROJECTS */
const projects = [
  {
    title: "Clutural & Community Events",
    category: "OFFICES & COMMERCIAL SITES",
    image: "https://res.cloudinary.com/k2adrkfy/image/upload/v1796127545/WELCOME_GATE_GUARDS.jpg",
  },
  {
    title: "Professional Guarding",
    category: "TRAINED SECURITY PERSONNEL",
    image: "/images/live-site/live-security-team.png",
  },
  {
    title: "Event Protection",
    category: "WEDDINGS & LIVE EVENTS",
    image: "/images/live-site/live-event-security.jpg",
  },
];

/* BLOG */
const articles = [
  {
    category: "TECHNOLOGY",
    date: "INSIGHTS & UPDATES",
    title: "The Role of Technology in Modern Security",
    description:
      "How monitoring and technology work alongside trained guards to keep places safer.",
    image: "/images/live-site/live-security-technology.jpg",
  },
  {
    category: "CORPORATE",
    date: "INSIGHTS & UPDATES",
    title: "Creating Safer Commercial Environments",
    description:
      "Why a professional security approach matters for workplaces, staff and business continuity.",
    image: "/images/live-site/live-commercial-security.jpg",
  },
  {
    category: "COMMUNITY",
    date: "INSIGHTS & UPDATES",
    title: "Building a Culture of Safety Together",
    description:
      "Awareness, responsibility and cooperation: the human side of keeping people safe.",
    image: "/images/live-site/live-community-security.jpg",
  },
];

/* LEADERSHIP */
const leaders = [
  {
    name: "Narendra Singh Bhadoria",
    role: "Founder, Director & CEO",
    description:
      "Leads Royal Kings Security with a belief that trust, discipline and excellence are what real protection is built on.",
    image: "/images/live-site/live-narendra.jpg",
  },
  {
    name: "Ashok Choudhary",
    role: "Co-founder",
    description:
      "Keeps operations reliable and every deployment professional, from the first briefing to the last shift.",
    image: "/images/live-site/live-ashok.jpg",
  },
];

/* =========================================
   SERVICE DECK
========================================= */

function ServiceDeck({ services: items }) {
  const [active, setActive] = useState(0);

  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(max-width: 900px)").matches
      : false
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 900px)");

    const handleScreenChange = (event) => {
      setIsMobile(event.matches);
    };

    setIsMobile(mediaQuery.matches);

    mediaQuery.addEventListener("change", handleScreenChange);

    return () => {
      mediaQuery.removeEventListener("change", handleScreenChange);
    };
  }, []);

  const pad = (n) => String(n).padStart(2, "0");

  return (
    <div
      className={`spanel ${isMobile ? "spanel-mobile" : ""}`}
      role="list"
    >
      {items.map((service, i) => {
        const Icon = service.icon;
        const isOpen = isMobile || i === active;

        return (
          <article
            key={service.slug || service.title}
            role="listitem"
            tabIndex={0}
            className={`spanel-item${isOpen ? " is-open" : ""}`}
            onMouseEnter={() => {
              if (!isMobile) setActive(i);
            }}
            onFocus={() => {
              if (!isMobile) setActive(i);
            }}
            onClick={() => {
              if (!isMobile) setActive(i);
            }}
          >
            <img
              src={service.image}
              alt={service.title}
              loading="lazy"
              decoding="async"
              draggable="false"
            />

            <span className="spanel-shade" />

            <span className="spanel-num">
              {pad(i + 1)}
            </span>

            <span className="spanel-name">
              {service.title}
            </span>

            <Plus
              className="spanel-plus"
              size={22}
              strokeWidth={1.6}
            />

            <div
              className="spanel-open"
              aria-hidden={!isOpen}
            >
              <div className="spanel-open-top">
                <span className="spanel-tag">
                  {service.tag}
                </span>

                <Icon size={23} strokeWidth={1.5} />
              </div>

              <h3>{service.title}</h3>

              <p>{service.description}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}

/* =========================================
   HOME PAGE
========================================= */

function Home() {
  return (
    <main className="home-page">

      {/* HERO */}
      <HeroRibbon />

      {/* ABOUT */}
      <section className="home-about">
        <Reveal>
          <div className="home-section-top">
            <span>01 / WHO WE ARE</span>
            <span>ROYAL KINGS SECURITY</span>
          </div>
        </Reveal>

        <div className="about-preview-content">
          <Reveal animation="reveal-left">
            <div className="about-preview-heading">
              <span className="about-small-label">
                ABOUT RKS
              </span>

              <h2>
                Guarding what
                <br />
                <em>matters most.</em>
              </h2>
            </div>
          </Reveal>

          <Reveal>
            <div className="about-preview-description">
              <p>
                Royal Kings Security provides disciplined, dependable security
                for businesses, events, institutions and families across
                Rajasthan. Our focus never changes: your people and property
                protected, and your peace of mind intact.
              </p>

              <p>
                Real security begins with understanding. Every site, guest list
                and entrance is different, so we study the place and the people
                before we place a single guard.
              </p>

              <Link to="/about" className="home-text-link">
                DISCOVER OUR STORY <ArrowUpRight size={17} />
              </Link>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <div className="about-preview-bottom">
            <span>TRUST & SAFETY</span>
            <span>DISCIPLINED TEAM</span>
            <span>CLIENT COMMITMENT</span>
          </div>
        </Reveal>
      </section>

      {/* SERVICES */}
      <section className="home-services">
        <Reveal>
          <div className="home-section-top light">
            <span>02 / WHAT WE DO</span>
            <span>OUR SERVICES</span>
          </div>
        </Reveal>

        <div className="home-heading-row">
          <Reveal animation="reveal-left">
            <div>
              <span className="home-eyebrow">
                WHAT WE PROTECT
              </span>

              <h2>
                Protection for
                <br />
                <em>every place.</em>
              </h2>
            </div>
          </Reveal>

          <Reveal>
            <p>
              From wedding venues and shopping malls to government offices and
              hotels, our guards bring a calm, visible and professional
              presence wherever safety matters.
            </p>
          </Reveal>
        </div>

        <ServiceDeck services={services} />

        <Link
          to="/services"
          className="home-text-link light-link"
        >
          EXPLORE ALL SERVICES <ArrowUpRight size={17} />
        </Link>
      </section>

      {/* WHY CHOOSE RKS */}
      <section className="home-values">
        <Reveal>
          <div className="home-section-top">
            <span>03 / OUR APPROACH</span>
            <span>WHY ROYAL KINGS SECURITY</span>
          </div>
        </Reveal>

        <div className="home-heading-row">
          <Reveal animation="reveal-left">
            <div>
              <span className="home-eyebrow">
                WHY CLIENTS CHOOSE US
              </span>

              <h2>
                Vigilance, built
                <br />
                <em>on values.</em>
              </h2>
            </div>
          </Reveal>

          <Reveal>
            <p>
              Strong security is more than uniforms and gates. It is
              discipline, honesty and a team that shows up ready, every single
              shift.
            </p>
          </Reveal>
        </div>

        <div className="home-values-grid">
          {values.map((value) => {
            const Icon = value.icon;

            return (
              <Reveal key={value.number}>
                <div className="home-value-card">
                  <span className="home-value-number">
                    {value.number}
                  </span>

                  <Icon size={30} strokeWidth={1.4} />

                  <h3>{value.title}</h3>

                  <p>{value.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* HOW WE WORK */}
      <section className="home-process">
        <Reveal>
          <div className="home-section-top">
            <span>04 / HOW WE WORK</span>
            <span>OUR PROTECTION PROCESS</span>
          </div>
        </Reveal>

        <div className="home-heading-row">
          <Reveal animation="reveal-left">
            <div>
              <span className="home-eyebrow">
                FROM FIRST CALL TO FULL COVER
              </span>

              <h2>
                A clear plan,
                <br />
                <em>before every post.</em>
              </h2>
            </div>
          </Reveal>

          <Reveal>
            <p>
              Every assignment follows a simple, structured path, so you always
              know who is protecting what, and why.
            </p>
          </Reveal>
        </div>

        <div className="route">
          {process.map((step) => {
            const Icon = step.icon;

            return (
              <Reveal key={step.number}>
                <div className="route-stop">
                  <div className="route-node">
                    <Icon size={32} strokeWidth={1.4} />
                    <b>{step.number}</b>
                  </div>

                  <div className="route-body">
                    <span className="route-label">
                      CHECKPOINT {step.number}
                    </span>

                    <h3>{step.title}</h3>

                    <p>{step.description}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* PROJECT SHOWCASE */}
      <section className="home-projects">
        <Reveal>
          <div className="home-section-top">
            <span>05 / OUR WORK</span>
            <span>PROJECT SHOWCASE</span>
          </div>
        </Reveal>

        <div className="home-heading-row">
          <Reveal animation="reveal-left">
            <div>
              <span className="home-eyebrow">
                OUR WORK IN THE FIELD
              </span>

              <h2>
                Seen on guard,
                <br />
                <em>trusted on duty.</em>
              </h2>
            </div>
          </Reveal>

          <Reveal>
            <p>
              A look at the places we protect, from busy commercial sites to
              celebrations that need calm, discreet security.
            </p>
          </Reveal>
        </div>

        <div className="home-project-grid">
          {projects.map((project, index) => (
            <Reveal key={project.title}>
              <article className="home-project-card">
                <div className="home-project-image">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    draggable="false"
                  />

                  <span>0{index + 1}</span>
                </div>

                <div className="home-project-info">
                  <span>{project.category}</span>

                  <h3>{project.title}</h3>

                  <ArrowUpRight size={20} />
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Link to="/projects" className="home-text-link">
          VIEW ALL PROJECTS <ArrowUpRight size={17} />
        </Link>
      </section>

      {/* BLOG */}
      <section className="home-blog">
        <Reveal>
          <div className="home-section-top">
            <span>06 / INSIGHTS & UPDATES</span>
            <span>THE RKS JOURNAL</span>
          </div>
        </Reveal>

        <div className="home-heading-row">
          <Reveal animation="reveal-left">
            <div>
              <span className="home-eyebrow">
                SECURITY INSIGHTS
              </span>

              <h2>
                Stay informed,
                <br />
                <em>stay secure.</em>
              </h2>
            </div>
          </Reveal>

          <Reveal>
            <p>
              Practical thoughts on safety, awareness and modern security,
              written to help you make smarter decisions for your people and
              premises.
            </p>
          </Reveal>
        </div>

        <div className="home-blog-grid">
          {articles.map((article) => (
            <Reveal key={article.title}>
              <article className="home-blog-card">
                <div className="home-blog-image">
                  <img
                    src={article.image}
                    alt={article.title}
                    loading="lazy"
                    decoding="async"
                    draggable="false"
                  />

                  <span className="home-blog-pill">
                    {article.category}
                  </span>
                </div>

                <div className="home-blog-content">
                  <div className="home-blog-meta">
                    <span>{article.date}</span>
                  </div>

                  <h3>{article.title}</h3>

                  <p>{article.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Link to="/blog" className="home-text-link">
          READ THE JOURNAL <ArrowUpRight size={17} />
        </Link>
      </section>

      {/* LEADERSHIP */}
      <section className="home-leadership">
        <Reveal>
          <div className="home-section-top">
            <span>07 / LEADERSHIP</span>
            <span>THE PEOPLE BEHIND RKS</span>
          </div>
        </Reveal>

        <div className="home-heading-row">
          <Reveal animation="reveal-left">
            <div>
              <span className="home-eyebrow">
                OUR LEADERSHIP
              </span>

              <h2>
                Led by discipline,
                <br />
                <em>driven by trust.</em>
              </h2>
            </div>
          </Reveal>

          <Reveal>
            <p>
              Our leaders set the standard for every guard on duty: be present,
              be professional, be dependable.
            </p>
          </Reveal>
        </div>

        <div className="home-leaders-grid">
          {leaders.map((leader) => (
            <Reveal key={leader.name}>
              <article className="home-leader-card">
                <div className="home-leader-image">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    loading="lazy"
                    decoding="async"
                    draggable="false"
                  />
                </div>

                <div className="home-leader-info">
                  <span>{leader.role}</span>

                  <h3>{leader.name}</h3>

                  <p>{leader.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CAREERS */}
      <section className="home-career">
        <Reveal>
          <div className="home-section-top">
            <span>08 / OPPORTUNITIES</span>
            <span>CAREERS AT RKS</span>
          </div>
        </Reveal>

        <div className="career-preview-content">
          <Reveal animation="reveal-left">
            <div className="career-preview-heading">
              <span>JOIN THE TEAM</span>

              <h2>
                Serve with
                <br />
                <em>pride.</em>
              </h2>
            </div>
          </Reveal>

          <Reveal>
            <div className="career-preview-description">
              <BriefcaseBusiness
                size={32}
                strokeWidth={1.3}
              />

              <p>
                If you value discipline, responsibility and protecting others,
                a career with Royal Kings Security could be your next step.
                Join a team that takes its duty seriously.
              </p>

              <Link to="/career" className="home-text-link">
                EXPLORE CAREERS <ArrowUpRight size={17} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* MUSIC LICENCES (PPL / IPRS / NOVEX) */}
      <MusicLicences />

      {/* FINAL CALL TO ACTION */}
      <section className="home-cta">
        <Reveal>
          <div className="home-cta-frame">
            <span className="home-eyebrow">
              READY WHEN YOU ARE
            </span>

            <h2>
              Sleep easy.
              <br />
              <em>We've got the watch.</em>
            </h2>

            <p>
              Tell us what you need to protect. We'll listen, plan and
              recommend security that fits your needs, with no pressure and no
              guesswork.
            </p>

            <Link to="/contact" className="home-cta-button">
              REQUEST A QUOTE <ArrowUpRight size={18} />
            </Link>
          </div>
        </Reveal>
      </section>

    </main>
  );
}

export default Home;