import EmailThread from "./components/EmailThread.jsx";
import Gift from "./components/Gift.jsx";
import Photobooth from "./components/Photobooth.jsx";
import SpotifyPlayer from "./components/SpotifyPlayer.jsx";
import ThemeToggle from "./components/ThemeToggle.jsx";
import { useScrollProgress } from "./hooks/useScrollProgress.js";
import { HERO } from "./data/content.js";

export default function App() {
  const progress = useScrollProgress();
  return (
    <>
      <ThemeToggle />
      <div className="thread" style={{ height: progress * 100 + "vh" }} aria-hidden="true" />
      <main>
        <section className="screen hero">
          <SpotifyPlayer />
          <p className="hand">{HERO.kicker}</p>
          <h1>{HERO.title}</h1>
          <p className="scroll">{HERO.hint}</p>
        </section>
        <EmailThread />
        <Gift />
        <Photobooth />
      </main>
    </>
  );
}