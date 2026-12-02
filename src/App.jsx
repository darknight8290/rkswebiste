
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { lazy, Suspense, useEffect } from "react";
import services from "./data/servicesData";
import blogData from "./data/blogData";

import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";

import CurtainIntro from "./components/CurtainIntro/CurtainIntro";
import SmoothScroll from "./components/SmoothScroll/SmoothScroll";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";

const Contact = lazy(() => import("./pages/Contact"));
const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Services = lazy(() => import("./pages/Services"));
const ServiceDetail = lazy(() => import("./pages/ServiceDetail"));
const Projects = lazy(() => import("./pages/Projects"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogDetail = lazy(() => import("./pages/BlogDetail"));
const Career = lazy(() => import("./pages/Career"));
const PlaceholderPage = lazy(() => import("./pages/PlaceholderPage"));

import "./styles/global.css";
import "./styles/animations.css";

const siteOrigin = "https://royalkingssecurity.com";

function PageMetadata() {
  const { pathname } = useLocation();
  useEffect(() => {
    const normalizedPath = pathname.replace(/\/$/, "") || "/";
    const service = normalizedPath.startsWith("/services/")
      ? services.find((item) => `/services/${item.slug}` === normalizedPath)
      : null;
    const article = normalizedPath.startsWith("/blog/")
      ? blogData.find((item) => `/blog/${item.slug}` === normalizedPath)
      : null;
    const page = service
      ? { title: `${service.title} | Royal Kings Security`, description: service.description }
      : article
        ? { title: `${article.title} | Royal Kings Security`, description: article.excerpt }
        : ({
          "/": { title: "Royal Kings Security | Professional Security Services in Rajasthan", description: "Professional security guards and tailored security solutions for events, businesses, residences and institutions across Rajasthan." },
          "/about": { title: "About Royal Kings Security | Our Team & Values", description: "Learn about Royal Kings Security, our professional approach, leadership and commitment to dependable security services." },
          "/services": { title: "Security Guard Services in Rajasthan | Royal Kings Security", description: "Explore event, residential, hospitality, education and business security services from Royal Kings Security." },
          "/projects": { title: "Security Projects & Clients | Royal Kings Security", description: "Explore Royal Kings Security's client organizations, security experience and service capabilities." },
          "/blog": { title: "Security Insights & Journal | Royal Kings Security", description: "Read practical security insights for events, workplaces and modern security operations." },
          "/career": { title: "Security Careers | Join Royal Kings Security", description: "Explore career opportunities with Royal Kings Security and connect with our team." },
          "/contact": { title: "Contact Royal Kings Security | Request Security Support", description: "Contact Royal Kings Security to discuss professional security services and request assistance." },
        }[normalizedPath] || { title: "Page Not Found | Royal Kings Security", description: "The page you requested could not be found." });

    document.title = page.title;
    const setMeta = (selector, attribute, value, create) => {
      let element = document.head.querySelector(selector);
      if (!element && create) {
        element = document.createElement("meta");
        document.head.appendChild(element);
      }
      if (element) element.setAttribute(attribute, value);
    };
    setMeta('meta[name="description"]', "content", page.description, true);
    setMeta('meta[property="og:title"]', "content", page.title, true);
    setMeta('meta[property="og:description"]', "content", page.description, true);
    setMeta('meta[property="og:url"]', "content", `${siteOrigin}${normalizedPath}`, true);
    setMeta('meta[name="twitter:card"]', "content", "summary_large_image", true);
    setMeta('meta[name="twitter:title"]', "content", page.title, true);
    setMeta('meta[name="twitter:description"]', "content", page.description, true);
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = `${siteOrigin}${normalizedPath}`;
  }, [pathname]);
  return null;
}

function App() {
  useEffect(() => {
    window.history.scrollRestoration = "manual";

    const isMedia = (target) =>
      target instanceof Element && target.closest("img, video");
    const preventMediaContextMenu = (event) => {
      if (isMedia(event.target)) event.preventDefault();
    };
    const preventMediaDrag = (event) => {
      if (isMedia(event.target)) event.preventDefault();
    };

    document.addEventListener("contextmenu", preventMediaContextMenu);
    document.addEventListener("dragstart", preventMediaDrag);

    return () => {
      document.removeEventListener("contextmenu", preventMediaContextMenu);
      document.removeEventListener("dragstart", preventMediaDrag);
    };
  }, []);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <PageMetadata />
      <SmoothScroll />
      <CurtainIntro />
      <Navbar />

      <div className="route-content">
        <Suspense fallback={<div className="page-loading" aria-live="polite">Loading…</div>}>
        <Routes>
          <Route path="/home" element={<Navigate to="/" replace />} />
          <Route path="/index.html" element={<Navigate to="/" replace />} />
          <Route path="/" element={<Home />} />

          <Route path="/about" element={<About />} />

          <Route path="/services" element={<Services />} />
          <Route
            path="/services/:slug"
            element={<ServiceDetail />}
          />

          <Route path="/projects" element={<Projects />} />

          <Route path="/blog/:slug" element={<BlogDetail />} />
          <Route path="/blog" element={<Blog />} />

          <Route path="/career" element={<Career />} />

          <Route path="/contact" element={<Contact />} />

          <Route
            path="*"
            element={
              <PlaceholderPage
                title="Page Not Found"
                number="404"
              />
            }
          />
        </Routes>
        </Suspense>
      </div>

      {/* GLOBAL FOOTER */}
      <Footer />

    </BrowserRouter>
  );
}

export default App;
