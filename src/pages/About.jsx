
import "./About.css";
import { Link } from "react-router-dom";

import HeroAnimation from "../components/HeroAnimation/HeroAnimation";
import Reveal from "../components/Reveal/Reveal";

import {
  aboutHero,
  aboutIntroduction,
  clientsRowOne,
  clientsRowTwo,
  aboutValues,
  whyChooseRKS,
  aboutClosing,
} from "../data/aboutData";

function AboutImage({ image, className = "", eager = false }) {
  return (
    <div className={`about-img-frame ${className}`}>
      <img
        src={image.src}
        alt={image.alt || "Royal Kings Security"}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        decoding="async"
        width="800"
        height="800"
      />
    </div>
  );
}

function About() {
  return (
    <main className="about-page">

      {/* HERO SECTION */}

      <section className="about-hero">
        <div className="about-hero-inner">

          <Reveal animation="slide-left">
            <div className="about-hero-content">

              <span className="about-label">
                {aboutHero.eyebrow}
              </span>

              <h1>
                {aboutHero.title}
                <span>{aboutHero.highlight}</span>
              </h1>

              <p>{aboutHero.description}</p>

              <Link to={aboutHero.link}>
                {aboutHero.linkText}
              </Link>

            </div>
          </Reveal>

          <Reveal animation="slide-right">
            <div className="about-hero-gallery">

              {aboutHero.images.map((image, index) => (
                <AboutImage
                  key={image.src}
                  image={image}
                  eager={index === 0}
                  className={
                    index === 0
                      ? "about-hero-image about-hero-image-main"
                      : "about-hero-image about-hero-image-secondary"
                  }
                />
              ))}

              <div className="about-gallery-caption">
                {aboutHero.caption}
              </div>

            </div>
          </Reveal>

        </div>
      </section>

      {/* ABOUT INTRODUCTION */}

      <section className="about-intro">
        <div className="about-intro-layout">

          <Reveal animation="fade-up">
            <div className="about-intro-content">

              <span className="about-label">
                {aboutIntroduction.label}
              </span>

              <div className="about-intro-eyebrow">
                {aboutIntroduction.eyebrow}
              </div>

              <h2>
                {aboutIntroduction.title}
                <span>{aboutIntroduction.highlight}</span>
              </h2>

              <div className="about-intro-copy">
                {aboutIntroduction.paragraphs.map(
                  (paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  )
                )}
              </div>

            </div>
          </Reveal>

          <Reveal animation="fade-up" delay={100}>
            <div className="about-intro-gallery">

              {aboutIntroduction.images.map((image) => (
                <AboutImage
                  key={image.src}
                  image={image}
                  className="about-intro-image"
                />
              ))}

            </div>
          </Reveal>

        </div>
      </section>

      {/* SECTORS WE SUPPORT */}

      <section className="about-clients">

        <div className="about-clients-heading">

          <span className="about-label">
            OUR EXPERIENCE
          </span>

          <h2>Sectors We Support</h2>

          <p>
            Professional security support for different
            environments, industries and responsibilities.
          </p>

        </div>

        <div className="about-client-marquee">

          {[clientsRowOne, clientsRowTwo].map(
            (row, rowIndex) => (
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
                      {String(
                        (index % row.length) + 1
                      ).padStart(2, "0")}
                    </span>

                    <span className="about-client-name">
                      {client}
                    </span>

                  </div>
                ))}
              </div>
            )
          )}

        </div>

        <div className="about-clients-cta">
          <Link to="/services">
            Discover Our Services
          </Link>
        </div>

      </section>

      {/* OUR VALUES */}

      <section className="about-values">

        <Reveal animation="fade-up">
          <div className="about-values-heading">

            <span className="about-label">
              WHAT GUIDES US
            </span>

            <h2>Our Core Values</h2>

          </div>
        </Reveal>

        <div className="about-values-grid">

          {aboutValues.map((value) => (
            <Reveal animation="fade-up" key={value.number}>

              <article className="about-value-card">

                <span className="about-value-number">
                  {value.number}
                </span>

                <h3>{value.title}</h3>

                <p>{value.text}</p>

              </article>

            </Reveal>
          ))}

        </div>

      </section>

      {/* RAJASTHAN MAP ANIMATION */}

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

            </div>

          </Reveal>

          <div className="about-why-list">

            {whyChooseRKS.map((item) => (
              <Reveal animation="fade-up" key={item.number}>

                <article className="about-why-item">

                  <span className="about-why-number">
                    {item.number}
                  </span>

                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>

                </article>

              </Reveal>
            ))}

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
