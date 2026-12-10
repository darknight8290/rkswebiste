
import { useEffect, useRef, useState } from "react";
import { MapPin, ArrowUpRight, ShieldCheck } from "lucide-react";
import "./HeroAnimation.css";

const COVERAGE =
  "Security guard, corporate, event and surveillance services.";

const CITIES = [
  {
    id: "jaipur",
    name: "Jaipur",
    number: "01",
    lat: 26.9124,
    lon: 75.7873,
    known: "The Pink City and the capital of Rajasthan.",
    landmarks: "Amer Fort, Hawa Mahal, City Palace and Jantar Mantar.",
    location: "26.91° N, 75.79° E in eastern Rajasthan.",
    description:
      "Supporting businesses, public spaces and private establishments with professional security solutions across Jaipur.",
  },
  {
    id: "jodhpur",
    name: "Jodhpur",
    number: "02",
    lat: 26.2389,
    lon: 73.0243,
    known: "The Blue City and gateway to the Thar Desert.",
    landmarks: "Mehrangarh Fort, Umaid Bhawan Palace and Jaswant Thada.",
    location: "26.24° N, 73.02° E in western Rajasthan.",
    description:
      "Reliable security support for corporate premises, commercial properties and events throughout Jodhpur.",
  },
  {
    id: "udaipur",
    name: "Udaipur",
    number: "03",
    lat: 24.5854,
    lon: 73.7125,
    known: "The City of Lakes, surrounded by the Aravalli hills.",
    landmarks: "City Palace, Lake Pichola and Fateh Sagar Lake.",
    location: "24.59° N, 73.71° E in southern Rajasthan.",
    description:
      "Professional security solutions for hospitality, private properties, corporate locations and special events.",
  },
  {
    id: "jaisalmer",
    name: "Jaisalmer",
    number: "04",
    lat: 26.9157,
    lon: 70.9083,
    known: "The Golden City, known for its yellow sandstone architecture.",
    landmarks: "Jaisalmer Fort and the Sam Sand Dunes.",
    location: "26.92° N, 70.91° E in western Rajasthan.",
    description:
      "Security services designed to support local businesses, properties and event requirements.",
  },
  {
    id: "bikaner",
    name: "Bikaner",
    number: "05",
    lat: 28.0229,
    lon: 73.3119,
    known: "A historic desert city in northern Rajasthan.",
    landmarks: "Junagarh Fort and Karni Mata Temple.",
    location: "28.02° N, 73.31° E in northern Rajasthan.",
    description:
      "Security coverage for commercial facilities, private establishments and organised events.",
  },
  {
    id: "ajmer",
    name: "Ajmer",
    number: "06",
    lat: 26.4499,
    lon: 74.6399,
    known: "A historic city in the Aravalli range, close to Pushkar.",
    landmarks: "Ajmer Sharif Dargah and Ana Sagar Lake.",
    location: "26.45° N, 74.64° E in central Rajasthan.",
    description:
      "Dependable security personnel and property protection solutions for local requirements.",
  },
  {
    id: "kota",
    name: "Kota",
    number: "07",
    lat: 25.2138,
    lon: 75.8648,
    known: "An education and industrial hub on the Chambal River.",
    landmarks: "Kota Garh and Chambal Garden.",
    location: "25.21° N, 75.86° E in south-eastern Rajasthan.",
    description:
      "Professional security support for educational institutions, commercial spaces and industrial premises.",
  },
  {
    id: "bharatpur",
    name: "Bharatpur",
    number: "08",
    lat: 27.2152,
    lon: 77.4938,
    known: "The eastern gateway of Rajasthan.",
    landmarks: "Keoladeo National Park and Lohagarh Fort.",
    location: "27.22° N, 77.49° E in eastern Rajasthan.",
    description:
      "Security services for business premises, properties and event locations across the region.",
  },
];

const OUTLINE = [
  [69.5, 26.5],
  [69.7, 27.2],
  [70.4, 28.0],
  [71.2, 28.6],
  [72.0, 29.0],
  [72.9, 29.5],
  [73.9, 30.0],
  [74.6, 30.1],
  [75.0, 29.7],
  [75.4, 29.3],
  [75.0, 28.8],
  [75.6, 28.3],
  [76.2, 28.1],
  [76.7, 28.2],
  [77.0, 27.8],
  [77.8, 27.5],
  [78.2, 26.9],
  [78.1, 26.4],
  [77.4, 26.0],
  [77.0, 25.4],
  [77.4, 25.0],
  [77.1, 24.5],
  [76.4, 24.2],
  [75.9, 23.7],
  [74.9, 23.9],
  [74.4, 23.4],
  [74.2, 23.05],
  [73.7, 23.3],
  [73.0, 23.8],
  [72.6, 24.3],
  [71.8, 24.6],
  [71.2, 24.8],
  [70.4, 25.1],
  [69.8, 25.6],
];

const ARAVALLI = [
  [72.71, 24.59],
  [73.4, 25.2],
  [74.0, 25.8],
  [74.6, 26.35],
  [75.3, 27.0],
  [76.0, 27.6],
  [76.5, 28.2],
];

const CHAMBAL = [
  [75.7, 24.8],
  [75.85, 25.2],
  [76.4, 25.9],
  [77.2, 26.4],
  [78.0, 26.6],
];

function createProjector(width, height) {
  const cosLat = Math.cos((26.5 * Math.PI) / 180);

  const allPoints = [
    ...OUTLINE,
    ...CITIES.map((city) => [city.lon, city.lat]),
  ];

  const xs = allPoints.map(([lon]) => lon * cosLat);
  const ys = allPoints.map(([, lat]) => lat);

  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);

  const padding = Math.min(75, Math.max(28, width * 0.055));

  const scale = Math.min(
    (width - padding * 2) / (maxX - minX),
    (height - padding * 2) / (maxY - minY)
  );

  const mapWidth = (maxX - minX) * scale;
  const mapHeight = (maxY - minY) * scale;

  const offsetX = (width - mapWidth) / 2;
  const offsetY = (height - mapHeight) / 2;

  return (lon, lat) => [
    offsetX + (lon * cosLat - minX) * scale,
    height - offsetY - (lat - minY) * scale,
  ];
}

function drawMap(ctx, width, height, activeId) {
  const project = createProjector(width, height);

  const gradient = ctx.createRadialGradient(
    width * 0.5,
    height * 0.4,
    10,
    width * 0.5,
    height * 0.5,
    Math.max(width, height) * 0.8
  );

  gradient.addColorStop(0, "#382414");
  gradient.addColorStop(1, "#120b07");

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  // Background grid
  ctx.strokeStyle = "rgba(243, 200, 122, 0.07)";
  ctx.lineWidth = 1;
  ctx.beginPath();

  const gridSize = 48;

  for (let x = 0; x < width; x += gridSize) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
  }

  for (let y = 0; y < height; y += gridSize) {
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
  }

  ctx.stroke();

  // Rajasthan outline
  const outlinePoints = OUTLINE.map(([lon, lat]) =>
    project(lon, lat)
  );

  ctx.beginPath();

  outlinePoints.forEach(([x, y], index) => {
    if (index === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });

  ctx.closePath();

  ctx.fillStyle = "rgba(243, 200, 122, 0.09)";
  ctx.fill();

  ctx.save();
  ctx.shadowColor = "rgba(243, 200, 122, 0.45)";
  ctx.shadowBlur = 10;
  ctx.strokeStyle = "#E6B96D";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();

  // Decorations clipped inside Rajasthan
  ctx.save();
  ctx.beginPath();

  outlinePoints.forEach(([x, y], index) => {
    if (index === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });

  ctx.closePath();
  ctx.clip();

  // Dot texture
  ctx.fillStyle = "rgba(255, 218, 164, 0.16)";

  for (let x = 10; x < width; x += 17) {
    for (let y = 10; y < height; y += 17) {
      ctx.beginPath();
      ctx.arc(x, y, 1, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Aravalli range
  const mountains = ARAVALLI.map(([lon, lat]) =>
    project(lon, lat)
  );

  ctx.beginPath();

  mountains.forEach(([x, y], index) => {
    if (index === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });

  ctx.strokeStyle = "rgba(202, 139, 74, 0.55)";
  ctx.lineWidth = 3;
  ctx.stroke();

  // Chambal river
  const river = CHAMBAL.map(([lon, lat]) =>
    project(lon, lat)
  );

  ctx.beginPath();

  river.forEach(([x, y], index) => {
    if (index === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });

  ctx.strokeStyle = "rgba(119, 177, 195, 0.65)";
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.restore();

  // Regional label
  ctx.fillStyle = "rgba(243, 200, 122, 0.45)";
  ctx.font = "600 12px Arial";
  ctx.letterSpacing = "3px";
  ctx.fillText("THAR DESERT", width * 0.12, height * 0.29);
  ctx.letterSpacing = "0px";

  // City markers
  const hitPoints = [];

  CITIES.forEach((city) => {
    const [x, y] = project(city.lon, city.lat);
    const active = city.id === activeId;

    hitPoints.push({ id: city.id, x, y });

    if (active) {
      ctx.beginPath();
      ctx.arc(x, y, 16, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(243, 200, 122, 0.6)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(x, y, 5, 0, Math.PI * 2);
      ctx.fillStyle = "#F3C87A";
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.arc(x, y, 3.5, 0, Math.PI * 2);
      ctx.fillStyle = "#EAC58C";
      ctx.fill();
    }

    ctx.font = `${active ? "700 14px" : "500 11px"} Arial`;

    ctx.fillStyle = active
      ? "#FFFFFF"
      : "rgba(255, 235, 205, 0.85)";

    ctx.textAlign = "left";
    ctx.fillText(city.name, x + 9, y + 4);
  });

  return hitPoints;
}

export default function HeroAnimation() {
  const [idx, setIdx] = useState(0);

  const canvasRef = useRef(null);
  const hitPointsRef = useRef([]);
  const mapWrapRef = useRef(null);

  const city = CITIES[idx];

  // Draw and resize interactive map
  useEffect(() => {
    const canvas = canvasRef.current;
    const wrapper = mapWrapRef.current;

    if (!canvas || !wrapper) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const draw = () => {
      const rect = wrapper.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;

      if (!width || !height) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      hitPointsRef.current = drawMap(
        ctx,
        width,
        height,
        city.id
      );
    };

    const observer = new ResizeObserver(draw);
    observer.observe(wrapper);

    draw();

    return () => observer.disconnect();
  }, [idx]);

  // Select city by clicking its marker
  const handleMapClick = (event) => {
    const rect = canvasRef.current.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const selected = hitPointsRef.current.find((point) =>
      Math.hypot(point.x - x, point.y - y) < 25
    );

    if (selected) {
      const newIndex = CITIES.findIndex(
        (item) => item.id === selected.id
      );

      if (newIndex !== -1) setIdx(newIndex);
    }
  };

  const previousCity = () => {
    setIdx((current) =>
      current === 0 ? CITIES.length - 1 : current - 1
    );
  };

  const nextCity = () => {
    setIdx((current) =>
      current === CITIES.length - 1 ? 0 : current + 1
    );
  };

  return (
    <section className="rks-coverage">
      <div className="rks-map-section">

        {/* SECTION HEADING */}
        <div className="rks-map-heading">
          <div>
            <span className="rks-eyebrow">
              <span className="rks-gold-line" />
              OUR PRESENCE
            </span>

            <h2>
              Security Across
              <span> Rajasthan.</span>
            </h2>
          </div>

          <p>
            Professional protection, local understanding
            and dependable security solutions.
          </p>
        </div>

        {/* THREE COLUMN MAP LAYOUT */}
        <div className="rks-map-layout">

          {/* LEFT: CITY SELECTOR */}
          <aside className="rks-city-selector">

            <div className="rks-selector-heading">
              <span>EXPLORE LOCATIONS</span>
              <span>08 CITIES</span>
            </div>

            <div className="rks-city-list">
              {CITIES.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  className={`rks-city-button ${
                    idx === index ? "active" : ""
                  }`}
                  onClick={() => setIdx(index)}
                  aria-pressed={idx === index}
                >
                  <span className="rks-city-number">
                    {item.number}
                  </span>

                  <span className="rks-city-name">
                    {item.name}
                  </span>

                  <ArrowUpRight
                    className="rks-city-arrow"
                    size={14}
                  />
                </button>
              ))}
            </div>

            <div className="rks-map-note">
              <MapPin size={14} />
              <span>Rajasthan, India</span>
            </div>

          </aside>

          {/* CENTER: INTERACTIVE MAP */}
          <div className="rks-map-wrap" ref={mapWrapRef}>

            <canvas
              ref={canvasRef}
              className="rks-map-canvas"
              onClick={handleMapClick}
              role="img"
              aria-label="Interactive map of Rajasthan with selectable cities"
            />

            <div className="rks-map-top-label">
              <span>01 — 08</span>
              <span>RAJASTHAN / INDIA</span>
            </div>

            <div className="rks-map-bottom-label">
              SELECT A CITY TO EXPLORE
            </div>

          </div>

          {/* RIGHT: CITY INFORMATION */}
          <div
            className="rks-city-panel"
            key={city.id}
            aria-live="polite"
          >

            <div className="rks-city-main">

              <div className="rks-city-overline">
                <span>LOCATION {city.number}</span>

                <span className="rks-status">
                  <span />
                  RKS PRESENCE
                </span>
              </div>

              <h2>{city.name}</h2>

              <p className="rks-city-description">
                {city.description}
              </p>

              <div className="rks-city-controls">

                <button
                  type="button"
                  onClick={previousCity}
                  aria-label="Previous city"
                >
                  PREVIOUS
                </button>

                <span>
                  {String(idx + 1).padStart(2, "0")}
                  <span> / 08</span>
                </span>

                <button
                  type="button"
                  onClick={nextCity}
                  aria-label="Next city"
                >
                  NEXT <ArrowUpRight size={13} />
                </button>

              </div>

            </div>

            <div className="rks-city-details">

              <div className="rks-detail-row">
                <span>KNOWN AS</span>
                <p>{city.known}</p>
              </div>

              <div className="rks-detail-row">
                <span>LANDMARKS</span>
                <p>{city.landmarks}</p>
              </div>

              <div className="rks-detail-row">
                <span>LOCATION</span>
                <p>{city.location}</p>
              </div>

              <div className="rks-detail-row rks-coverage-detail">
                <span>
                  <ShieldCheck size={14} />
                  RKS SERVICES
                </span>
                <p>{COVERAGE}</p>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
