import { EMAIL } from "../data/content.js";
import { useInView } from "../hooks/useInView.js";

function Message({ m, index }) {
  const [ref, seen] = useInView(0.15);
  return (
    <article ref={ref} className={"mail-msg" + (seen ? " seen" : "")} style={{ "--d": index * 0.08 + "s" }}>
      <header className="mail-head">
        <span className="mail-avatar" style={{ "--hue": m.hue }}>{m.from[0]}</span>
        <div className="mail-meta">
          <span className="mail-from">{m.from}</span>
          <span className="mail-to">to {m.to} ▾</span>
        </div>
      </header>
      {m.link && (
        <a className="mail-link" href={m.link} target="_blank" rel="noreferrer">{m.link}</a>
      )}
      <div className="mail-body">{m.body}</div>
      {m.attachment && (
        <a className="mail-attach" href={m.link} target="_blank" rel="noreferrer">
          <span className="mail-yt">▶</span>
          <span className="mail-attach-text">
            <span className="mail-attach-title">{m.attachment}</span>
            <span className="mail-attach-sub">YouTube</span>
          </span>
        </a>
      )}
      {m.dots && <span className="mail-dots">•••</span>}
    </article>
  );
}

export default function EmailThread() {
  return (
    <section className="screen mail">
      <div className="mail-card">
        <h2 className="mail-subject">
          {EMAIL.subject}
          <span className="mail-chip">Inbox ×</span>
        </h2>
        {EMAIL.messages.map((m, i) => <Message key={i} m={m} index={i} />)}
        <div className="mail-actions" aria-hidden="true">
          <span>↩ Reply</span>
          <span>↪ Forward</span>
          <span>☺</span>
        </div>
      </div>
    </section>
  );
}