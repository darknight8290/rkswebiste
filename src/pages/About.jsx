
import { useRef } from "react";
import "./About.css";

import { optimizeCloudinaryImage } from "../utils/imageUrl";
import HeroAnimation from "../components/HeroAnimation/HeroAnimation";
import Reveal from "../components/Reveal/Reveal";

import {
  aboutHero,
  aboutIntroduction,
  clientsRowOne,
  clientsRowTwo,
  whyChooseRKS,
  aboutClosing,
} from "../data/aboutData";

/* =========================================
   REUSABLE IMAGE COMPONENT
========================================= */

function AboutImage({ image, className = "", eager = false }) {
  if (!image?.src) return null;

  return (
    <div className={`about-img-frame ${className}`}>
      <img
        src={optimizeCloudinaryImage(image.src, eager ? 1200 : 900)}
        alt={image.alt || "Royal Kings Security"}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        decoding="async"
        draggable="false"
        style={{
          "--image-fit": image.fit || "cover",
          "--image-position": image.position || "center",
        }}
      />
    </div>
  );
}

/* =========================================
   LEADERSHIP PORTRAITS
========================================= */

const leadershipImages = [
  {
    src: "https://res.cloudinary.com/k2adrkfy/image/upload/v1796024905/IMG_14.png",
    alt: "Formal leadership portrait for Royal Kings Security",
    title: "Leadership & Vision",
    description:
      "A commitment to responsible leadership, professionalism and dependable security services.",
    number: "01",
    className: "leadership-portrait-one",
  },
  {
    src: "https://res.cloudinary.com/k2adrkfy/image/upload/v1796024929/IMG_15.png",
    alt: "Formal professional portrait for Royal Kings Security",
    title: "Professional Commitment",
    description:
      "Building trust through discipline, accountability and a professional approach.",
    number: "02",
    className: "leadership-portrait-two",
  },
];

/* =========================================
   ABOUT PAGE
========================================= */

function About() {
  const galleryRef = useRef(null);

  const slideGallery = (direction) => {
    if (!galleryRef.current) return;

    const gallery = galleryRef.current;
    const slide = gallery.querySelector(".about-gallery-slide");

    if (!slide) return;

    const slideWidth = slide.getBoundingClientRect().width;
    const gap = 8;

    gallery.scrollBy({
      left: direction * (slideWidth + gap) * 3,
      behavior: "smooth",
    });
  };

  return (
    <main className="about-page">

      {/* HERO SECTION */}

      <section className="about-hero">
        <div className="about-hero-inner">

          <Reveal animation="slide-left">
            <div className="about-hero-content">

              <div className="about-hero-eyebrow">
                <span className="about-hero-eyebrow-line" />
                <span>{aboutHero.eyebrow}</span>
              </div>

              <h1>
                {aboutHero.title}
                <span>{aboutHero.highlight}</span>
              </h1>

              <p className="about-hero-description">
                {aboutHero.description}
              </p>

              <div className="about-hero-bottom">
                <span>01</span>
                <span className="about-hero-bottom-line" />
                <span>OUR STORY</span>
              </div>

            </div>
          </Reveal>

          <Reveal animation="slide-right">
            <div className="about-hero-visual">

              {aboutHero.images.slice(0, 2).map((image, index) => (
                <div
                  className="about-hero-photo"
                  key={image.src}
                >
                  <AboutImage
                    image={image}
                    eager={index === 0}
                  />
                </div>
              ))}

              <div className="about-hero-image-caption">
                {aboutHero.caption}
              </div>

            </div>
          </Reveal>

        </div>
      </section>

      {/* IMAGE GALLERY */}

      <section className="about-intro">

        <div className="about-intro-layout">

          <Reveal animation="fade-up">
            <div className="about-intro-gallery-wrapper">

              <div className="about-gallery-heading">

                <div>
                  <span className="about-label">
                    OUR WORK IN ACTION
                  </span>

                  <h3>People. Places. Protection.</h3>
                </div>

                <div className="about-gallery-controls">

                  <button
                    type="button"
                    onClick={() => slideGallery(-1)}
                    aria-label="Previous photos"
                  >
                    ←
                  </button>

                  <button
                    type="button"
                    onClick={() => slideGallery(1)}
                    aria-label="Next photos"
                  >
                    →
                  </button>

                </div>
              </div>

              <div
                className="about-intro-gallery"
                ref={galleryRef}
              >
                {aboutIntroduction.images.map((image, index) => (
                  <div
                    className="about-gallery-slide"
                    key={image.src}
                  >
                    <AboutImage
                      image={image}
                      className="about-gallery-image"
                    />

                    <span className="about-gallery-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                ))}
              </div>

              <div className="about-gallery-footer">
                <span>ROYAL KINGS SECURITY</span>
                <span>SCROLL TO EXPLORE →</span>
              </div>

            </div>
          </Reveal>

        </div>
      </section>

      {/* SECTORS WE SUPPORT */}

      <section className="about-clients">

        <div className="about-clients-heading">

          <span className="about-label">
            WHERE WE WORK
          </span>

          <h2>
            Sectors We <span>Support.</span>
          </h2>

          <p>
            Professional security solutions for different
            industries, environments and responsibilities.
          </p>

        </div>

        <div className="about-client-marquee">

          {[clientsRowOne, clientsRowTwo].map((row, rowIndex) => (
            <div
              className="about-client-track"
              key={rowIndex}
            >
              {[...row, ...row].map((client, index) => (
                <div
                  className="about-client-card"
                  key={`${client}-${index}`}
                >
                  <span className="about-client-number">
                    {String((index % row.length) + 1).padStart(2, "0")}
                  </span>

                  <span className="about-client-name">
                    {client}
                  </span>

                  <span className="about-client-arrow">
                    ↗
                  </span>
                </div>
              ))}
            </div>
          ))}

        </div>
      </section>

      {/* RAJASTHAN MAP */}

      <section className="about-map-section">
        <Reveal animation="fade-up">
          <HeroAnimation />
        </Reveal>
      </section>

      {/* WHY CHOOSE RKS */}

      <section className="about-why">

        <div className="about-why-content">

          <Reveal animation="slide-left">
            <div className="about-why-heading">

              <span className="about-label">
                THE RKS DIFFERENCE
              </span>

              <h2>
                Why Choose
                <br />
                Royal Kings Security?
              </h2>

              <p className="about-why-description">
                Our approach is built around professionalism,
                accountability and understanding the needs
                of every client and environment.
              </p>

              <div className="about-why-decoration">
                <span>RKS</span>
                <span>TRUST / SERVICE / SECURITY</span>
              </div>

            </div>
          </Reveal>

          <div className="about-why-list">

            {whyChooseRKS.map((item) => (
              <Reveal
                animation="fade-up"
                key={item.number}
              >
                <article className="about-why-item">

                  <span className="about-why-number">
                    {item.number}
                  </span>

                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>

                  <span className="about-why-arrow">
                    ↗
                  </span>

                </article>
              </Reveal>
            ))}

          </div>
        </div>

        {/* NEW LEADERSHIP PORTRAITS */}

        <div className="about-leadership">

          <Reveal animation="fade-up">
            <div className="about-leadership-heading">

              <span className="about-label">
                LEADERSHIP & VISION
              </span>

              <h2>
                People Behind
                <span> The Commitment.</span>
              </h2>

              <p>
                Professionalism starts with people. Our commitment
                is reflected in leadership, responsibility and
                the standards we bring to every assignment.
              </p>

            </div>
          </Reveal>

          <div className="about-leadership-grid">

            {leadershipImages.map((person) => (
              <Reveal
                animation="fade-up"
                key={person.number}
              >
                <article
                  className={`about-leadership-card ${person.className}`}
                >

                  <div className="about-leadership-photo">
                    <img
                      src={person.src}
                      alt={person.alt}
                      loading="lazy"
                      decoding="async"
                      draggable="false"
                    />

                    <span className="about-leadership-photo-number">
                      {person.number}
                    </span>
                  </div>

                  <div className="about-leadership-info">

                    <span className="about-leadership-kicker">
                      ROYAL KINGS SECURITY
                    </span>

                    <h3>{person.title}</h3>

                    <p>{person.description}</p>

                  </div>

                </article>
              </Reveal>
            ))}

          </div>

          <div className="about-leadership-footer">
            <span>TRUST</span>
            <span className="about-leadership-footer-line" />
            <span>RESPONSIBILITY</span>
            <span className="about-leadership-footer-line" />
            <span>PROFESSIONALISM</span>
          </div>

        </div>

      </section>

      {/* CLOSING SECTION */}

      <section className="about-closing">

        <Reveal animation="zoom-in">

          <span className="about-closing-label">
            {aboutClosing.label}
          </span>

          <h2>
            {aboutClosing.title}
            <span>{aboutClosing.highlight}</span>
          </h2>

          <p>{aboutClosing.description}</p>

          <div className="about-closing-bottom">
            {aboutClosing.footer}
          </div>

        </Reveal>

      </section>

    </main>
  );
}

export default About;
