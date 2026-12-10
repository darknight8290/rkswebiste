import { useEffect, useRef } from "react";
import "./Blog.css";
import Reveal from "../components/Reveal/Reveal";
import { Link } from "react-router-dom";
import blogData from "../data/blogData";
import { optimizeCloudinaryImage } from "../utils/imageUrl";

// Top part of the building only (keeps the RKS sign, hides the other shops below)
const HERO_IMAGE =
  "https://res.cloudinary.com/k2adrkfy/image/upload/c_crop,g_north,w_1.0,h_0.49/f_auto,q_auto,w_1400/v1796885794/IMG_2308.heic";

const RKS_LOGO =
  "https://res.cloudinary.com/k2adrkfy/image/upload/f_auto,q_auto,w_240/v1796230369/1.png";

const blogPeople = [
  "https://res.cloudinary.com/k2adrkfy/image/upload/v1796894685/SANDEEP_JI.png",
  "https://res.cloudinary.com/k2adrkfy/image/upload/v1796894676/MURLI_JI.png",
  "https://res.cloudinary.com/k2adrkfy/image/upload/v1796894674/PRATHVI_JI_OPTION_2_2.png",
  "https://res.cloudinary.com/k2adrkfy/image/upload/v1796894672/PRATHVI_JI_OPTION_2.png",
  "https://res.cloudinary.com/k2adrkfy/image/upload/v1796894670/PRATHVI_JI.png",
  "https://res.cloudinary.com/k2adrkfy/image/upload/v1796894669/LAXMAN_JI.png",
  "https://res.cloudinary.com/k2adrkfy/image/upload/v1796894667/KAPIL_JI.png",
  "https://res.cloudinary.com/k2adrkfy/image/upload/v1796894665/VISHAL_JI.png",
  "https://res.cloudinary.com/k2adrkfy/image/upload/v1796894664/GAURAV_JI.png",
  "https://res.cloudinary.com/k2adrkfy/image/upload/v1796891854/SUBHASH_JI.jpg",
  "https://res.cloudinary.com/k2adrkfy/image/upload/v1796891852/KAPIL_JI_2.jpg",
  "https://res.cloudinary.com/k2adrkfy/image/upload/v1796891848/PRATHVI_JI_3.jpg",
  "https://res.cloudinary.com/k2adrkfy/image/upload/v1796891855/PRATHVI_JI_2.jpg",
  "https://res.cloudinary.com/k2adrkfy/image/upload/v1796891856/IMG20260615155737.jpg",
];

const blogVideos = [
  {
    id: "01",
    title: "RKS Field Operations",
    category: "SECURITY IN ACTION",
    src: "https://res.cloudinary.com/k2adrkfy/video/upload/f_mp4,vc_h264,q_auto:eco/v1796121082/IMG_6329.mov",
  },
  {
    id: "02",
    title: "Professional Security",
    category: "OUR TEAM",
    src: "https://res.cloudinary.com/k2adrkfy/video/upload/f_mp4,vc_h264,q_auto:eco/v1796228501/IMG_6156.mov",
  },
];

const blogProjects = [
  {
    id: "01",
    category: "PROJECT HIGHLIGHT",
    name: "NB Project",
    description:
      "A closer look at a project environment and the importance of a structured, professional security presence.",
    image:
      "https://res.cloudinary.com/k2adrkfy/image/upload/f_auto,q_auto,w_1000/v1796123969/NB.jpg",
    alt: "NB project environment",
  },
  {
    id: "02",
    category: "INDUSTRIAL ENVIRONMENTS",
    name: "Veneer Factory",
    description:
      "Industrial spaces require awareness, coordination and a consistent approach to maintaining an organised environment.",
    image:
      "https://res.cloudinary.com/k2adrkfy/image/upload/c_crop,g_north,w_1.0,h_0.72/f_auto,q_auto,w_1000/v1796887255/VENEER_FACTORY_LUNI_28_JUL.jpg",
    alt: "Veneer Factory at Luni",
  },
  {
    id: "03",
    category: "HEALTHCARE ENVIRONMENTS",
    name: "Hospital Project",
    description:
      "Healthcare facilities have unique day-to-day requirements where awareness and an orderly environment matter.",
    image:
      "https://res.cloudinary.com/k2adrkfy/image/upload/c_crop,g_north,w_1.0,h_0.72/f_auto,q_auto,w_1000/v1796887254/HOSPITAL_JODHPUR_22_JUN.jpg",
    alt: "Hospital project at Jodhpur",
  },
];

function BlogProjectGallery() {
  return (
    <section className="blog-intro blog-projects-section">
      <div className="blog-intro-inner">
        <Reveal>
          <div className="blog-section-label">
            <span>01 / FIELD NOTES</span>
            <span>OUR WORK & PERSPECTIVES</span>
          </div>
        </Reveal>

        <Reveal>
          <div className="blog-project-intro">
            <div className="blog-project-intro-heading">
              <span className="blog-small-label">
                BEHIND THE RKS JOURNAL
              </span>

              <h2>
                Security in
                <br />
                <em>practice.</em>
              </h2>
            </div>

            <div className="blog-project-intro-copy">
              <p>
                Every environment has its own requirements. From
                industrial facilities to healthcare spaces, security
                is shaped by awareness, responsibility and a professional
                approach.
              </p>

              <p>
                Explore selected project environments and perspectives
                that offer a closer look at the spaces, people and
                considerations connected with the security industry.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="blog-project-gallery">
          {blogProjects.map((project) => (
            <Reveal key={project.id}>
              <article className="blog-project-card">
                <div
                  className="blog-project-image"
                  style={{ "--project-bg": `url("${project.image}")` }}
                >
                  <img
                    src={project.image}
                    alt={project.alt}
                    loading="lazy"
                    decoding="async"
                  />

                  <span className="blog-project-number">
                    {project.id}
                  </span>
                </div>

                <div className="blog-project-caption">
                  <span className="blog-project-category">
                    {project.category}
                  </span>

                  <h3>{project.name}</h3>

                  <p>{project.description}</p>

                  <div className="blog-project-caption-bottom">
                    <span>RKS / FIELD JOURNAL</span>
                    <span>
                      {project.id} — {String(blogProjects.length).padStart(2, "0")}
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="blog-project-bottom">
            <span>OUR PRESENCE</span>
            <span>OUR PERSPECTIVES</span>
            <span>OUR COMMITMENT</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// builds a small, fast version of a Cloudinary image
function peopleImage(src) {
  return src.replace("/upload/", "/upload/f_auto,q_auto,w_500/");
}

function BlogPeopleGallery() {
  return (
    <section className="blog-people">
      <div className="blog-people-inner">
        <Reveal>
          <div className="blog-section-label">
            <span>05 / PEOPLE OF RKS</span>
            <span>THE FACES BEHIND THE PRESENCE</span>
          </div>

          <div className="blog-people-heading">
            <div>
              <span className="blog-small-label">
                OUR PEOPLE
              </span>

              <h2>
                The people behind
                <br />
                <em>the presence.</em>
              </h2>
            </div>

            <p>
              Professionalism is built by people. Meet some of the
              individuals who represent Royal Kings Security every day.
            </p>
          </div>
        </Reveal>

        <div className="blog-people-grid">
          {blogPeople.map((src, index) => (
            <figure className="blog-people-tile" key={src}>
              <img
                src={peopleImage(src)}
                alt={`Royal Kings Security team member ${index + 1}`}
                loading="eager"
                decoding="async"
                draggable="false"
              />
            </figure>
          ))}
        </div>

        <Reveal>
          <div className="blog-people-bottom">
            <span>OUR PEOPLE</span>
            <span>OUR STRENGTH</span>
            <span>OUR PRIDE</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function BlogVideoGallery() {
  const videoSectionRef = useRef(null);

  useEffect(() => {
    const section = videoSectionRef.current;
    if (!section) return;

    const videos = section.querySelectorAll("video");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;

          if (entry.isIntersecting) {
            if (video.dataset.loaded !== "true") {
              video.load();
              video.dataset.loaded = "true";
            }

            video.play().catch(() => {
              // Browser may block autoplay.
            });
          } else {
            video.pause();
          }
        });
      },
      {
        root: null,
        rootMargin: "250px 0px",
        threshold: 0.1,
      }
    );

    videos.forEach((video) => observer.observe(video));

    return () => {
      observer.disconnect();
      videos.forEach((video) => video.pause());
    };
  }, []);

  return (
    <section className="blog-video-section" ref={videoSectionRef}>
      <div className="blog-video-inner">
        <Reveal>
          <div className="blog-section-label">
            <span>02 / RKS VIDEO JOURNAL</span>
            <span>BEHIND THE PRESENCE</span>
          </div>

          <div className="blog-video-heading">
            <div>
              <span className="blog-small-label">
                OUR WORK IN MOTION
              </span>

              <h2>
                A CLOSER LOOK AT RKS
                <br />
                <em>Protection in every moment.</em>
              </h2>
            </div>

            <p>
              Discover the people, professionalism and dedication behind
              Royal Kings Security through moments from our work.
            </p>
          </div>
        </Reveal>

        <div className="blog-video-grid">
          {blogVideos.map((video, index) => (
            <Reveal key={video.id}>
              <article className="blog-video-card">
                <div className="blog-video-topline">
                  <span>{video.category}</span>
                  <span>RKS / {video.id}</span>
                </div>

                <div className="blog-video-frame">
                  <video
                    src={video.src}
                    muted
                    loop
                    playsInline
                    preload="none"
                    aria-label={video.title}
                  />

                  <span className="blog-video-frame-number">
                    {video.id}
                  </span>
                </div>

                <div className="blog-video-caption">
                  <span>0{index + 1} — FIELD JOURNAL</span>
                  <h3>{video.title}</h3>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="blog-video-bottom">
            <span>PROFESSIONALISM</span>
            <span>DISCIPLINE</span>
            <span>TRUST</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function Blog() {
  useEffect(() => {
    const title = "Blog | Royal Kings Security";
    document.title = title;

    // re-apply shortly after load in case another component sets its own title
    const timer = setTimeout(() => {
      document.title = title;
    }, 150);

    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="blog-page">
      {/* HERO */}
      <section className="blog-hero">
        <div className="blog-hero-watermark">RKS</div>

        <div className="blog-hero-content">
          <Reveal>
            <span className="blog-eyebrow">
              ROYAL KINGS SECURITY / JOURNAL
            </span>

            <h1>
              Our
              <br />
              <em>Blog.</em>
            </h1>

            <p>
              Exploring perspectives, updates and knowledge that support
              a safer and more aware environment.
            </p>
          </Reveal>
        </div>

        <Reveal>
          <div className="blog-hero-image-wrap">
            <div className="blog-hero-photo">
              <img
                src={HERO_IMAGE}
                alt="Royal Kings Security company building"
                fetchPriority="high"
                decoding="async"
              />

              <div className="blog-hero-badge">
                <img src={RKS_LOGO} alt="RKS logo" />
              </div>
            </div>

            <div className="blog-hero-image-label">
              <span>ROYAL KINGS SECURITY</span>
              <span>01 / JOURNAL</span>
            </div>
          </div>
        </Reveal>

        <div className="blog-hero-bottom">
          <span>KNOWLEDGE WITH PURPOSE</span>
          <span>EST. ROYAL KINGS SECURITY</span>
        </div>
      </section>

      {/* PROJECT IMAGE SHOWCASE */}
      <BlogProjectGallery />

      {/* VIDEO JOURNAL */}
      <BlogVideoGallery />

      {/* ARTICLES */}
      <section className="blog-articles-section">
        <div className="blog-articles-inner">
          <Reveal>
            <div className="blog-section-label">
              <span>03 / LATEST STORIES</span>
              <span>FROM THE RKS JOURNAL</span>
            </div>

            <div className="blog-articles-heading">
              <div>
                <span className="blog-small-label">
                  EXPLORE OUR ARTICLES
                </span>

                <h2>
                  Ideas worth
                  <br />
                  <em>exploring.</em>
                </h2>
              </div>

              <p>
                Explore our latest articles, perspectives and updates
                covering security, awareness and professional practices.
              </p>
            </div>
          </Reveal>

          <div className="blog-articles-grid">
            {blogData.map((blog, index) => (
              <Reveal key={blog.slug}>
                <Link to={`/blog/${blog.slug}`} className="blog-card">
                  <div className="blog-card-image">
                    <img
                      src={optimizeCloudinaryImage(blog.image, 900)}
                      alt={blog.title}
                      loading="lazy"
                      decoding="async"
                    />

                    <span className="blog-card-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="blog-card-arrow">↗</span>
                  </div>

                  <div className="blog-card-content">
                    <div className="blog-card-meta">
                      <span>{blog.category}</span>
                      <span>{blog.date}</span>
                    </div>

                    <h3>{blog.title}</h3>

                    <p>{blog.excerpt}</p>

                    <div className="blog-card-bottom">
                      <span>{blog.readTime}</span>
                      <span>READ ARTICLE ↗</span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY JOURNAL */}
      <section className="blog-why">
        <div className="blog-why-inner">
          <Reveal>
            <div className="blog-section-label">
              <span>04 / WHY IT MATTERS</span>
              <span>THE VALUE OF AWARENESS</span>
            </div>

            <div className="blog-why-heading">
              <span className="blog-small-label">
                KNOWLEDGE CREATES PERSPECTIVE
              </span>

              <h2>
                Informed minds.
                <br />
                <em>Safer spaces.</em>
              </h2>

              <p>
                Awareness is an important part of creating a safer
                environment. Through information and shared knowledge,
                we encourage a more informed approach to security.
              </p>
            </div>
          </Reveal>

          <div className="blog-why-grid">
            <Reveal>
              <article className="blog-why-card">
                <span className="blog-why-number">01</span>
                <span className="blog-small-label">STAY INFORMED</span>
                <h3>Stay Informed</h3>
                <p>
                  Keep up with relevant updates, perspectives and
                  developments in the security industry.
                </p>
                <span className="blog-why-line" />
              </article>
            </Reveal>

            <Reveal>
              <article className="blog-why-card">
                <span className="blog-why-number">02</span>
                <span className="blog-small-label">BUILD AWARENESS</span>
                <h3>Build Awareness</h3>
                <p>
                  Develop a better understanding of security and
                  the importance of preparedness.
                </p>
                <span className="blog-why-line" />
              </article>
            </Reveal>

            <Reveal>
              <article className="blog-why-card">
                <span className="blog-why-number">03</span>
                <span className="blog-small-label">SHARE KNOWLEDGE</span>
                <h3>Share Knowledge</h3>
                <p>
                  Encourage informed conversations and share
                  useful perspectives that benefit others.
                </p>
                <span className="blog-why-line" />
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* PEOPLE GALLERY */}
      <BlogPeopleGallery />
    </main>
  );
}