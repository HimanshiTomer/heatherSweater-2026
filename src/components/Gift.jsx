import { useState } from "react";
import TryOn from "./TryOn.jsx";
import { useInView } from "../hooks/useInView.js";
import { FRIEND, FROM, LETTER } from "../data/content.js";

export default function Gift() {
  const [ref, seen] = useInView();
  const [hug, setHug] = useState(false);
  return (
    <section ref={ref} className={"screen gift" + (seen ? " seen" : "")}>
      <TryOn />
      <div className="tag">
        <p className="hand" style={{ marginTop: "1.4rem" }}>And here it is.</p>
        <div className="note">
          <p>{FRIEND},</p>
          {LETTER.map((l, i) => <p key={i}>{l}</p>)}
          <p className="hand">{FROM} ✿</p>
        </div>
        <button onClick={() => setHug((v) => !v)}>{hug ? "Hug received" : "Tap for a hug"}</button>
        <div className="hug" aria-live="polite">{hug ? "Sent across every mile. 🤍" : ""}</div>
      </div>
    </section>
  );
}
