
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { optimizeCloudinaryImage } from "../../utils/imageUrl";
import "./ServiceHand.css";

const pad = (n) => String(n).padStart(2, "0");

export default function ServiceHand({ services = [] }) {
  const rootRef = useRef(null);
  const cardRefs = useRef([]);
  const closeRef = useRef(null);

  const [inView, setInView] = useState(false);
  const [open, setOpen] = useState(null);
  const [phase, setPhase] = useState("in");

  const items = services;

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  const scrollCarousel = (direction) => {
    const track = rootRef.current?.querySelector(".sx-track");
    if (!track) return;

    const card = track.querySelector(".sx-card");
    const amount = card
      ? card.getBoundingClientRect().width + 20
      : 400;

    track.scrollBy({
      left: direction * amount,
      behavior: "smooth",
    });
  };

  const rectOf = (index) => {
    const card = cardRefs.current[index];
    if (!card) return null;

    const rect = card.getBoundingClientRect();

    return {
      top: rect.top,
      left: rect.left,
      width: rect.width,
      height: rect.height,
    };
  };

  const target = () => {
    const mobile = window.innerWidth <= 760;
    const width = Math.min(1080, window.innerWidth - 48);
    const height = Math.min(620, window.innerHeight - 48);

    return mobile
      ? {
          top: 12,
          left: 12,
          width: window.innerWidth - 24,
          height: window.innerHeight - 24,
        }
      : {
          top: (window.innerHeight - height) / 2,
          left: (window.innerWidth - width) / 2,
          width,
          height,
        };
  };

  const openCard = (index) => {
    if (open !== null) return;

    const item = items[index];
    if (!item) return;

    const origin = rectOf(index);

    setOpen({
      index,
      item,
      origin,
    });

    setPhase("enter");

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setPhase("in");
      });
    });

    document.body.style.overflow = "hidden";
  };

  const closeCard = () => {
    if (open === null || phase === "leave") return;

    setPhase("leave");

    window.setTimeout(() => {
      setOpen(null);
      setPhase("in");
      document.body.style.overflow = "";
    }, 900);
  };

  const finish = () => {
    setOpen(null);
    setPhase("in");
    document.body.style.overflow = "";
  };

  useEffect(() => {
    if (open === null) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeCard();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    requestAnimationFrame(() => {
      closeRef.current?.focus();
    });

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, phase]);

  useEffect(() => {
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  if (!items.length) return null;

  const activeItem = open?.item;

  return (
    <>
      <section
        className={`sx-shell ${inView ? "sx-visible" : ""}`}
        ref={rootRef}
      >
        <div className="sx-toolbar">
          <div className="sx-toolbar-label">
            <span className="sx-toolbar-line" />
            <span>OUR EXPERTISE</span>
            <span className="sx-toolbar-count">
              {pad(items.length)} SERVICES
            </span>
          </div>

          <div className="sx-controls">
            <button
              type="button"
              className="sx-control"
              aria-label="Previous services"
              onClick={() => scrollCarousel(-1)}
            >
              <ChevronLeft size={17} />
            </button>

            <button
              type="button"
              className="sx-control"
              aria-label="Next services"
              onClick={() => scrollCarousel(1)}
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>

        <div className="sx-track" role="list">
          {items.map((item, index) => {
            const Icon = item.icon;

            return (
              <button
                type="button"
                role="listitem"
                key={item.slug || item.title || index}
                ref={(element) => {
                  cardRefs.current[index] = element;
                }}
                className={`sx-card ${
                  inView ? "sx-card-visible" : ""
                }`}
                style={{ "--sx-index": index }}
                onClick={() => openCard(index)}
              >
                <div className="sx-card-image">
                  <img
                    src={optimizeCloudinaryImage(item.image)}
                    alt={item.title}
                    loading="lazy"
                  />

                  <div className="sx-image-shade" />

                  <span className="sx-image-number">
                    {pad(index + 1)}
                  </span>

                  <span className="sx-image-icon">
                    {Icon && <Icon size={19} strokeWidth={1.5} />}
                  </span>
                </div>

                <div className="sx-card-content">
                  <div className="sx-card-topline">
                    <span className="sx-card-tag">
                      {item.tag || "SECURITY SERVICES"}
                    </span>

                    <span className="sx-card-index">
                      {pad(index + 1)} / {pad(items.length)}
                    </span>
                  </div>

                  <div className="sx-card-main">
                    <h3>{item.title}</h3>

                    <p>{item.description}</p>
                  </div>

                  <div className="sx-card-bottom">
                    <span className="sx-explore">
                      EXPLORE SERVICE
                    </span>

                    <span className="sx-arrow">
                      <ArrowUpRight size={17} />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="sx-bottom-line">
          <span>ROYAL KINGS SECURITY</span>
          <span>PROFESSIONAL PROTECTION. TRUSTED PRESENCE.</span>
        </div>
      </section>

      {open &&
        createPortal(
          <div
            className={`sx-overlay sx-overlay-${phase}`}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                closeCard();
              }
            }}
          >
            <div
              className={`sx-detail sx-detail-${phase}`}
              role="dialog"
              aria-modal="true"
              aria-label={activeItem?.title || "Service details"}
              style={
                phase === "enter"
                  ? {
                      ...open.origin,
                      position: "fixed",
                    }
                  : phase === "in"
                  ? {
                      ...target(),
                      position: "fixed",
                    }
                  : {
                      ...open.origin,
                      position: "fixed",
                    }
              }
              onTransitionEnd={(event) => {
                if (
                  phase === "leave" &&
                  event.target === event.currentTarget
                ) {
                  finish();
                }
              }}
            >
              <button
                ref={closeRef}
                type="button"
                className="sx-detail-close"
                aria-label="Close service details"
                onClick={closeCard}
              >
                <X size={19} />
              </button>

              <div className="sx-detail-image">
                <img
                  src={optimizeCloudinaryImage(activeItem.image)}
                  alt={activeItem.title}
                />

                <div className="sx-detail-image-shade" />

                <span className="sx-detail-image-number">
                  {pad(open.index + 1)}
                </span>

                <span className="sx-detail-image-caption">
                  ROYAL KINGS SECURITY
                </span>
              </div>

              <div className="sx-detail-content">
                <div className="sx-detail-eyebrow">
                  <span />
                  {activeItem.tag || "OUR SERVICES"}
                </div>

                <h2>{activeItem.title}</h2>

                <p className="sx-detail-description">
                  {activeItem.description}
                </p>

                {activeItem.longDescription && (
                  <p className="sx-detail-long-description">
                    {activeItem.longDescription}
                  </p>
                )}

                <div className="sx-detail-actions">
                  <Link
                    to="/contact"
                    className="sx-detail-quote"
                    onClick={finish}
                  >
                    REQUEST A QUOTE
                    <ArrowUpRight size={17} />
                  </Link>

                  <Link
                    to="/services"
                    className="sx-detail-all"
                    onClick={finish}
                  >
                    VIEW ALL SERVICES
                  </Link>
                </div>

                <div className="sx-detail-footer">
                  <span>
                    {pad(open.index + 1)} / {pad(items.length)}
                  </span>

                  <span>PROFESSIONAL SECURITY SOLUTIONS</span>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
