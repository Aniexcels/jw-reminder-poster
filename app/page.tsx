
"use client";

import { useRef, useState } from "react";

export default function Home() {
  const [photo, setPhoto] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [position, setPosition] = useState(50);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  function upload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) return;
    setPhoto(URL.createObjectURL(file));
  }

  function download() {
    if (!photo || !canvasRef.current) return;

    const img = new Image();
    img.onload = () => {
      const canvas = canvasRef.current!;
      canvas.width = 1200;
      canvas.height = 1500;
      const ctx = canvas.getContext("2d")!;

      const scale = Math.max(1200 / img.width, 1500 / img.height) * zoom;
      const w = img.width * scale;
      const h = img.height * scale;

      ctx.drawImage(img, (1200 - w) * position / 100, (1500 - h) / 2, w, h);

      ctx.fillStyle = "rgba(0,0,0,0.48)";
      ctx.fillRect(0, 0, 1200, 1500);

      ctx.fillStyle = "#fff5e9";
      ctx.fillRect(65, 790, 1070, 650);

      ctx.strokeStyle = "#620052";
      ctx.lineWidth = 12;
      ctx.strokeRect(80, 805, 1040, 620);

      ctx.textAlign = "center";
      ctx.fillStyle = "#65005b";
      ctx.font = "bold 48px Georgia";
      ctx.fillText("A gentle reminder...", 600, 885);

      ctx.fillStyle = "#171117";
      ctx.font = "bold 65px Georgia";
      ctx.fillText("I do not celebrate", 600, 990);

      ctx.fillStyle = "#8b0753";
      ctx.font = "bold 100px Georgia";
      ctx.fillText("Christmas.", 600, 1090);

      ctx.fillStyle = "#171117";
      ctx.font = "bold 35px Georgia";
      ctx.fillText("I respect your choice to celebrate,", 600, 1180);
      ctx.fillText("and I sincerely ask that you respect", 600, 1230);
      ctx.fillText("my decision not to.", 600, 1280);

      ctx.font = "bold 34px Georgia";
      ctx.fillText("With Christian love, JW.", 600, 1375);

      const link = document.createElement("a");
      link.download = "JW-Gentle-Reminder.png";
      link.href = canvas.toDataURL("image/png");
      link.click();
    };
    img.src = photo;
  }

  return (
    <main style={{
      maxWidth: 520, margin: "auto", padding: 20,
      fontFamily: "Arial, sans-serif", color: "#222"
    }}>
      <h1>JW Gentle Reminder</h1>
      <p>Create your personal Christmas reminder poster.</p>

      <label style={{
        display: "block", padding: 16, background: "#65005b",
        color: "white", textAlign: "center", borderRadius: 10,
        cursor: "pointer"
      }}>
        Upload your photograph
        <input type="file" accept="image/*"
          onChange={upload} hidden />
      </label>

      {photo && (
        <>
          <div style={{
            marginTop: 20, aspectRatio: "4/5",
            overflow: "hidden", position: "relative",
            background: "#eee"
          }}>
            <img src={photo} alt="Your photo"
              style={{
                width: "100%", height: "100%",
                objectFit: "cover",
                objectPosition: `${position}% center`,
                transform: `scale(${zoom})`
              }} />
          </div>

          <p>Zoom</p>
          <input type="range" min="1" max="2"
            step="0.05" value={zoom}
            onChange={e => setZoom(Number(e.target.value))}
            style={{ width: "100%" }} />

          <p>Horizontal positioning</p>
          <input type="range" min="0" max="100"
            value={position}
            onChange={e => setPosition(Number(e.target.value))}
            style={{ width: "100%" }} />

          <button onClick={download} style={{
            width: "100%", padding: 16, marginTop: 20,
            background: "#65005b", color: "white",
            border: 0, borderRadius: 10,
            fontSize: 17, fontWeight: "bold"
          }}>
            Download Poster PNG
          </button>
        </>
      )}

      {!photo && <p>Your poster preview will appear here after uploading.</p>}

      <canvas ref={canvasRef} style={{ display: "none" }} />
    </main>
  );
}
