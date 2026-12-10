import { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";

import {
  Menu,
  X,
  House,
  UserRound,
  ShieldCheck,
  FolderKanban,
  Newspaper,
  BriefcaseBusiness,
  Mail,
  ArrowUpRight,
} from "lucide-react";

import "./Navbar.css";

const navLinks = [
  { name: "Home", path: "/", icon: House },
  { name: "About", path: "/about", icon: UserRound },
  { name: "Services", path: "/services", icon: ShieldCheck },
  { name: "Projects", path: "/projects", icon: FolderKanban },
  { name: "Blog", path: "/blog", icon: Newspaper },
  { name: "Career", path: "/career", icon: BriefcaseBusiness },
  { name: "Contact", path: "/contact", icon: Mail },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  // Show the header background after the homepage hero has fully scrolled away.
  useEffect(() => {
    const handleScroll = () => {
      const hero = document.querySelector(".rk-track");
      setScrolled(
        hero
          ? hero.getBoundingClientRect().bottom <= 0
          : window.scrollY > 40,
      );
    };

    handleScroll(); // set correct state on first load / refresh
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [pathname]);

  // Close menu with Escape key
  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", closeOnEscape);

    return () => {
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Close menu if viewport changes to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <>
      {/* HEADER LOGO */}
      <header className={`rks-navbar ${scrolled ? "is-scrolled" : ""}`}>
        <Link
          to="/"
          className="rks-logo"
          aria-label="Royal Kings Security homepage"
          onClick={() => setMenuOpen(false)}
        >
          <img
            src="/rks-logo.webp"
            alt="RKS Royal Kings Security"
          />
        </Link>
      </header>

      {/* NAVIGATION */}
      <div className={`radial-navigation ${menuOpen ? "is-open" : ""}`}>

        {/* NAVIGATION LINKS */}
        <nav
        id="main-navigation"
          className="radial-navigation-items"
          aria-label="Main navigation"
          aria-hidden={!menuOpen}
        >
          {navLinks.map((link, index) => {
            const Icon = link.icon;

            const angle = 180 + index * 18;

            return (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.path === "/"}
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => setMenuOpen(false)}
                data-label={link.name}
                style={{
                  "--angle": `${angle}deg`,
                  "--counter-angle": `${-angle}deg`,
                  "--item-delay": `${index * 60}ms`,
                }}
                className={({ isActive }) =>
                  `radial-nav-link ${isActive ? "active" : ""}`
                }
              >
                <Icon
                  size={19}
                  strokeWidth={1.7}
                  className="radial-link-icon"
                />

                <span className="radial-nav-label">
                  {link.name}
                </span>

                <ArrowUpRight
                  className="mobile-nav-arrow"
                  size={17}
                />
              </NavLink>
            );
          })}
        </nav>

        {/* MENU BUTTON */}
        <button
          className="radial-menu-toggle"
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
        >
          <span className="radial-toggle-icon">
            {menuOpen ? (
              <X size={22} />
            ) : (
              <Menu size={22} />
            )}
          </span>
        </button>
      </div>

      {/* DESKTOP BACKDROP */}
      {menuOpen && (
        <button
          className="radial-menu-backdrop"
          aria-label="Close navigation"
          onClick={() => setMenuOpen(false)}
        />
      )}
    </>
  );
}

export default Navbar;