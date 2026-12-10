import "./Career.css";
import Reveal from "../components/Reveal/Reveal";
import { Link } from "react-router-dom";
import { optimizeCloudinaryImage } from "../utils/imageUrl";

/*
  position = CSS object-position ("x% y%") – the focal point of each photo.
  Lower Y (0-20%)  -> shows the TOP of the photo (keeps heads).
  Higher Y (60%+)  -> shows the BOTTOM of the photo (keeps legs / feet).
  Tweak these numbers per image until the crop looks right.
*/
const serviceData = [
  {
    number: "01",
    title: "Residential Security",
    text: "We ensure the safety of gated communities, villas, and apartments through strict access control, vigilant visitor management, and round-the-clock patrolling.",
    image:
      "https://res.cloudinary.com/k2adrkfy/image/upload/v1796230380/14.png",
    position: "50% 20%",
  },
  {
    number: "02",
    title: "Commercial & Industrial Security",
    text: "Our services for offices, malls, warehouses, and factories include intrusion detection, fire safety supervision, and reliable security guard deployment.",
    image:
      "https://res.cloudinary.com/k2adrkfy/image/upload/v1796230380/13.jpg",
    position: "50% 65%",
  },
  {
    number: "03",
    title: "Event Security",
    text: "Whether it's a wedding, concert, or corporate event, our team manages bouncers and VIP protection to professional crowd control.",
    image:
      "https://res.cloudinary.com/k2adrkfy/image/upload/v1796230379/12.png",
    position: "50% 15%",
  },
  {
    number: "04",
    title: "Corporate Security",
    text: "For banks, hotels, and retail spaces, we provide uniformed and trained guards who maintain daily attendance records, monitor premises, and ensure proper reporting.",
    image:
      "https://res.cloudinary.com/k2adrkfy/image/upload/v1796230377/11.png",
    position: "50% 12%",
  },
  {
    number: "05",
    title: "CCTV Surveillance & Installation",
    text: "We install and manage high-definition surveillance systems with real-time monitoring, control room support, and mobile device integration.",
    image:
      "https://res.cloudinary.com/k2adrkfy/image/upload/v1796230376/10.jpg",
    position: "60% 30%",
  },
  {
    number: "06",
    title: "Armed Security Services",
    text: "Designed for high-risk zones and VIP protection, our licensed and experienced armed guards offer deterrence, preparedness, and professional support.",
    image:
      "https://res.cloudinary.com/k2adrkfy/image/upload/v1796230375/9.png",
    position: "50% 10%",
  },
  {
    number: "07",
    title: "Security Audit & Consultancy",
    text: "We conduct professional on-site risk assessments and threat analysis to create customized, effective security plans tailored to each location's specific needs.",
    image:
      "https://res.cloudinary.com/k2adrkfy/image/upload/v1796230375/8.jpg",
    position: "50% 20%",
  },
  {
    number: "08",
    title: "Construction Site Security",
    text: "We protect open and vulnerable construction sites by monitoring equipment, restricting unauthorized access, maintaining entry-exit logs, and performing night patrols.",
    image:
      "https://res.cloudinary.com/k2adrkfy/image/upload/v1796230374/7.jpg",
    position: "50% 15%",
  },
  {
    number: "09",
    title: "Emergency Response & 24/7 Support",
    text: "Our rapid response teams are available at any hour, trained to handle emergency situations, administer first aid, and coordinate emergency protocols.",
    image:
      "https://res.cloudinary.com/k2adrkfy/image/upload/v1796230381/15.png",
    position: "50% 20%",
  },
];

const careerPaths = [
  {
    number: "01",
    title: "Security Personnel",
    text: "Help protect people and property through alertness, discipline and professional service.",
  },
  {
    number: "02",
    title: "Site Supervisors",
    text: "Guide security teams, coordinate daily duties and maintain professional standards.",
  },
  {
    number: "03",
    title: "Event Security",
    text: "Support safe and well-organised events with a calm, responsible approach.",
  },
];

function Career() {
  return (
    <main className="career-page">
      {/* HERO */}
      <section className="career-hero">
        <div className="career-hero-inner">
          <Reveal animation="reveal-left">
            <div className="career-hero-content">
              <span className="career-eyebrow">
                CAREERS / ROYAL KINGS SECURITY
              </span>

              <h1>
                Be Part of
                <br />
                <em>Something Bigger.</em>
              </h1>

              <p>
                Build a career around discipline, responsibility and the
                commitment to protect what matters.
              </p>

              <a href="#career-opportunities" className="career-hero-link">
                EXPLORE OPPORTUNITIES <span>↗</span>
              </a>
            </div>
          </Reveal>

          <Reveal animation="reveal">
            <div className="career-hero-image-wrap">
              <div className="career-hero-image-frame">
                <img
                  src={optimizeCloudinaryImage(
                    "https://res.cloudinary.com/k2adrkfy/image/upload/v1796230373/6.png",
                    1200,
                  )}
                  alt="Royal Kings Security professional"
                  className="career-hero-image"
                  fetchPriority="high"
                  decoding="async"
                />
              </div>

              <span className="career-image-caption">
                ROYAL KINGS SECURITY
              </span>
              <span className="career-image-index">01 / PEOPLE FIRST</span>
            </div>
          </Reveal>
        </div>

        <span className="career-hero-watermark">RKS</span>
        <span className="career-hero-number">06 / CAREERS</span>
      </section>

      {/* INTRODUCTION */}
      <section className="career-intro">
        <div className="career-section-label">
          <span>01 / WORK WITH US</span>
          <span>YOUR NEXT STEP</span>
        </div>

        <div className="career-intro-content">
          <Reveal animation="reveal-left">
            <div className="career-intro-heading">
              <span className="career-small-label">GROW WITH PURPOSE</span>
              <h2>
                Your commitment.
                <br />
                <em>Our responsibility.</em>
              </h2>
            </div>
          </Reveal>

          <Reveal>
            <div className="career-intro-text">
              <p>
                At Royal Kings Security, professional protection starts with
                responsible people. We value discipline, teamwork, alertness
                and respect.
              </p>

              <p>
                If you are interested in working in the security industry,
                introduce yourself and tell us about your experience.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SERVICES */}
      <section className="career-services" id="career-services">
        <div className="career-section-label">
          <span>02 / WHAT WE DO</span>
          <span>OUR SERVICES</span>
        </div>

        <Reveal>
          <div className="career-services-heading">
            <div>
              <span className="career-small-label">
                PROFESSIONAL SECURITY SOLUTIONS
              </span>
              <h2>
                Protection for
                <br />
                <em>every environment.</em>
              </h2>
            </div>

            <p>
              From residential communities to large-scale events, our services
              are designed around safety, responsibility and professional
              standards.
            </p>
          </div>
        </Reveal>

        <div className="career-services-grid">
          {serviceData.map((service) => (
            <Reveal key={service.number}>
              <article className="career-service-card">
                <div className="career-service-image-wrap">
                  <img
                    src={optimizeCloudinaryImage(service.image, 900)}
                    alt={service.title}
                    className="career-service-image"
                    style={{ objectPosition: service.position }}
                    loading="lazy"
                    decoding="async"
                  />

                  <span className="career-service-number">
                    {service.number}
                  </span>
                </div>

                <div className="career-service-content">
                  <span className="career-service-kicker">
                    RKS SECURITY SOLUTIONS
                  </span>

                  <h3>{service.title}</h3>

                  <p>{service.text}</p>

                  <span className="career-service-line" />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CAREER OPPORTUNITIES */}
      <section
        className="career-opportunities"
        id="career-opportunities"
      >
        <div className="career-section-label">
          <span>03 / CAREER PATHS</span>
          <span>FIND YOUR ROLE</span>
        </div>

        <Reveal>
          <div className="career-opportunities-heading">
            <h2>
              Opportunities to
              <br />
              <em>make a difference.</em>
            </h2>

            <p>
              Explore the roles that help keep people, places and events
              secure.
            </p>
          </div>
        </Reveal>

        <div className="career-path-grid">
          {careerPaths.map((path) => (
            <Reveal key={path.number}>
              <article className="career-path-card">
                <div className="career-card-top">
                  <span>{path.number}</span>
                  <span className="career-card-line" />
                </div>

                <h3>{path.title}</h3>
                <p>{path.text}</p>

                <span className="career-card-bottom">
                  ROYAL KINGS SECURITY
                </span>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="career-apply-panel">
            <div className="career-apply-icon">✉</div>

            <div className="career-apply-content">
              <span className="career-small-label">
                START A CONVERSATION
              </span>

              <h3>Interested in joining RKS?</h3>

              <p>
                Share your name, city, experience and preferred role. Our team
                can guide you on the next steps.
              </p>
            </div>

            <a
              href="mailto:Rks.royalkings@gmail.com?subject=Career%20Enquiry%20-%20Royal%20Kings%20Security"
              className="career-apply-link"
            >
              SEND YOUR PROFILE <span>↗</span>
            </a>
          </div>
        </Reveal>
      </section>

      {/* CLOSING */}
      <section className="career-closing">
        <Reveal>
          <span className="career-closing-label">THE RKS STANDARD</span>

          <h2>
            Discipline in action.
            <br />
            <em>Trust in every duty.</em>
          </h2>

          <p>
            Discover the values and professional commitment behind Royal Kings
            Security.
          </p>

          <Link to="/about" className="career-closing-link">
            DISCOVER RKS <span>↗</span>
          </Link>
        </Reveal>
      </section>
    </main>
  );
}

export default Career;