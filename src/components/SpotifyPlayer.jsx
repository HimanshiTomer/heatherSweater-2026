import { useState } from "react";
import { SPOTIFY_TRACK_ID, HERO } from "../data/content.js";

export default function SpotifyPlayer() {
  const [opened, setOpened] = useState(false);

  if (!SPOTIFY_TRACK_ID || SPOTIFY_TRACK_ID.startsWith("PASTE")) return null;

  return (
    <div className="spotify-bar">
      <p className="hand">{HERO.play}</p>
      <iframe
        className="spotify"
        title="Our song on Spotify"
        src={`https://open.spotify.com/embed/track/${SPOTIFY_TRACK_ID}?utm_source=generator`}
        width="100%"
        height="80"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      />
      {!opened && (
        <a
          className="spotify-link"
          href={`https://open.spotify.com/track/${SPOTIFY_TRACK_ID}`}
          target="_blank"
          rel="noreferrer"
          onClick={() => setOpened(true)}
        >
          Open in Spotify please, otherwise it'll give the depressing verse.
        </a>
      )}
    </div>
  );
}