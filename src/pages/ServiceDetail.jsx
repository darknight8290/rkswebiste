
import { Link, useParams } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  ShieldCheck,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import services from "../data/servicesData";
import Reveal from "../components/Reveal/Reveal";
import "./ServiceDetail.css";

/* =========================================
   IMAGE ROTATION SETTINGS
========================================= */

function getPhotoRotation(photo) {
  if (photo.rotate !== undefined) return photo.rotate;

  const filename = (photo.image || "").split("/").pop();

  const rotationMap = {
    "DSC00067.jpg": 270,
  };

  return rotationMap[filename] || 0;
}

/* =========================================
   CLOUDINARY IMAGE HELPER
========================================= */

function photoUrl(src, { rotate = 0, width = 800 } = {}) {
  if (
    !src ||
    !src.includes("res.cloudinary.com") ||
    !src.includes("/upload/")
  ) {
    return src;
  }

  const rotation = rotate ? `a_${rotate}/` : "";

  return src.replace(
    "/upload/",
    `/upload/${rotation}f_auto,q_auto,w_${width},c_limit/`
  );
}

/* =========================================
   SAFE IMAGE
========================================= */

function PhotoImg({ photo, width, onLoad, onFail, ...rest }) {
  const [useOriginal, setUseOriginal] = useState(false);

  const rotation = getPhotoRotation(photo);

  const src = useOriginal
    ? photo.image
    : photoUrl(photo.image, {
        rotate: rotation,
        width,
      });

  return (
    <img
      src={src}
      alt={photo.alt}
      onLoad={onLoad}
      onError={() => {
        if (useOriginal) {
          if (onFail) onFail();
        } else {
          setUseOriginal(true);
        }
      }}
      {...rest}
    />
  );
}

/* =========================================
   ONE SLIDER CARD
========================================= */

function SliderCard({ photo, index, tag, onOpen }) {
  const [failed, setFailed] = useState(false);

  if (failed) return null;

  const rotation = getPhotoRotation(photo);

  return (
    <button
      type="button"
      role="listitem"
      className="sd-card"
      style={{
        "--img-bg": `url("${photoUrl(photo.image, {
          rotate: rotation,
          width: 200,
        })}")`,
        animationDelay: `${Math.min(index, 6) * 70}ms`,
      }}
      onClick={() => onOpen(index)}
      aria-label={`View photo ${index + 1}: ${photo.alt}`}
    >
      <PhotoImg
        photo={photo}
        width={700}
        loading="lazy"
        onFail={() => setFailed(true)}
      />

      <span className="sd-card-zoom">
        <Maximize2 size={13} />
      </span>

      <span className="sd-card-caption">
        <span>{tag}</span>
        <span>{String(index + 1).padStart(2, "0")}</span>
      </span>
    </button>
  );
}

/* =========================================
   COMPACT PHOTO SLIDER
========================================= */

function GallerySlider({ photos, tag, onOpen }) {
  const trackRef = useRef(null);

  const [edge, setEdge] = useState({
    start: true,
    end: false,
  });

  const updateEdges = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    setEdge({
      start: track.scrollLeft <= 4,
      end:
        track.scrollLeft + track.clientWidth >=
        track.scrollWidth - 4,
    });
  }, []);

  useEffect(() => {
    updateEdges();

    window.addEventListener("resize", updateEdges);

    return () => {
      window.removeEventListener("resize", updateEdges);
    };
  }, [updateEdges, photos]);

  function scrollSlider(direction) {
    const track = trackRef.current;
    if (!track) return;

    track.scrollBy({
      left: direction * track.clientWidth * 0.8,
      behavior: "smooth",
    });
  }

  return (
    <div className="sd-slider">
      <div className="sd-slider-controls">
        <span className="sd-slider-count">
          {String(photos.length).padStart(2, "0")} PHOTOS
        </span>

        <div className="sd-slider-buttons">
          <button
            type="button"
            onClick={() => scrollSlider(-1)}
            disabled={edge.start}
            aria-label="Previous photos"
          >
            <ChevronLeft size={18} />
          </button>

          <button
            type="button"
            onClick={() => scrollSlider(1)}
            disabled={edge.end}
            aria-label="Next photos"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div
        className="sd-track"
        role="list"
        ref={trackRef}
        onScroll={updateEdges}
      >
        {photos.map((photo, index) => (
          <SliderCard
            key={`${photo.image}-${index}`}
            photo={photo}
            index={index}
            tag={tag}
            onOpen={onOpen}
          />
        ))}
      </div>
    </div>
  );
}

/* =========================================
   LIGHTBOX — FULL-SIZE PHOTO VIEWER
========================================= */

function Lightbox({ photos, index, onClose, onChange }) {
  const total = photos.length;
  const photo = photos[index];

  const goPrev = useCallback(
    () => onChange((index - 1 + total) % total),
    [index, total, onChange]
  );

  const goNext = useCallback(
    () => onChange((index + 1) % total),
    [index, total, onChange]
  );

  useEffect(() => {
    function handleKey(event) {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") goPrev();
      if (event.key === "ArrowRight") goNext();
    }

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [onClose, goPrev, goNext]);

  return (
    <div
      className="sd-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      onClick={onClose}
    >
      <button
        type="button"
        className="sd-lightbox-close"
        onClick={onClose}
        aria-label="Close photo viewer"
      >
        <X size={22} />
      </button>

      {total > 1 && (
        <button
          type="button"
          className="sd-lightbox-nav sd-lightbox-prev"
          onClick={(event) => {
            event.stopPropagation();
            goPrev();
          }}
          aria-label="Previous photo"
        >
          <ChevronLeft size={26} />
        </button>
      )}

      <figure
        className="sd-lightbox-figure"
        onClick={(event) => event.stopPropagation()}
      >
        <PhotoImg
          key={photo.image}
          photo={photo}
          width={1600}
        />

        <figcaption>
          <span>{photo.alt}</span>

          <span>
            {String(index + 1).padStart(2, "0")} /{" "}
            {String(total).padStart(2, "0")}
          </span>
        </figcaption>
      </figure>

      {total > 1 && (
        <button
          type="button"
          className="sd-lightbox-nav sd-lightbox-next"
          onClick={(event) => {
            event.stopPropagation();
            goNext();
          }}
          aria-label="Next photo"
        >
          <ChevronRight size={26} />
        </button>
      )}
    </div>
  );
}

/* =========================================
   SERVICE DETAIL PAGE
========================================= */

function ServiceDetail() {
  const { slug } = useParams();

  const [openPhoto, setOpenPhoto] = useState(null);

  const service = services.find(
    (item) => item.slug === slug
  );

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });

    setOpenPhoto(null);
  }, [slug]);

  if (!service) {
    return (
      <main className="service-not-found">
        <span>404 / SERVICE NOT FOUND</span>

        <h1>
          Service <em>Unavailable.</em>
        </h1>

        <p>
          The service you are looking for could not be found.
        </p>

        <Link to="/services">
          BACK TO SERVICES <ArrowUpRight size={15} />
        </Link>
      </main>
    );
  }

  const hasGallery = service.gallery?.length > 0;

  /* =========================================
     INDIVIDUAL GALLERY ROTATIONS

     Government Office:
     Photo 1: 270 degrees
     Photo 2: 180 degrees
     Photo 3: 270 degrees
     Photo 4: 180 degrees
     Remaining photos: unchanged

     Other services: existing settings retained
  ========================================= */

  const galleryPhotos = (service.gallery || []).map(
    (photo, index) => {
      if (service.slug === "government-office-security") {
       const governmentRotations = [0, 270, 0, 270];

        if (index < governmentRotations.length) {
          return {
            ...photo,
            rotate: governmentRotations[index],
          };
        }
      }

      return {
        ...photo,
        rotate: getPhotoRotation(photo),
      };
    }
  );

  const overviewTitle = service.overviewTitle || [
    "Protection with",
    "purpose.",
  ];

  const galleryInfo = {
    label: "PHOTO GALLERY",
    sub: "OUR PEOPLE IN ACTION",
    small: "A CLOSER LOOK",
    title: ["Security in", "every setting."],
    text:
      "Explore moments from our team. Professional presence, coordinated support and attention to the details that matter.",
    tag: "ROYAL KINGS SECURITY",
    ...(service.galleryInfo || {}),
  };

  return (
    <main className="service-detail-page">

      {/* HERO */}
      <section className="service-detail-hero">
        <div className="service-detail-hero-image">
          <img
            src={photoUrl(service.image, { width: 1400 })}
            alt={service.title}
            fetchPriority="high"
            decoding="async"
          />

          <div className="service-detail-image-overlay" />
        </div>

        <div className="service-detail-hero-content">
          <Reveal animation="reveal-left">
            <div className="service-detail-breadcrumb">
              <Link to="/">HOME</Link>
              <span>/</span>
              <Link to="/services">SERVICES</Link>
              <span>/</span>
              <span>{service.number}</span>
            </div>

            <span className="service-detail-eyebrow">
              ROYAL KINGS SECURITY / {service.tag}
            </span>

            <div className="service-detail-number">
              {service.number} <span>/</span>{" "}
              {String(services.length).padStart(2, "0")}
            </div>

            <h1>{service.title}</h1>

            <p>{service.description}</p>

            <Link
              to="/services"
              className="service-detail-back"
            >
              <ArrowRight size={15} />
              EXPLORE ALL SERVICES
            </Link>
          </Reveal>
        </div>

        <div className="service-detail-hero-bottom">
          <span>PROTECTION WITH PURPOSE</span>
          <span>R.K.S. / ROYAL KINGS SECURITY</span>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="service-detail-overview">
        <div className="service-detail-label">
          <span>01 / SERVICE OVERVIEW</span>
          <span>{service.tag}</span>
        </div>

        <div className="service-detail-overview-content">
          <Reveal animation="reveal-left">
            <div className="service-detail-overview-heading">
              <span className="service-detail-small-label">
                {service.overviewLabel ||
                  "UNDERSTANDING YOUR REQUIREMENTS"}
              </span>

              <h2>
                {overviewTitle[0]}
                <br />
                <em>{overviewTitle[1]}</em>
              </h2>
            </div>
          </Reveal>

          <Reveal>
            <div className="service-detail-overview-text">
              <p>{service.overview}</p>

              <div className="service-detail-overview-note">
                <ShieldCheck size={21} />

                <span>
                  {service.note ||
                    "Professional conduct. Responsible security. Dependable support."}
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PHOTO GALLERY */}
      {hasGallery && (
        <section className="service-detail-gallery">
          <div className="service-detail-label">
            <span>02 / {galleryInfo.label}</span>
            <span>{galleryInfo.sub}</span>
          </div>

          <div className="service-detail-gallery-heading">
            <Reveal animation="reveal-left">
              <div>
                <span className="service-detail-small-label">
                  {galleryInfo.small}
                </span>

                <h2>
                  {galleryInfo.title[0]}
                  <br />
                  <em>{galleryInfo.title[1]}</em>
                </h2>
              </div>
            </Reveal>

            <Reveal>
              <p>{galleryInfo.text}</p>
            </Reveal>
          </div>

          <GallerySlider
            photos={galleryPhotos}
            tag={galleryInfo.tag}
            onOpen={setOpenPhoto}
          />

          <div className="service-detail-gallery-footer">
            <span>RKS / {galleryInfo.tag}</span>

            <span>
              SWIPE OR TAP A PHOTO TO VIEW FULL SIZE
            </span>
          </div>
        </section>
      )}

      {/* COVERAGE */}
      <section className="service-detail-coverage">
        <div className="service-detail-label">
          <span>
            {hasGallery ? "03" : "02"} / SERVICE COVERAGE
          </span>

          <span>WHAT WE PROVIDE</span>
        </div>

        <div className="service-detail-coverage-heading">
          <Reveal animation="reveal-left">
            <div>
              <span className="service-detail-small-label">
                OUR RESPONSIBILITIES
              </span>

              <h2>
                Every detail.
                <br />
                <em>Every priority.</em>
              </h2>
            </div>
          </Reveal>

          <Reveal>
            <p>
              Our security arrangements are designed around
              the specific requirements of your environment,
              with a focus on safety, discipline and reliable
              day-to-day support.
            </p>
          </Reveal>
        </div>

        <div className="service-detail-list">
          {service.coverage.map((item, index) => (
            <div
              className="service-detail-list-item"
              key={`${service.slug}-${item}`}
            >
              <span className="coverage-number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <p>{item}</p>

              <ArrowUpRight
                className="coverage-arrow"
                size={17}
              />
            </div>
          ))}
        </div>

        <div className="service-detail-coverage-bottom">
          <span>RKS / {service.number}</span>
          <span>SECURITY WITH RESPONSIBILITY</span>
        </div>
      </section>

      {/* RKS APPROACH */}
      <section className="service-detail-approach">
        <div className="service-detail-label">
          <span>
            {hasGallery ? "04" : "03"} / THE RKS APPROACH
          </span>

          <span>OUR COMMITMENT</span>
        </div>

        <Reveal>
          <div className="service-detail-approach-content">
            <div>
              <span className="service-detail-small-label">
                THE ROYAL KINGS STANDARD
              </span>

              <h2>
                Built on trust.
                <br />
                <em>Focused on safety.</em>
              </h2>
            </div>

            <p>
              At R.K.S. Royal Kings Security, we believe
              effective security begins with understanding
              people and their surroundings. Our approach
              combines professional conduct, careful
              coordination and a commitment to dependable
              security support.
            </p>
          </div>
        </Reveal>

        <div className="service-detail-values">
          <div className="service-detail-value">
            <span>01</span>
            <h3>Professionalism</h3>
            <p>
              Responsible conduct and disciplined service.
            </p>
          </div>

          <div className="service-detail-value">
            <span>02</span>
            <h3>Reliability</h3>
            <p>
              Dependable support for everyday security needs.
            </p>
          </div>

          <div className="service-detail-value">
            <span>03</span>
            <h3>Commitment</h3>
            <p>
              Understanding and supporting client requirements.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="service-detail-cta">
        <div className="service-detail-cta-inner">
          <div>
            <span className="service-detail-small-label">
              LET'S DISCUSS YOUR REQUIREMENTS
            </span>

            <h2>
              Your safety.
              <br />
              <em>Our commitment.</em>
            </h2>

            <p>
              Connect with Royal Kings Security to discuss
              your requirements and explore suitable security
              arrangements.
            </p>
          </div>

          <Link
            to="/contact"
            className="service-detail-cta-link"
          >
            <span>GET IN TOUCH</span>
            <ArrowUpRight size={19} />
          </Link>
        </div>

        <div className="service-detail-cta-bottom">
          <span>R.K.S. ROYAL KINGS SECURITY</span>

          <Link to="/services">
            BACK TO ALL SERVICES <ArrowRight size={13} />
          </Link>
        </div>
      </section>

      {/* FULL-SIZE PHOTO VIEWER */}
      {hasGallery && openPhoto !== null && (
        <Lightbox
          photos={galleryPhotos}
          index={openPhoto}
          onClose={() => setOpenPhoto(null)}
          onChange={setOpenPhoto}
        />
      )}
    </main>
  );
}

export default ServiceDetail;
