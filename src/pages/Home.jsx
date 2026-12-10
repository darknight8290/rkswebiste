
import "./Home.css";
import HeroRibbon from "../components/HeroRibbon/HeroRibbon";
import Reveal from "../components/Reveal/Reveal";
import MusicLicences from "../components/MusicLicences/MusicLicences";
import { Link } from "react-router-dom";
import serviceData from "../data/servicesData";
import ServiceHand from "../components/ServiceHand/ServiceHand";
import { optimizeCloudinaryImage } from "../utils/imageUrl";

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
} from "lucide-react";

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

const projects = [
  {
    title: "Clutural & Community Events",
    category: "OFFICES & COMMERCIAL SITES",
    image:
      "https://res.cloudinary.com/k2adrkfy/image/upload/v1796127545/WELCOME_GATE_GUARDS.jpg",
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

const leaders = [
  {
    name: "Narendra Singh Bhadoriya",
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

/* HOME PAGE */

function Home() {
  return (
    <main className="home-page">
      <HeroRibbon />

      {/* SERVICES */}
      <section className="home-services">
        <div className="home-heading-row">
          <Reveal animation="reveal-left">
            <div className="home-heading-copy">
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

        <ServiceHand services={services} />

        <Link to="/services" className="home-text-link light-link">
          EXPLORE ALL SERVICES <ArrowUpRight size={17} />
        </Link>
      </section>

      {/* PROJECTS */}
      <section className="home-projects">
        <div className="home-heading-row">
          <Reveal animation="reveal-left">
            <div className="home-heading-copy">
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
                    src={optimizeCloudinaryImage(project.image, 1200)}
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
        <div className="home-heading-row">
          <Reveal animation="reveal-left">
            <div className="home-heading-copy">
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
                    src={optimizeCloudinaryImage(article.image, 900)}
                    alt={article.title}
                    loading="lazy"
                    decoding="async"
                    draggable="false"
                  />
                  <span className="home-blog-pill">{article.category}</span>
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
        <div className="home-heading-row">
          <Reveal animation="reveal-left">
            <div className="home-heading-copy">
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
                    src={optimizeCloudinaryImage(leader.image, 900)}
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
        <div className="career-preview-content">
          <Reveal animation="reveal-left">
            <div className="career-preview-heading">
              <h2>
                Serve with
                <br />
                <em>pride.</em>
              </h2>
            </div>
          </Reveal>

          <Reveal>
            <div className="career-preview-description">
              <BriefcaseBusiness size={32} strokeWidth={1.3} />

              <p>
                Bring discipline, responsibility and a commitment to
                protecting others. Join a team that takes its duty seriously.
              </p>

              <Link to="/career" className="home-text-link">
                EXPLORE CAREERS <ArrowUpRight size={17} />
              </Link>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <div className="home-photo-gallery career-photo-gallery">
            <div className="home-photo-frame">
              <img
                src="https://res.cloudinary.com/k2adrkfy/image/upload/v1796025345/WhatsApp_Image_2026-09-04_at_19.54.16.jpg"
                alt="Royal Kings Security team"
                loading="lazy"
                decoding="async"
                draggable="false"
              />
            </div>

            <div className="home-photo-frame">
              <img
                src="https://res.cloudinary.com/k2adrkfy/image/upload/v1796798201/DSC00091.jpg"
                alt="Royal Kings Security personnel"
                loading="lazy"
                decoding="async"
                draggable="false"
              />
            </div>
          </div>
        </Reveal>
      </section>

      {/* ABOUT RKS */}
      <section className="home-about">
        <div className="about-preview-content">
          <Reveal animation="reveal-left">
            <div className="about-preview-heading">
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
                Royal Kings Security delivers disciplined, dependable
                protection for businesses, events and institutions across
                Rajasthan. Every deployment begins by understanding the
                people, place and its needs.
              </p>

              <Link to="/about" className="home-text-link">
                DISCOVER OUR STORY <ArrowUpRight size={17} />
              </Link>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <div className="home-photo-gallery about-photo-gallery">
            {/* IMAGE 1 */}
            <div className="home-photo-frame">
              <img
                src="https://res.cloudinary.com/k2adrkfy/image/upload/v1796800362/rks-security-team-compressed.webp"
                alt="Royal Kings Security team"
                loading="lazy"
                decoding="async"
                draggable="false"
              />
            </div>

            {/* IMAGE 2 */}
            <div className="home-photo-frame">
              <img
                src="https://res.cloudinary.com/k2adrkfy/image/upload/v1796036414/IMG_11.png"
                alt="Royal Kings Security personnel"
                loading="lazy"
                decoding="async"
                draggable="false"
              />
            </div>

            {/* IMAGE 3 */}
            <div className="home-photo-frame">
              <img
                src="https://res.cloudinary.com/k2adrkfy/image/upload/v1796801546/FIRE_MAN_8.jpg"
                alt="Fire safety personnel"
                loading="lazy"
                decoding="async"
                draggable="false"
              />
            </div>

            {/* IMAGE 4 */}
            <div className="home-photo-frame">
              <img
                src="https://res.cloudinary.com/k2adrkfy/image/upload/v1796801645/img_1.jpg"
                alt="Royal Kings Security operations"
                loading="lazy"
                decoding="async"
                draggable="false"
              />
            </div>

            {/* IMAGE 5 */}
            <div className="home-photo-frame">
              <img
                src="https://res.cloudinary.com/k2adrkfy/image/upload/v1796801697/img_3.jpg"
                alt="Royal Kings Security team at work"
                loading="lazy"
                decoding="async"
                draggable="false"
              />
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="about-preview-bottom">
            <span>TRUST & SAFETY</span>
            <span>DISCIPLINED TEAM</span>
            <span>CLIENT COMMITMENT</span>
          </div>
        </Reveal>
      </section>

      {/* WHY CHOOSE RKS */}
      <section className="home-values">
        <div className="home-heading-row">
          <Reveal animation="reveal-left">
            <div className="home-heading-copy">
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
                  <span className="home-value-number">{value.number}</span>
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
        <div className="home-heading-row">
          <Reveal animation="reveal-left">
            <div className="home-heading-copy">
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

      {/* MUSIC LICENCES */}
      <MusicLicences />

      {/* FINAL CTA */}
      <section className="home-cta">
        <Reveal>
          <div className="home-cta-frame">
            <span className="home-eyebrow">READY WHEN YOU ARE</span>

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
