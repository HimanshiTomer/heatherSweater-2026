import { useRef, useState } from "react";
import Sweater from "./Sweater.jsx";
import { useCamera } from "../hooks/useCamera.js";
import { renderSweaterPng } from "../utils/image.js";
import { downloadBlob } from "../utils/download.js";

export default function TryOn() {
  const sweaterRef = useRef(null);
  const fileRef = useRef(null);
  const cam = useCamera();
  const [shot, setShot] = useState(null);
  const live = cam.status === "live";

  const snap = () => { const url = cam.snap(); if (url) setShot(url); };

  const pick = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setShot(reader.result);
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const save = async (face) =>
    downloadBlob(face ? "sweater-with-me.png" : "sweater.png", await renderSweaterPng(sweaterRef.current, face));

  return (
    <div>
      <div className="tryon">
        <div className="face">
          {live ? <video ref={cam.videoRef} playsInline muted autoPlay />
            : shot ? <img src={shot} alt="Your photo above the sweater" />
            : <span className="hand">your face<br />here</span>}
        </div>
        <Sweater ref={sweaterRef} />
      </div>
      <div className="cam">
        {live
          ? <button onClick={snap}>Snap</button>
          : <button onClick={cam.start}>{shot ? "Retake" : "Try it on"}</button>}
        {!live && <button onClick={() => fileRef.current?.click()}>Upload a selfie</button>}
        {!live && <button onClick={() => save(null)}>Save sweater</button>}
        {!live && shot && <button onClick={() => save(shot)}>Save with my photo</button>}
        <input ref={fileRef} type="file" accept="image/*" capture="user" hidden onChange={pick} />
        {cam.error && <p role="alert">{cam.error}</p>}
      </div>
    </div>
  );
}
