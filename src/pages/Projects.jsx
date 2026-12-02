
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

function Projects() {
  return (
    <main className="projects-page">

      {/* HERO SECTION */}
      <section className="projects-hero">
        <div className="projects-hero-content">
          <span className="projects-eyebrow">
            OUR EXPERIENCE · TRUSTED PROTECTION
          </span>

          <h1>
            Projects &amp;
            <br />
            <em>Experience.</em>
          </h1>

          <p>
            From high-profile appearances to everyday operations, Royal Kings
            Security brings professionalism, discipline and dependable
            protection to the people and organizations we serve.
          </p>
        </div>

        <span className="projects-hero-number">
          04 / PROJECTS
        </span>

        <span className="projects-hero-watermark" aria-hidden="true">
          RKS
        </span>
      </section>

      {/* CELEBRITY SECURITY */}
      <section
        className="projects-celebrity-section"
        id="celebrity-security"
      >
        <div className="projects-section-label">
          <span>01 / CELEBRITY SECURITY</span>
          <span>TRUSTED BY PUBLIC FIGURES</span>
        </div>

        <div className="projects-section-heading">
          <Reveal animation="reveal-left">
            <h2>
              Trusted to protect
              <br />
              <em>what matters.</em>
            </h2>
          </Reveal>

          <Reveal>
            <p>
              Royal Kings Security has proudly delivered professional
              security services for high-profile personalities and public
              appearances. Our team focuses on maintaining a professional
              presence, supporting event coordination and helping ensure
              personal safety throughout each assignment.
            </p>
          </Reveal>
        </div>

        <div className="celebrity-gallery">
          {celebrities.map((person, index) => (
            <Reveal key={person.name}>
              <article className="celebrity-card">
                <img
                  src={person.image}
                  alt={`${person.name} security assignment`}
                  loading="lazy"
                />

                <span className="celebrity-card-number">
                  0{index + 1}
                </span>

                <div className="celebrity-card-caption">
                  <span>{person.note}</span>
                  <h3>{person.name}</h3>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PARTNERS */}
      <section className="projects-partners-section">
        <div className="projects-section-label">
          <span>02 / TRUSTED PARTNERS</span>
          <span>ACROSS INDUSTRIES</span>
        </div>

        <div className="projects-section-heading">
          <Reveal animation="reveal-left">
            <h2>
              Organizations that trust our
              <br />
              <em>security services.</em>
            </h2>
          </Reveal>

          <Reveal>
            <p>
              Our experience extends across hospitality, sports, corporate
              organizations, education, media and commercial establishments.
              We take pride in building professional relationships through
              consistent service, trained personnel and a commitment to
              maintaining secure environments.
            </p>
          </Reveal>
        </div>

        <div className="partners-grid">
          {organizations.map((organization) => (
            <article
              className="partner-logo-card"
              key={organization.name}
            >
              <div className="partner-logo-image">
                <img
                  src={`/images/projects/${organization.image}`}
                  alt={organization.name}
                  loading="lazy"
                />
              </div>

              <span>{organization.name}</span>
            </article>
          ))}
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section className="projects-achievements-section">
        <div className="projects-achievements-inner">

          <div className="projects-achievements-heading">
            <span>03 / ACHIEVEMENTS</span>

            <h2>
              Security backed
              <br />
              by <em>experience.</em>
            </h2>

            <p>
              Every assignment represents our commitment to professionalism,
              responsibility and reliable security management. Our growing
              experience reflects the trust placed in our team by clients
              across different industries.
            </p>
          </div>

          <div className="achievement-grid">
            {achievements.map(
              ({ value, label, text, icon: Icon }) => (
                <article
                  className="achievement-card"
                  key={label}
                >
                  <Icon
                    size={23}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />

                  <strong>{value}</strong>

                  <h3>{label}</h3>

                  <p>{text}</p>
                </article>
              )
            )}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="projects-testimonials-section">
        <div className="projects-section-label">
          <span>04 / TESTIMONIALS</span>
          <span>CLIENT EXPERIENCES</span>
        </div>

        <div className="projects-section-heading">
          <Reveal animation="reveal-left">
            <h2>
              What our clients
              <br />
              <em>say.</em>
            </h2>
          </Reveal>

          <Reveal>
            <p>
              The trust of our clients is one of our most valuable
              achievements. Their experiences reflect our dedication to
              professional conduct, dependable security support and
              maintaining high service standards.
            </p>
          </Reveal>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <Reveal key={testimonial.name}>
              <article className="testimonial-card">

                <div className="testimonial-card-top">
                  <Quote size={25} aria-hidden="true" />

                  <div aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }, (_, index) => (
                      <Star
                        key={index}
                        size={13}
                        fill="currentColor"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>

                <p>“{testimonial.quote}”</p>

                <span className="testimonial-organization">
                  {testimonial.organization}
                </span>

                <div className="testimonial-author">
                  <span>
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

      {/* PROJECT SCENARIOS */}
      <section className="projects-gallery-section">
        <div className="projects-section-label">
          <span>05 / SERVICE SCENARIOS</span>
          <span>OUR WORK IN CONTEXT</span>
        </div>

        <div className="projects-gallery-heading">
          <Reveal animation="reveal-left">
            <h2>
              Professional protection,
              <br />
              <em>across every setting.</em>
            </h2>
          </Reveal>

          <Reveal>
            <p>
              Different environments require different approaches to
              security. Explore how our services support hospitality
              properties, special events and professional workplaces.
            </p>
          </Reveal>
        </div>

        <p className="projects-gallery-note">
          Illustrative service scenarios · Not client case studies
        </p>

        <div className="projects-gallery-grid">
          {projectTypes.map((project, index) => (
            <Reveal key={project.title}>
              <article className="project-showcase-card">

                {/* NON-CLICKABLE IMAGE — NAVIGATION REMOVED */}
                <div className="project-showcase-image">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                  />

                  <span>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="project-showcase-copy">
                  <span>{project.category}</span>

                  <h3>{project.title}</h3>

                  <p>{project.description}</p>
                </div>

              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CLOSING SECTION */}
      <section className="projects-closing">
        <span>LET'S WORK TOGETHER</span>

        <h2>
          Your safety.
          <br />
          <em>Our commitment.</em>
        </h2>

        <p>
          From VIP protection and event security to corporate guarding and
          property management, Royal Kings Security is committed to
          delivering dependable protection tailored to your requirements.
          Connect with our team to discuss your security needs.
        </p>

        <div className="projects-closing-actions">
          <a
            className="projects-closing-link projects-closing-primary"
            href="https://wa.me/917073350667"
            target="_blank"
            rel="noreferrer"
          >
            CONTACT US
            <ArrowUpRight size={17} />
          </a>
        </div>
      </section>

    </main>
  );
}

export default Projects;
