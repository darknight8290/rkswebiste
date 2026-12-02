import "./Services.css";
import "./ServiceShowcase.css";

import Reveal from "../components/Reveal/Reveal";
import { Link } from "react-router-dom";

import services from "../data/servicesData";
import {
  serviceHeroImages,
  serviceIntroImages,
  serviceGalleryRowOne,
  serviceGalleryRowTwo,
} from "../data/serviceShowcaseData";

/* =========================================
   SHARED IMAGE FRAME
   Shows the whole photo (no cropping) and
   fills spare space with a soft blurred copy.
========================================= */

function PhotoFrame({ photo, className = "", eager = false }) {
  return (
    <div
      className={`svc-img-frame ${className}`}
      style={{ "--img-bg": `url("${photo.src}")` }}
    >
      <img
        src={photo.src}
        alt={photo.alt}
        loading={eager ? "eager" : "lazy"}
      />

      {photo.label && (
        <span className="svc-img-label">{photo.label}</span>
      )}
    </div>
  );
}

/* =========================================
   FIELD GALLERY — two animated rows
========================================= */

function MarqueeRow({ photos, reverse = false }) {
  // photos are repeated twice so the loop is seamless
  return (
    <div className="svc-marquee">
      <div
        className={`svc-marquee-track ${
          reverse ? "svc-marquee-reverse" : ""
        }`}
      >
        {[...photos, ...photos].map((photo, index) => (
          <figure
            className="svc-marquee-card"
            key={`${photo.src}-${index}`}
            aria-hidden={index >= photos.length}
          >
            <img
              src={photo.src}
              alt={index < photos.length ? photo.alt : ""}
              loading="eager"
            />
            <figcaption>{photo.label}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

function ServiceFieldGallery() {
  return (
    <section className="svc-gallery">
      <div className="svc-gallery-heading">
        <div>
          <span className="svc-gallery-eyebrow">
            ROYAL KINGS SECURITY / FIELD GALLERY
          </span>

          <h2>
            Our people,
            <br />
            <em>on duty.</em>
          </h2>
        </div>

        <p>
          Real moments from weddings, hotels, retail entrances
          and venues where our team supports clients and guests.
        </p>
      </div>

      <MarqueeRow photos={serviceGalleryRowOne} />
      <MarqueeRow photos={serviceGalleryRowTwo} reverse />

      <div className="svc-gallery-footer">
        <span>WEDDINGS / HOTELS / RETAIL / VENUES</span>
        <span>HOVER TO PAUSE</span>
      </div>
    </section>
  );
}

/* =========================================
   SERVICES PAGE
========================================= */

function Services() {
  const serviceDetails = [
    "Trained security personnel for weddings, celebrations, private functions and large public gatherings.",
    "Professional security arrangements for government offices, corporate buildings and commercial spaces.",
    "Reliable security coverage for shopping malls, retail spaces and busy commercial environments.",
    "Dedicated security personnel for hotels, hospitality properties and guest management.",
    "Professional personal protection and security assistance tailored to individual requirements.",
    "Dependable security arrangements for residential communities, apartments and private properties.",
    "A responsible security approach for educational institutions, campuses and school environments.",
  ];

  return (
    <main className="services-page">

      {/* HERO — text + two photos */}
      <section className="services-hero">
        <div className="services-hero-layout">

          <div className="services-hero-content">
            <Reveal animation="reveal-left">
              <span className="services-eyebrow">
                ROYAL KINGS SECURITY / WHAT WE DO
              </span>

              <h1>
                Security
                <br />
                <em>Solutions.</em>
              </h1>

              <p>
                Delivering professional security services through
                trained personnel, responsible practices and a
                commitment to protecting people and places.
              </p>
            </Reveal>
          </div>

          <Reveal>
            <div className="svc-hero-gallery">
              {serviceHeroImages.map((photo, index) => (
                <PhotoFrame
                  key={photo.src}
                  photo={photo}
                  eager
                  className={
                    index === 0
                      ? "svc-hero-main"
                      : "svc-hero-secondary svc-float"
                  }
                />
              ))}
            </div>
          </Reveal>

        </div>

        <div className="services-hero-bottom">
          <span>01 — PROFESSIONAL SECURITY</span>
          <span>TRUST / SAFETY / COMMITMENT</span>
        </div>
      </section>

      {/* INTRO — text beside photos */}
      <section className="services-intro">
        <div className="services-section-label">
          <span>01 / OUR EXPERTISE</span>
          <span>SECURITY WITH PURPOSE</span>
        </div>

        <div className="services-intro-content">

          <div className="services-intro-text">
            <Reveal animation="reveal-left">
              <div className="services-intro-heading">
                <span className="services-small-label">
                  THE RKS APPROACH
                </span>

                <h2>
                  More than <em>security.</em>
                </h2>
              </div>
            </Reveal>

            <Reveal>
              <div className="services-intro-description">
                <p>
                  At Royal Kings Security, we understand that
                  every environment has different security
                  requirements. We provide dependable protection
                  through professional conduct, discipline
                  and responsible security practices.
                </p>

                <div className="services-intro-values">
                  <span>01 / TRUST</span>
                  <span>02 / DISCIPLINE</span>
                  <span>03 / RELIABILITY</span>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal>
            <div className="svc-intro-gallery">
              {serviceIntroImages.map((photo, index) => (
                <PhotoFrame
                  key={photo.src}
                  photo={photo}
                  className={`svc-intro-photo svc-intro-photo-${index + 1} ${
                    index > 0 ? "svc-float" : ""
                  }`}
                />
              ))}
            </div>
          </Reveal>

        </div>
      </section>

      {/* SEVEN SERVICE CARDS */}
      <section className="services-list-section">
        <div className="services-section-label">
          <span>02 / WHAT WE PROVIDE</span>
          <span>OUR SECURITY CAPABILITIES</span>
        </div>

        <div className="services-list-heading">
          <Reveal animation="reveal-left">
            <h2>
              Services built around
              <br />
              <em>your safety.</em>
            </h2>
          </Reveal>

          <Reveal>
            <p>
              Professional security services designed
              for different spaces, environments and
              protection requirements.
            </p>
          </Reveal>
        </div>

        <div className="services-accordion">
          {services.map((service, index) => (
            <Link
              to={`/services/${service.slug}`}
              className={`service-accordion-card ${
                index % 2 === 0 ? "card-light" : "card-soft"
              }`}
              key={service.slug}
              style={{ "--card-index": index }}
            >
              <img
                className="service-accordion-image"
                src={service.image}
                alt={service.title}
                loading="lazy"
              />

              <div className="service-accordion-overlay"></div>

              <div className="service-accordion-top">
                <span className="service-accordion-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="service-accordion-vertical-title">
                {service.title}
              </h3>

              <div className="service-accordion-content">
                <span className="service-accordion-tag">
                  {service.tag || "ROYAL KINGS SECURITY"}
                </span>

                <h3>{service.title}</h3>

                <p>
                  {service.description ||
                    serviceDetails[index] ||
                    "Professional security solutions delivered with responsibility, discipline and commitment."}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="services-list-bottom">
          <span>
            EVERY SPACE DESERVES A PROFESSIONAL SECURITY APPROACH.
          </span>

          <span className="services-bottom-number">
            RKS / 07 SERVICES
          </span>
        </div>
      </section>

      {/* FIELD GALLERY — remaining photos, animated */}
      <ServiceFieldGallery />

      {/* WHY RKS */}
      <section className="services-why">
        <div className="services-section-label">
          <span>03 / THE RKS DIFFERENCE</span>
          <span>OUR COMMITMENT</span>
        </div>

        <Reveal>
          <div className="services-why-heading">
            <h2>
              Protection starts
              <br />
              with <em>trust.</em>
            </h2>

            <p>
              Our approach is built around professional
              conduct, responsible security practices
              and a commitment to the people and places
              we serve.
            </p>
          </div>
        </Reveal>

        <div className="services-why-grid">
          <Reveal>
            <div className="services-why-card">
              <span>01</span>
              <h3>Professional Team</h3>
              <p>
                Security personnel committed to discipline,
                responsibility and professional conduct.
              </p>
              <div className="why-card-line"></div>
            </div>
          </Reveal>

          <Reveal>
            <div className="services-why-card">
              <span>02</span>
              <h3>Trust & Safety</h3>
              <p>
                A security-first approach focused on creating
                safer and more secure environments.
              </p>
              <div className="why-card-line"></div>
            </div>
          </Reveal>

          <Reveal>
            <div className="services-why-card">
              <span>03</span>
              <h3>Client Commitment</h3>
              <p>
                Understanding individual requirements and
                delivering dependable security support.
              </p>
              <div className="why-card-line"></div>
            </div>
          </Reveal>
        </div>

        <div className="services-why-bottom">
          <span>ROYAL KINGS SECURITY</span>
          <span>SAFETY / TRUST / RELIABILITY</span>
        </div>
      </section>

    </main>
  );
}

export default Services;