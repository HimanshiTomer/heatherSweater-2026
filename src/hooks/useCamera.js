import { useCallback, useEffect, useRef, useState } from "react";

export function useCamera() {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | live
  const [error, setError] = useState("");

  const release = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
  };
  const stop = useCallback(() => { release(); setStatus("idle"); }, []);
  useEffect(() => release, []);

  const start = async () => {
    setError("");
    try {
      streamRef.current = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false });
      setStatus("live");
    } catch {
      setError("The camera isn’t available. You can upload a selfie instead.");
    }
  };

  useEffect(() => {
    const v = videoRef.current;
    if (status === "live" && v) { v.srcObject = streamRef.current; v.play().catch(() => {}); }
  }, [status]);

  const snap = () => {
    const v = videoRef.current;
    if (!v || !v.videoWidth) return null;
    const m = Math.min(v.videoWidth, v.videoHeight);
    const c = document.createElement("canvas");
    c.width = c.height = 480;
    const ctx = c.getContext("2d");
    ctx.translate(480, 0);
    ctx.scale(-1, 1); // mirror, like the preview
    ctx.drawImage(v, (v.videoWidth - m) / 2, (v.videoHeight - m) / 2, m, m, 0, 0, 480, 480);
    stop();
    return c.toDataURL("image/jpeg", 0.85);
  };

  return { videoRef, status, error, start, snap };
}
