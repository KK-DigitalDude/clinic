import React, { useEffect, useState } from "react";
import { CONFIG } from "../config";

/* Click-to-load Vimeo player: no autoplay on page load, fast on mobile.
   Tamil / English toggle picks which video to show. */
export default function VideoDemo() {
  const [lang, setLang] = useState(CONFIG.defaultVideoLang);
  const [playing, setPlaying] = useState(false);
  const [thumbs, setThumbs] = useState({});
  const v = CONFIG.videos[lang];

  // Poster thumbnails come from Vimeo's public oEmbed endpoint; falls back to a plain poster if unavailable.
  useEffect(() => {
    Object.entries(CONFIG.videos).forEach(([k, { id }]) => {
      fetch(`https://vimeo.com/api/oembed.json?url=${encodeURIComponent("https://vimeo.com/" + id)}&width=960`)
        .then((r) => (r.ok ? r.json() : Promise.reject()))
        .then((j) => setThumbs((t) => ({ ...t, [k]: j.thumbnail_url })))
        .catch(() => {});
    });
  }, []);

  const pick = (k) => { setLang(k); setPlaying(false); };

  return (
    <>
      <div className="lang" role="tablist" aria-label="Choose video language">
        {Object.entries(CONFIG.videos).map(([k, x]) => (
          <button key={k} role="tab" aria-selected={lang === k} className={lang === k ? "on" : ""} onClick={() => pick(k)}>
            {x.label}
          </button>
        ))}
      </div>
      <div className="player-wrap"><div className="player">
        {playing ? (
          <iframe
            src={`https://player.vimeo.com/video/${v.id}?autoplay=1&title=0&byline=0&portrait=0&dnt=1`}
            title={`Clinic Management Software demo (${v.label})`}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            aria-label={`Play the clinic management software demo video in ${v.label}`}
            style={thumbs[lang] ? { backgroundImage: `url(${thumbs[lang]})` } : undefined}
            onClick={() => setPlaying(true)}
          >
            <span className="play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg></span>
          </button>
        )}
      </div></div>
    </>
  );
}
