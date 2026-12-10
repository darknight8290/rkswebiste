
import {
  ArrowUpRight,
  Award,
  MapPin,
  Quote,
  ShieldCheck,
  Star,
  Users,
} from "lucide-react";

import Reveal from "../components/Reveal/Reveal";
import "./Projects.css";

const celebrities = [
  {
    name: "Nora Fatehi",
    image: "/images/projects/nora-fatehi.jpg",
    note: "EVENT SECURITY",
  },
  {
    name: "Ameesha Patel",
    image: "/images/projects/ameesha-patel.jpg",
    note: "PERSONAL PROTECTION",
  },
  {
    name: "Badshah",
    image: "/images/projects/badshah.jpg",
    note: "PUBLIC APPEARANCES",
  },
];

const organizations = [
  { name: "Rajasthan Royals", image: "rajasthan-royals.png" },
  { name: "Radisson Hotels", image: "radisson.png" },
  { name: "SSPARK", image: "sspark.png" },
  { name: "Taj Hotels", image: "taj-hotels.png" },
  { name: "Uttarakhand Premier League (UPL)", image: "upl.png" },
  { name: "Rajasthan Premier League (RPL)", image: "rpl.png" },
  { name: "Ajit Bhawan", image: "ajit-bhawan.png" },
  { name: "Dainik Bhaskar", image: "dainik-bhaskar.png" },
  { name: "E2P Mart", image: "e2p-mart.png" },
  { name: "Sekura", image: "sekura.png" },
  { name: "Suryagarh Jaisalmer", image: "suryagarh.png" },
  { name: "TEDx", image: "tedx.png" },
  { name: "The Jaipur Dialogues", image: "jaipur-dialogues.png" },
  { name: "National Institute of Fashion Technology (NIFT)", image: "nift.png" },
  { name: "Indian Institute of Technology (IIT)", image: "iit.png" },
];

const achievements = [
  {
    value: "500+",
    label: "Projects Completed",
    text: "Successfully secured events, businesses and properties across multiple sectors.",
    icon: ShieldCheck,
  },
  {
    value: "150+",
    label: "Trusted Clients",
    text: "Serving celebrities, corporate organizations and private clients.",
    icon: Users,
  },
  {
    value: "25+",
    label: "Cities Covered",
    text: "Providing professional security services across Rajasthan and beyond.",
    icon: MapPin,
  },
  {
    value: "24/7",
    label: "Security Support",
    text: "Round-the-clock protection with trained security professionals.",
    icon: Award,
  },
];

const testimonials = [
  {
    quote:
      "Royal Kings Security provides dependable security solutions with a highly skilled team. Their courteous approach and constant vigilance make them a trusted security partner.",
    organization: "Ajit Bhawan, Jodhpur",
    name: "Sayar Singh Ji",
    role: "Security Head",
  },
  {
    quote:
      "We appreciate the professionalism and reliability of the RKS Security team. Their prompt response and well-trained guards have consistently met our security expectations.",
    organization: "E2P Mart",
    name: "Amit Gauage",
    role: "CEO",
  },
  {
    quote:
      "Working with RKS Security has been a great experience. Their dedicated team maintains high standards of safety, discipline and customer service at every assignment.",
    organization: "Bharti Group Properties",
    name: "Akshay Purohit",
    role: "Client",
  },
  {
    quote:
      "RKS Security consistently delivers professional and reliable security services. Their disciplined team ensured a safe and well-managed environment throughout our operations.",
    organization: "SSPARK",
    name: "Bhupendra Singh Bhati",
    role: "Security Head",
  },
  {
    quote:
      "RKS Security provided exceptional event security with a highly trained and professional team. Their coordination, vigilance and commitment to safety made them a dependable security partner.",
    organization: "Rajasthan Royals",
    name: "Rajeev Khanna",
    role: "Vice President",
  },
  {
    quote:
      "RKS Security managed our event with exceptional professionalism and discipline. Their team remained alert throughout and ensured a safe, well-organized experience for everyone.",
    organization: "Devil's Circuit",
    name: "Atal Bhardwaj",
    role: "Operations Manager",
  },
];

const projectTypes = [
  {
    title: "A welcoming arrival",
    category: "HOSPITALITY",
    image: "/images/live-site/live-workplace-security.jpg",
    description:
      "A visible, guest-aware security presence for hotel entrances, lobbies and shared spaces. Our team helps hospitality properties maintain a welcoming atmosphere while keeping daily operations secure.",
  },
  {
    title: "A smoother event",
    category: "EVENTS & GATHERINGS",
    image: "/images/live-site/live-event-security.jpg",
    description:
      "Professional event security with planned entry management, crowd coordination and guest assistance to help events run smoothly and safely.",
  },
  {
    title: "A more secure workplace",
    category: "CORPORATE",
    image: "/images/live-site/live-commercial-security.jpg",
    description:
      "Reliable guarding, visitor management and access monitoring designed around everyday workplace operations and business requirements.",
  },
];

function SectionLabel({ number, title, subtitle }) {
  return (
    <div className="projects-section-label">
      <div className="projects-label-left">
        <span className="projects-label-number">{number}</span>
        <span className="projects-label-line" />
        <span>{title}</span>
      </div>

      <span className="projects-label-right">{subtitle}</span>
    </div>
  );
}

function SectionHeading({ eyebrow, title, highlight, description }) {
  return (
    <div className="projects-section-heading">
      <Reveal animation="reveal-left">
        <div className="projects-heading-main">
          <span className="projects-heading-eyebrow">
            <i />
            {eyebrow}
          </span>

          <h2>
            {title}
            <br />
            <em>{highlight}</em>
          </h2>
        </div>
      </Reveal>

      <Reveal>
        <p>{description}</p>
      </Reveal>
    </div>
  );
}

/* =====================================
   PARTNER LOGO SLIDER ROW
===================================== */

function PartnerMarqueeRow({ items, direction, rowLabel }) {
  const duplicatedItems = [...items, ...items];

  return (
    <div
      className={`partners-marquee-row partners-marquee-${direction}`}
      aria-label={rowLabel}
    >
      <div className="partners-marquee-track">
        {duplicatedItems.map((organization, index) => {
          const isDuplicate = index >= items.length;

          return (
            <div
              className={`partner-marquee-item ${
                isDuplicate ? "is-duplicate" : ""
              }`}
              key={`${organization.name}-${index}`}
              aria-hidden={isDuplicate ? "true" : undefined}
            >
              <img
                src={`/images/projects/${organization.image}`}
                alt={isDuplicate ? "" : organization.name}
                loading="lazy"
              />
              <span className="partner-marquee-name">
                {organization.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Projects() {
  const firstPartnerRow = organizations.slice(0, 8);
  const secondPartnerRow = organizations.slice(8);

  return (
    <main className="projects-page">
      {/* =====================================
          HERO SECTION WITH VIDEO
      ===================================== */}

      <section className="projects-hero">
        <div className="projects-hero-layout">
          <div className="projects-hero-content">
            <div className="projects-hero-eyebrow">
              <span />
              ROYAL KINGS SECURITY
            </div>

            <h1>
              Our Projects
              <br />
              <em>&amp; Experience.</em>
            </h1>

            <p>
              From high-profile appearances to everyday operations,
              Royal Kings Security brings professionalism, discipline
              and dependable protection to the people and organizations
              we serve.
            </p>

            <div className="projects-hero-bottom">
              <span>TRUSTED PROTECTION · PROVEN EXPERIENCE</span>
              <span>04 / PROJECTS</span>
            </div>
          </div>

          <Reveal animation="reveal-right">
            <div className="projects-hero-video-wrap">
              <div className="projects-hero-video-frame">
                <video
                  className="projects-hero-video"
                  src="https://res.cloudinary.com/k2adrkfy/video/upload/v1796884507/DHOL_WELCOME.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label="Royal Kings Security event video"
                >
                  Your browser does not support HTML video.
                </video>

                <span className="projects-video-label">
                  <i />
                  ROYAL KINGS SECURITY · EVENT HIGHLIGHTS
                </span>
              </div>

              <div className="projects-video-caption">
                <span>01 — PROJECT FILM</span>
                <span>RKS EXPERIENCE</span>
              </div>
            </div>
          </Reveal>
        </div>

        <span className="projects-hero-watermark" aria-hidden="true">
          RKS
        </span>

        <div className="projects-hero-decoration" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </section>

      {/* =====================================
          01. CELEBRITY SECURITY
      ===================================== */}

      <section
        className="projects-celebrity-section"
        id="celebrity-security"
      >
        <SectionLabel
          number="01"
          title="CELEBRITY SECURITY"
          subtitle="TRUSTED BY PUBLIC FIGURES"
        />

        <SectionHeading
          eyebrow="HIGH-PROFILE PROTECTION"
          title="Trusted to protect"
          highlight="what matters."
          description="Royal Kings Security has proudly delivered professional security services for high-profile personalities and public appearances. Our team focuses on maintaining a professional presence, supporting event coordination and helping ensure personal safety throughout each assignment."
        />

        <div className="celebrity-gallery">
          {celebrities.map((person, index) => (
            <Reveal key={person.name}>
              <article className="celebrity-card">
                <div className="celebrity-card-image">
                  <img
                    src={person.image}
                    alt={`${person.name} security assignment`}
                    loading="lazy"
                  />
                </div>

                <span className="celebrity-card-number">
                  0{index + 1}
                </span>

                <div className="celebrity-card-caption">
                  <span>{person.note}</span>
                  <h3>{person.name}</h3>
                </div>

                <span className="celebrity-card-corner" />
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* =====================================
          02. TRUSTED PARTNERS
          LARGE LOGO MARQUEE
      ===================================== */}

      <section className="projects-partners-section">
        <SectionLabel
          number="02"
          title="TRUSTED PARTNERS"
          subtitle="ACROSS INDUSTRIES"
        />

        <SectionHeading
          eyebrow="OUR PROFESSIONAL NETWORK"
          title="Organizations that trust"
          highlight="our services."
          description="Our experience extends across hospitality, sports, corporate organizations, education, media and commercial establishments. We take pride in building professional relationships through consistent service, trained personnel and a commitment to maintaining secure environments."
        />

        <div className="partners-marquee">
          <PartnerMarqueeRow
            items={firstPartnerRow}
            direction="left"
            rowLabel="Partner brands, first row"
          />

          <PartnerMarqueeRow
            items={secondPartnerRow}
            direction="right"
            rowLabel="Partner brands, second row"
          />
        </div>

        <div className="partners-marquee-footer">
          <span>15+ ORGANIZATIONS</span>
          <span>BUILT ON PROFESSIONAL TRUST</span>
        </div>
      </section>

      {/* =====================================
          03. ACHIEVEMENTS
      ===================================== */}

      <section className="projects-achievements-section">
        <div className="projects-achievements-inner">
          <Reveal animation="reveal-left">
            <div className="projects-achievements-heading">
              <span className="projects-dark-eyebrow">
                <i />
                03 / OUR ACHIEVEMENTS
              </span>

              <h2>
                Security backed
                <br />
                by <em>experience.</em>
              </h2>

              <p>
                Every assignment represents our commitment to
                professionalism, responsibility and reliable
                security management. Our growing experience
                reflects the trust placed in our team by clients
                across different industries.
              </p>

              <div className="projects-achievements-footer">
                <span>ROYAL KINGS SECURITY</span>
                <span>ESTABLISHED ON TRUST</span>
              </div>
            </div>
          </Reveal>

          <div className="achievement-grid">
            {achievements.map(
              ({ value, label, text, icon: Icon }, index) => (
                <Reveal key={label}>
                  <article className="achievement-card">
                    <div className="achievement-card-top">
                      <Icon
                        size={23}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <span>0{index + 1}</span>
                    </div>

                    <strong>{value}</strong>
                    <h3>{label}</h3>
                    <p>{text}</p>
                  </article>
                </Reveal>
              )
            )}
          </div>
        </div>
      </section>

      {/* =====================================
          04. TESTIMONIALS
      ===================================== */}

      <section className="projects-testimonials-section">
        <SectionLabel
          number="04"
          title="CLIENT TESTIMONIALS"
          subtitle="CLIENT EXPERIENCES"
        />

        <SectionHeading
          eyebrow="WORDS OF TRUST"
          title="What our clients"
          highlight="say about us."
          description="The trust of our clients is one of our most valuable achievements. Their experiences reflect our dedication to professional conduct, dependable security support and maintaining high service standards."
        />

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.name}>
              <article className="testimonial-card">
                <div className="testimonial-card-top">
                  <Quote
                    size={26}
                    strokeWidth={1.4}
                    aria-hidden="true"
                  />

                  <span className="testimonial-number">
                    0{index + 1}
                  </span>
                </div>

                <div
                  className="testimonial-stars"
                  aria-label="5 out of 5 stars"
                >
                  {Array.from({ length: 5 }, (_, starIndex) => (
                    <Star
                      key={starIndex}
                      size={12}
                      fill="currentColor"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <p>“{testimonial.quote}”</p>

                <span className="testimonial-organization">
                  {testimonial.organization}
                </span>

                <div className="testimonial-author">
                  <span className="testimonial-author-initial">
                    {testimonial.name.slice(0, 1)}
                  </span>

                  <div>
                    <strong>{testimonial.name}</strong>
                    <small>{testimonial.role}</small>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* =====================================
          05. SERVICE SCENARIOS
      ===================================== */}

      <section className="projects-gallery-section">
        <SectionLabel
          number="05"
          title="SERVICE SCENARIOS"
          subtitle="OUR WORK IN CONTEXT"
        />

        <SectionHeading
          eyebrow="SECURITY IN EVERY SETTING"
          title="Professional protection"
          highlight="across every setting."
          description="Different environments require different approaches to security. Explore how our services support hospitality properties, special events and professional workplaces."
        />

        <p className="projects-gallery-note">
          ILLUSTRATIVE SERVICE SCENARIOS · NOT CLIENT CASE STUDIES
        </p>

        <div className="projects-gallery-grid">
          {projectTypes.map((project, index) => (
            <Reveal key={project.title}>
              <article className="project-showcase-card">
                <div className="project-showcase-image">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                  />

                  <span>
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="project-image-overlay" />
                </div>

                <div className="project-showcase-copy">
                  <span>{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-copy-line" />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* =====================================
          CLOSING SECTION
      ===================================== */}

      <section className="projects-closing">
        <div className="projects-closing-inner">
          <span className="projects-closing-eyebrow">
            <i />
            LET'S WORK TOGETHER
          </span>

          <h2>
            Your safety.
            <br />
            <em>Our commitment.</em>
          </h2>

          <p>
            From VIP protection and event security to corporate
            guarding and property management, Royal Kings Security
            is committed to delivering dependable protection
            tailored to your requirements. Connect with our team
            to discuss your security needs.
          </p>

          <div className="projects-closing-actions">
            <a
              className="projects-closing-link"
              href="https://wa.me/917073350667"
              target="_blank"
              rel="noreferrer"
            >
              CONTACT US
              <ArrowUpRight size={17} />
            </a>
          </div>

          <span
            className="projects-closing-watermark"
            aria-hidden="true"
          >
            RKS
          </span>
        </div>
      </section>
    </main>
  );
}

export default Projects;
