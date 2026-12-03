import { useRef } from "react";
import { PHOTOS } from "../data/content.js";
import { renderStripPng } from "../utils/image.js";
import { downloadBlob } from "../utils/download.js";

const PER_STRIP = 4;

export default function Photobooth() {
  const track = useRef(null);
  const frames = PHOTOS.length ? PHOTOS : Array(PER_STRIP * 2).fill(null);
  const strips = [];
  for (let i = 0; i < frames.length; i += PER_STRIP) strips.push(frames.slice(i, i + PER_STRIP));

  const go = (dir) => track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.8, behavior: "smooth" });
  const save = async (strip, n) => downloadBlob(`photobooth-strip-${n}.png`, await renderStripPng(strip));

  return (
    <section className="screen booth">
      <p className="chapter">The photobooth</p>
      <p>Some of our best moments, in a strip.</p>
      <div className="strips" ref={track} tabIndex={0} aria-label="Photo strips">
        {strips.map((strip, i) => (
          <figure className="strip" key={i} style={{ "--r": (i % 2 ? 2 : -2) + "deg" }}>
            {strip.map((src, j) => src ? <img key={j} src={src} alt="" /> : <div key={j} className="ph">photo</div>)}
            <figcaption className="hand">strip {i + 1}</figcaption>
            {strip.every(Boolean) && <button className="mini" onClick={() => save(strip, i + 1)}>Save</button>}
          </figure>
        ))}
      </div>
      <div className="nav">
        Welp, that's it for this year, unless...
      </div>
      <div>Maybe a Porter is due...</div>
    </section>
  );
}
