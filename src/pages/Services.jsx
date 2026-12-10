import { useEffect, useRef, useState } from "react";

import "./Services.css";
import "./ServiceShowcase.css";

import Reveal from "../components/Reveal/Reveal";
import { Link } from "react-router-dom";
import { optimizeCloudinaryImage } from "../utils/imageUrl";

import services from "../data/servicesData";
import {
  serviceHeroImages,
  serviceIntroImages,
  serviceGalleryRowOne,
  serviceGalleryRowTwo,
} from "../data/serviceShowcaseData";

/* =========================================
   SERVICE CARD IMAGE OVERRIDES
========================================= */

const serviceCardImageOverrides = [
  {
    match: /event|party/,
    src: "https://res.cloudinary.com/k2adrkfy/image/upload/v1796105476/IMG-20260908-WA0043.jpg",
  },
  {
    match: /government/,
    src: "/images/live-site/live-workplace-security.jpg",
  },
  {
    match: /shopping|mall|retail/,
    src: "https://res.cloudinary.com/k2adrkfy/image/upload/v1796024917/IMG_12.png",
  },
  {
    match: /hotel|hospitality/,
    src: "https://res.cloudinary.com/k2adrkfy/image/upload/v1796105479/IMG-20260908-WA0032.jpg",
  },
  {
    match: /school|education/,
    src: "https://res.cloudinary.com/k2adrkfy/image/upload/v1796230375/9.png",
  },
];

/* =========================================
   GET CORRECT IMAGE FOR EACH SERVICE
========================================= */

function getServiceCardImage(service) {
  const identifier =
    `${service.slug || ""} ${service.title || ""}`.toLowerCase();

  const matchedImage = serviceCardImageOverrides.find((item) =>
    item.match.test(identifier)
  );

  return matchedImage?.src || service.image;
}

/* =========================================
   SHORT TITLES FOR SERVICE CARDS
========================================= */

function getShortServiceTitle(service) {
  const identifier =
    `${service.slug || ""} ${service.title || ""}`.toLowerCase();

  if (/event|party/.test(identifier)) return "Event Security";
  if (/government/.test(identifier)) return "Government Security";
  if (/shopping|mall|retail/.test(identifier)) return "Mall Security";
  if (/hotel|hospitality/.test(identifier)) return "Hotel Security";
  if (/personal/.test(identifier)) return "Personal Security";
  if (/residential|home/.test(identifier)) return "Home Security";
  if (/school|education/.test(identifier)) return "School Security";

  return service.title;
}

/* =========================================
   SHARED IMAGE FRAME
========================================= */

function PhotoFrame({ photo, className = "", eager = false }) {
  if (!photo?.src) return null;

  const imageSrc = optimizeCloudinaryImage(
    photo.src,
    eager ? 1200 : 900
  );

  return (
    <div className={`svc-img-frame ${className}`}>
      <img
        src={imageSrc}
        alt={photo.alt || "Royal Kings Security"}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        decoding="async"
        draggable="false"
        style={{
          "--image-fit": photo.fit || "cover",
          "--image-position": photo.position || "center",
        }}
      />

      {photo.label && (
        <span className="svc-img-label">{photo.label}</span>
      )}
    </div>
  );
}

/* =========================================
   AUTOMATIC + MANUAL SLIDING GALLERY ROW

   - Always moves automatically (never stops on hover)
   - direction="right" -> photos move left to right
   - direction="left"  -> photos move right to left
   - Mouse click and drag
   - Mobile finger swipe
   - After you drag / swipe, auto movement pauses
     for a moment and then continues by itself
   - Uses its own position value, so the movement
     does not stall (browsers round scrollLeft)
========================================= */

function MarqueeRow({
  photos = [],
  direction = "right",
  speed = 45, // pixels per second
}) {
  const marqueeRef = useRef(null);

  const interactionRef = useRef({
    dragging: false,
    touching: false,
    startX: 0,
    startScroll: 0,
  });

  const [dragging, setDragging] = useState(false);

  /* =========================================
     AUTOMATIC CONTINUOUS MOVEMENT
  ========================================= */

  useEffect(() => {
    const container = marqueeRef.current;
    if (!container || !photos.length) return;

    const track = container.querySelector(".svc-marquee-track");
    if (!track) return;

    const sign = direction === "right" ? -1 : 1;

    let frameId = 0;
    let lastTime = 0;
    let position = 0; // our own exact position (can be decimal)
    let lastSet = 0; // last scrollLeft value we applied
    let pausedUntil = 0;
    let initialized = false;

    // Width of one full set of photos
    // (= where the duplicated set begins)
    const getLoopWidth = () => {
      const firstClone = track.children[photos.length];
      return firstClone ? firstClone.offsetLeft : 0;
    };

    const animate = (time) => {
      if (!container.isConnected) return;

      if (!lastTime) lastTime = time;

      const dt = Math.min(time - lastTime, 50) / 1000;
      lastTime = time;

      const loopWidth = getLoopWidth();

      if (loopWidth > 0) {
        // Row moving left-to-right starts at the loop point
        if (!initialized) {
          position = direction === "right" ? loopWidth : 0;
          container.scrollLeft = position;
          lastSet = container.scrollLeft;
          initialized = true;
        }

        const interaction = interactionRef.current;
        const actual = container.scrollLeft;

        // User is dragging / swiping / scrolling
        const userMoved =
          interaction.dragging ||
          interaction.touching ||
          Math.abs(actual - lastSet) > 2;

        if (userMoved) {
          pausedUntil = time + 1200;
        }

        if (time < pausedUntil) {
          // Follow the user, then resume automatically
          position = actual;
          lastSet = actual;
        } else {
          position += sign * speed * dt;

          // Seamless loop
          position =
            ((position % loopWidth) + loopWidth) % loopWidth;

          container.scrollLeft = position;
          lastSet = container.scrollLeft;
        }
      }

      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frameId);
  }, [photos, direction, speed]);

  /* =========================================
     MOUSE DRAGGING
  ========================================= */

  const handlePointerDown = (event) => {
    if (event.pointerType !== "mouse") return;
    if (event.button !== 0) return;

    const container = marqueeRef.current;
    if (!container) return;

    interactionRef.current.dragging = true;
    interactionRef.current.startX = event.clientX;
    interactionRef.current.startScroll = container.scrollLeft;

    setDragging(true);

    container.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event) => {
    const interaction = interactionRef.current;

    if (!interaction.dragging) return;

    const container = marqueeRef.current;
    if (!container) return;

    const distance = event.clientX - interaction.startX;

    container.scrollLeft = interaction.startScroll - distance;
  };

  const handlePointerUp = (event) => {
    const interaction = interactionRef.current;

    if (!interaction.dragging) return;

    interaction.dragging = false;
    setDragging(false);

    const container = marqueeRef.current;

    if (
      container &&
      container.hasPointerCapture?.(event.pointerId)
    ) {
      container.releasePointerCapture(event.pointerId);
    }
  };

  /* =========================================
     MOBILE TOUCH HANDLING
  ========================================= */

  const handleTouchStart = () => {
    interactionRef.current.touching = true;
  };

  const handleTouchEnd = () => {
    interactionRef.current.touching = false;
  };

  /* =========================================
     RENDER GALLERY ROW
  ========================================= */

  return (
    <div
      ref={marqueeRef}
      className={`svc-marquee ${dragging ? "is-dragging" : ""}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchEnd}
      aria-label="Royal Kings Security field photo gallery"
    >
      <div className="svc-marquee-track">
        {[...photos, ...photos].map((photo, index) => (
          <figure
            className="svc-marquee-card"
            key={`${photo.src}-${index}`}
            aria-hidden={index >= photos.length}
          >
            <img
              src={optimizeCloudinaryImage(photo.src, 500)}
              alt={index < photos.length ? photo.alt || "" : ""}
              loading="eager"
              decoding="async"
              draggable="false"
              style={{
                objectFit: photo.fit || "cover",
                objectPosition: photo.position || "center",
              }}
            />

            {photo.label && (
              <figcaption>{photo.label}</figcaption>
            )}
          </figure>
        ))}
      </div>
    </div>
  );
}

/* =========================================
   FIELD GALLERY
========================================= */

function ServiceFieldGallery() {
  return (
    <section className="svc-gallery">
      <div className="svc-gallery-heading">
        <div>
          <span className="svc-gallery-eyebrow">
            <span className="svc-eyebrow-line"></span>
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

      {/* Row 1: moves left to right */}
      <MarqueeRow photos={serviceGalleryRowOne} direction="right" />

      {/* Row 2: moves right to left */}
      <MarqueeRow photos={serviceGalleryRowTwo} direction="left" />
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

      {/* HERO — OUR SERVICES */}

      <section className="services-hero">
        <div className="services-hero-layout">
          <div className="services-hero-content">
            <Reveal animation="reveal-left">
              <span className="services-eyebrow">
                <span className="services-eyebrow-line"></span>
                ROYAL KINGS SECURITY / OUR SERVICES
              </span>

              <h1>
                Professional
                <br />
                <em>Security Services.</em>
              </h1>

              <p>
                Delivering professional security services through
                trained personnel, responsible practices and a
                commitment to protecting people and places.
              </p>

              <span className="services-hero-caption">
                DISCIPLINE / PROTECTION / RELIABILITY
              </span>
            </Reveal>
          </div>

          <Reveal>
            <div className="svc-hero-gallery">
              {serviceHeroImages.map((photo, index) => (
                <PhotoFrame
                  key={photo.src}
                  photo={photo}
                  eager={index === 0}
                  className={
                    index === 0
                      ? "svc-hero-main"
                      : "svc-hero-secondary"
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

      {/* INTRO — OUR EXPERTISE */}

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
                  <span className="services-eyebrow-line"></span>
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
                  className={`svc-intro-photo svc-intro-photo-${index + 1}`}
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
            <div>
              <span className="services-small-label">
                <span className="services-eyebrow-line"></span>
                OUR PROFESSIONAL SERVICES
              </span>

              <h2>
                Services built around
                <br />
                <em>your safety.</em>
              </h2>
            </div>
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
          {services.map((service, index) => {
            const cardImage = getServiceCardImage(service);
            const shortTitle = getShortServiceTitle(service);

            return (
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
                  src={optimizeCloudinaryImage(cardImage, 900)}
                  alt={service.title}
                  loading="lazy"
                  decoding="async"
                />

                <div className="service-accordion-overlay"></div>

                <div className="service-accordion-top">
                  <span className="service-accordion-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="service-accordion-short-title">
                  {shortTitle}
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
            );
          })}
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

      {/* FIELD GALLERY */}

      <ServiceFieldGallery />

      {/* WHY RKS */}

      <section className="services-why">
        <div className="services-section-label">
          <span>03 / THE RKS DIFFERENCE</span>
          <span>OUR COMMITMENT</span>
        </div>

        <Reveal>
          <div className="services-why-heading">
            <div>
              <span className="services-small-label">
                <span className="services-eyebrow-line"></span>
                WHY CHOOSE ROYAL KINGS SECURITY
              </span>

              <h2>
                Protection starts
                <br />
                with <em>trust.</em>
              </h2>
            </div>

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