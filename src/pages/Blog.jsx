
import "./Blog.css";
import Reveal from "../components/Reveal/Reveal";
import { Link } from "react-router-dom";
import blogData from "../data/blogData";

const blogVideos = [
  {
    id: "01",
    title: "RKS Field Operations",
    category: "SECURITY IN ACTION",
    src: "https://res.cloudinary.com/k2adrkfy/video/upload/f_mp4/v1796121082/IMG_6329.mov",
  },
  {
    id: "02",
    title: "Professional Security",
    category: "OUR TEAM",
    src: "https://res.cloudinary.com/k2adrkfy/video/upload/v1796228501/IMG_6156.mov",
  },
];

function BlogVideoGallery() {
  const playVideo = (event) => {
    const video = event.currentTarget;
    video.play().catch(() => {});
  };

  const pauseVideo = (event) => {
    const video = event.currentTarget;
    video.pause();
  };

  const toggleVideo = (event) => {
    const video = event.currentTarget;

    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  return (
    <section className="blog-video-section">
      <div className="blog-video-inner">
        <div className="blog-section-label">
          <span>02 / RKS VIDEO JOURNAL</span>
          <span>BEHIND THE PRESENCE</span>
        </div>

        <div className="blog-video-heading">
          <div>
            <span className="blog-small-label">
              A CLOSER LOOK AT RKS
            </span>

            <h2>
              Protection in
              <br />
              <em>every moment.</em>
            </h2>
          </div>

          <p>
            A glimpse into our professional presence,
            security operations and commitment to
            maintaining safer environments.
          </p>
        </div>

        <div className="blog-video-grid">
          {blogVideos.map((video) => (
            <article className="blog-video-card" key={video.id}>
              <div className="blog-video-frame">
                <div className="blog-video-topline">
                  <span>RKS / {video.id}</span>
                  <span>ROYAL KINGS SECURITY</span>
                </div>

                <video
                  src={video.src}
                  muted
                  loop
                  playsInline
                  preload="none"
                  onMouseEnter={playVideo}
                  onMouseLeave={pauseVideo}
                  onClick={toggleVideo}
                  aria-label={video.title}
                  style={{ cursor: "pointer" }}
                >
                  Your browser does not support HTML video.
                </video>

                <span className="blog-video-frame-number">
                  {video.id}
                </span>
              </div>

              <div className="blog-video-caption">
                <div>
                  <span>{video.category}</span>
                  <h3>{video.title}</h3>
                </div>

                <span className="blog-video-caption-arrow">↗</span>
              </div>
            </article>
          ))}
        </div>

        <div className="blog-video-bottom">
          <span>PROFESSIONALISM / DISCIPLINE / TRUST</span>
          <span>RKS VIDEO COLLECTION</span>
        </div>
      </div>
    </section>
  );
}

function Blog() {
  return (
    <main className="blog-page">
      {/* HERO */}
      <section className="blog-hero">
        <div className="blog-hero-content">
          <Reveal animation="reveal-left">
            <span className="blog-eyebrow">
              ROYAL KINGS SECURITY / JOURNAL
            </span>

            <h1>
              Security
              <br />
              <em>Insights.</em>
            </h1>

            <p>
              Exploring perspectives, updates and knowledge
              that support a safer and more aware environment.
            </p>
          </Reveal>
        </div>

        <Reveal animation="reveal-up">
          <div className="blog-hero-image-wrap">
            <div className="blog-hero-image-top">
              <span>RKS / FEATURED</span>
              <span>ROYAL KINGS SECURITY</span>
            </div>

            <img
              src="https://res.cloudinary.com/k2adrkfy/image/upload/v1796123969/NB.jpg"
              alt="Royal Kings Security representative"
              fetchPriority="high"
            />

            <span className="blog-hero-image-number">01</span>
          </div>
        </Reveal>

        <div className="blog-hero-bottom">
          <span>01 — RKS JOURNAL</span>
          <span>INSIGHTS / UPDATES / PERSPECTIVES</span>
        </div>
      </section>

      {/* INTRO */}
      <section className="blog-intro">
        <div className="blog-section-label">
          <span>01 / THE JOURNAL</span>
          <span>KNOWLEDGE WITH PURPOSE</span>
        </div>

        <div className="blog-intro-content">
          <Reveal animation="reveal-left">
            <div className="blog-intro-heading">
              <span className="blog-small-label">
                INSIGHTS FROM RKS
              </span>

              <h2>
                Awareness
                <br />
                through <em>knowledge.</em>
              </h2>
            </div>
          </Reveal>

          <Reveal>
            <div className="blog-intro-description">
              <span className="blog-intro-number">01.</span>

              <p>
                Our journal brings together useful information,
                security perspectives and relevant updates.
                Explore ideas that highlight the importance
                of safety, awareness and professional security.
              </p>

              <div className="blog-intro-values">
                <span>01 / KNOWLEDGE</span>
                <span>02 / AWARENESS</span>
                <span>03 / INSIGHTS</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* VIDEO GALLERY */}
      <BlogVideoGallery />

      {/* ARTICLES */}
      <section className="blog-articles-section">
        <div className="blog-section-label">
          <span>03 / LATEST STORIES</span>
          <span>FROM THE RKS JOURNAL</span>
        </div>

        <div className="blog-articles-heading">
          <Reveal animation="reveal-left">
            <h2>
              Ideas worth
              <br />
              <em>exploring.</em>
            </h2>
          </Reveal>

          <Reveal>
            <p>
              Discover articles and updates covering
              security, safety and professional practices.
            </p>
          </Reveal>
        </div>

        <div className="blog-articles-grid">
          {blogData.map((blog, index) => (
            <Reveal key={blog.slug} animation="reveal-up">
              <article className="blog-card">
                <Link
                  to={`/blog/${blog.slug}`}
                  className="blog-card-image-link"
                  aria-label={`Read ${blog.title}`}
                >
                  <div className="blog-card-image">
                    <img
                      src={blog.image}
                      alt={blog.title}
                      loading="lazy"
                    />

                    <span className="blog-card-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="blog-image-category">
                      {blog.category}
                    </span>
                  </div>
                </Link>

                <div className="blog-card-content">
                  <div className="blog-card-meta">
                    <span>{blog.category}</span>
                    <span>{blog.date}</span>
                  </div>

                  <h3>
                    <Link to={`/blog/${blog.slug}`}>
                      {blog.title}
                    </Link>
                  </h3>

                  <p>{blog.excerpt}</p>

                  <div className="blog-card-bottom">
                    <span>{blog.readTime}</span>
                    <span className="blog-card-line"></span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="blog-articles-bottom">
          <span>KNOWLEDGE / AWARENESS / PROFESSIONALISM</span>
          <span>ROYAL KINGS SECURITY</span>
        </div>
      </section>

      {/* WHY JOURNAL */}
      <section className="blog-why">
        <div className="blog-section-label">
          <span>04 / WHY IT MATTERS</span>
          <span>THE VALUE OF AWARENESS</span>
        </div>

        <Reveal>
          <div className="blog-why-heading">
            <h2>
              Informed minds.
              <br />
              <em>Safer spaces.</em>
            </h2>

            <p>
              Understanding security begins with awareness.
              Sharing knowledge helps encourage responsible
              practices and a stronger approach to safety.
            </p>
          </div>
        </Reveal>

        <div className="blog-why-grid">
          <Reveal>
            <div className="blog-why-card">
              <span>01</span>
              <h3>Stay Informed</h3>
              <p>
                Explore relevant information and updates
                related to security and safety.
              </p>
              <div className="blog-why-line"></div>
            </div>
          </Reveal>

          <Reveal>
            <div className="blog-why-card">
              <span>02</span>
              <h3>Build Awareness</h3>
              <p>
                Understand the importance of awareness
                in everyday environments.
              </p>
              <div className="blog-why-line"></div>
            </div>
          </Reveal>

          <Reveal>
            <div className="blog-why-card">
              <span>03</span>
              <h3>Share Knowledge</h3>
              <p>
                Encourage informed thinking through
                useful perspectives and insights.
              </p>
              <div className="blog-why-line"></div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CLOSING */}
      <section className="blog-closing">
        <div className="blog-closing-decoration">RKS</div>

        <Reveal animation="reveal-left">
          <div className="blog-closing-content">
            <span>ROYAL KINGS SECURITY / JOURNAL</span>

            <h2>
              Knowledge.
              <br />
              <em>Awareness.</em>
            </h2>

            <p>
              A commitment to understanding security,
              encouraging awareness and supporting safer
              environments.
            </p>
          </div>
        </Reveal>

        <div className="blog-closing-bottom">
          <span>RKS / PROTECTION WITH PURPOSE</span>
          <span>05 — END OF JOURNAL</span>
        </div>
      </section>
    </main>
  );
}

export default Blog;
