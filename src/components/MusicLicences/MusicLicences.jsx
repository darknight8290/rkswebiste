import "./MusicLicences.css";
import { useState, useRef } from "react";
import Reveal from "../Reveal/Reveal";
import { ShieldCheck } from "lucide-react";

/*
  IMAGES live in:  public/images/licences/
  (ppl.svg, iprs.svg, novex.svg, police-permission.svg)
  Replace any path with an official logo or photo whenever you like.
*/
const permissions = [
  {
    id: "ppl",
    tab: "PPL",
    tabNote: "Recorded music",
    kind: "MUSIC LICENCE",
    name: "Phonographic Performance Limited",
    image: "/images/licences/ppl.svg",
    summary:
      "\u201CPPL licence\u201D most commonly refers to the public performance music licence from Phonographic Performance Limited. It is the permission asked for when pre-recorded songs are played in public.",
    details: [
      {
        label: "WHAT IT COVERS",
        text: "Sound recordings: songs as recorded and released.",
      },
      {
        label: "WHEN IT COMES UP",
        text: "When pre-recorded songs are played in public, for example by a DJ, from speakers or from a playlist, at events, hotels, restaurants, malls and other venues.",
      },
      {
        label: "ISSUED BY",
        text: "Phonographic Performance Limited (PPL India).",
      },
      {
        label: "GOOD TO KNOW",
        text: "Not to be confused with a Private Pilot Licence in aviation. Fees usually depend on the type of venue, the size of the event and how long music is played, so ask for a written rate card.",
      },
    ],
  },
  {
    id: "iprs",
    tab: "IPRS",
    tabNote: "Tunes & lyrics",
    kind: "MUSIC LICENCE",
    name: "Indian Performing Right Society",
    image: "/images/licences/iprs.svg",
    summary:
      "The Indian Performing Right Society (IPRS) grants licences under India\u2019s Copyright Act, 1957 for the public performance, broadcasting and streaming of musical works (compositions and tunes) and associated literary works (lyrics).",
    details: [
      {
        label: "WHAT IT COVERS",
        text: "Musical compositions (the tune) and the lyrics (the words), not the recording itself.",
      },
      {
        label: "WHEN IT COMES UP",
        text: "When songs are performed live by singers or bands, and when recorded songs are played, because the tune and lyrics carry their own rights.",
      },
      {
        label: "ISSUED BY",
        text: "Indian Performing Right Society Limited (IPRS), a copyright society registered by the Central Government.",
      },
      {
        label: "GOOD TO KNOW",
        text: "Fees are usually based on factors such as where the event is held, how long it runs and how many works are used.",
      },
    ],
  },
  {
    id: "novex",
    tab: "NOVEX",
    tabNote: "Label-based licence",
    kind: "MUSIC LICENCE",
    name: "Novex Communications",
    image: "/images/licences/novex.svg",
    summary:
      "\u201CNOVEX\u201D is a brand name rather than an acronym. It refers to a public performance music licence issued by Novex Communications Private Limited in India.",
    details: [
      {
        label: "WHAT IT COVERS",
        text: "Public performance of sound recordings from the music labels that have given Novex those rights.",
      },
      {
        label: "WHEN IT COMES UP",
        text: "When venues, hotels, restaurants or organisers play songs from those labels. For example, Saregama was reported in 2025 to have moved its public performance licensing to Novex.",
      },
      {
        label: "ISSUED BY",
        text: "Novex Communications Private Limited.",
      },
      {
        label: "GOOD TO KNOW",
        text: "Novex is a private licensing company, and where it can ask for fees, for example at weddings, has been debated by hotel bodies and in courts. Confirm with your venue or a legal adviser.",
      },
    ],
  },
  {
    id: "police",
    tab: "POLICE",
    tabNote: "DJ & loudspeaker",
    kind: "POLICE / ADMINISTRATION PERMISSION",
    name: "Written Permission for DJ & Loudspeaker",
    image: "/images/licences/police-permission.svg",
    summary:
      "In Jodhpur and across Rajasthan, you need prior written permission from the competent authority to use a DJ or loudspeaker for an event. This is about sound, not music copyright.",
    details: [
      {
        label: "WHAT IT COVERS",
        text: "Use of a DJ, loudspeaker or public address system at an event, under the Noise Pollution (Regulation and Control) Rules, 2000 and Rajasthan Police guidelines.",
      },
      {
        label: "WHEN IT COMES UP",
        text: "Before any event that uses a DJ or loudspeaker. Outdoor DJs and loudspeakers are prohibited at night, from 10:00 PM to 6:00 AM.",
      },
      {
        label: "ISSUED BY",
        text: "The District Magistrate, the Police Commissioner/DCP, or the authorised local police or administration.",
      },
      {
        label: "GOOD TO KNOW",
        text: "Apply early, keep the written permission with you on the day and keep the sound within permitted noise limits. Exceptions are limited and set by the authorities, so confirm timings.",
      },
    ],
  },
];

const goodToKnow = [
  {
    title: "Recording \u2260 composition",
    text: "A licence for the recording does not, on its own, cover the tune and lyrics, and the reverse is also true.",
  },
  {
    title: "Music licence \u2260 sound permission",
    text: "PPL, IPRS and Novex are about the music. Police permission is about the DJ or loudspeaker. An event can need both.",
  },
  {
    title: "Every event is different",
    text: "Some social events have an exemption under Section 52(1)(za) of the Copyright Act. Ask your venue or a legal adviser, and keep certificates ready on the day.",
  },
];

function MusicLicences() {
  const [activeId, setActiveId] = useState(permissions[0].id);
  const tabRefs = useRef([]);

  const activeIndex = permissions.findIndex((item) => item.id === activeId);
  const active = permissions[activeIndex];

  // Arrow-key navigation between tabs
  const handleKeyDown = (event, index) => {
    let next = null;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      next = (index + 1) % permissions.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      next = (index - 1 + permissions.length) % permissions.length;
    }

    if (next !== null) {
      event.preventDefault();
      setActiveId(permissions[next].id);
      tabRefs.current[next]?.focus();
    }
  };

  return (
    <section className="music-licences" id="music-licences">
      <Reveal>
        <div className="home-section-top">
          <span>09 / EVENT PERMISSIONS</span>
          <span>MUSIC &amp; SOUND</span>
        </div>
      </Reveal>

      <div className="home-heading-row">
        <Reveal animation="reveal-left">
          <div>
            <span className="home-eyebrow">PLANNING AN EVENT?</span>

            <h2>
              Before the music plays,
              <br />
              <em>know the permissions.</em>
            </h2>
          </div>
        </Reveal>

        <Reveal>
          <p>
            Venues and organisers are often asked for music licences and DJ
            permissions at weddings, concerts and corporate events. Choose one
            below to see what it means, in plain words.
          </p>
        </Reveal>
      </div>

      <Reveal>
        <div className="licence-tabs-wrap">
          {/* TABS */}
          <div
            className="licence-tabs"
            role="tablist"
            aria-label="Event permissions"
          >
            {permissions.map((item, index) => (
              <button
                key={item.id}
                ref={(el) => (tabRefs.current[index] = el)}
                type="button"
                role="tab"
                id={`licence-tab-${item.id}`}
                aria-selected={item.id === activeId}
                aria-controls={`licence-panel-${item.id}`}
                tabIndex={item.id === activeId ? 0 : -1}
                className={`licence-tab${
                  item.id === activeId ? " is-active" : ""
                }`}
                onClick={() => setActiveId(item.id)}
                onKeyDown={(event) => handleKeyDown(event, index)}
              >
                <span className="licence-tab-name">{item.tab}</span>
                <span className="licence-tab-note">{item.tabNote}</span>
              </button>
            ))}
          </div>

          {/* PANEL */}
          <div
            className="licence-panel"
            role="tabpanel"
            id={`licence-panel-${active.id}`}
            aria-labelledby={`licence-tab-${active.id}`}
            key={active.id}
          >
            <div className="licence-panel-image">
              <img
                src={active.image}
                alt={active.name}
                decoding="async"
                draggable="false"
              />
            </div>

            <div className="licence-panel-content">
              <span className="licence-kind">{active.kind}</span>

              <h3>{active.name}</h3>

              <p className="licence-summary">{active.summary}</p>

              <dl className="licence-details">
                {active.details.map((detail) => (
                  <div key={detail.label}>
                    <dt>{detail.label}</dt>
                    <dd>{detail.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal>
        <div className="licence-know">
          <div className="licence-know-head">
            <ShieldCheck size={22} strokeWidth={1.5} />
            <h3>Good to know</h3>
          </div>

          <div className="licence-know-grid">
            {goodToKnow.map((item) => (
              <div key={item.title} className="licence-know-item">
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </div>
            ))}
          </div>

          <p className="licence-disclaimer">
            General information, not legal advice. Rules, timings and court
            rulings can change, so please confirm what applies to your event.
          </p>
        </div>
      </Reveal>
    </section>
  );
}

export default MusicLicences;