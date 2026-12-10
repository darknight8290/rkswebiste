
import { useEffect, useState } from "react";
import "./CurtainIntro.css";

function CurtainIntro() {
  const canUseStorage = () => {
    try {
      return window.sessionStorage.getItem("rksIntroSeenV4") !== "true";
    } catch {
      return false;
    }
  };

  const [visible, setVisible] = useState(() => {
    return canUseStorage() && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  const [opening, setOpening] = useState(false);

  useEffect(() => {
    if (!visible) return;

    const openingTimer = setTimeout(() => {
      setOpening(true);
    }, 180);

    const removeTimer = setTimeout(() => {
      try {
        window.sessionStorage.setItem("rksIntroSeenV4", "true");
      } catch {
        // Storage can be unavailable in private browsing; the intro still closes.
      }
      setVisible(false);
    }, 1000);

    return () => {
      clearTimeout(openingTimer);
      clearTimeout(removeTimer);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div className={`curtain-intro ${opening ? "opening" : ""}`}>
      <div className="curtain-panel curtain-left" />
      <div className="curtain-panel curtain-right" />

      <div className="curtain-content">
        <div className="curtain-logo">
          <img
            src="/rks-logo.webp"
            alt="RKS Royal Kings Security"
          />
        </div>

        <div className="curtain-gold-line" />
      </div>

      <div className="curtain-caption">
        SAFETY · TRUST · RELIABILITY
      </div>
    </div>
  );
}

export default CurtainIntro;
