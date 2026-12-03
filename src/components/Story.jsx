import { CHAPTERS } from "../data/content.js";

export default function Story() {
  return CHAPTERS.map((c) => (
    <section className="screen story" key={c.label}>
      <p className="chapter">{c.label}</p>
      {c.lines.map((line, i) => <p key={i}>{line}</p>)}
    </section>
  ));
}
