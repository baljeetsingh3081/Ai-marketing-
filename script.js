const gal = [];
const hash = s => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0; return Math.abs(h); };
$("#gen").onclick = () => {
  const p = $("#prompt").value || "dream", r = $("#ratio").value.split(":"), w = 512, h = Math.round(w * r[1] / r[0]);
  const c = $("#cv"); c.width = w; c.height = h; const x = c.getContext("2d"), sd = hash(p);
  const pal = {Neon: ["#0ff", "#f0f", "#220044"], Sunset: ["#ff7a18", "#af002d", "#2b1055"], Ocean: ["#00c6ff", "#0072ff", "#001a33"]}[$("#style").value];
  const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, pal[2]); g.addColorStop(1, pal[1]); x.fillStyle = g; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 24; i++) { const k = sd * (i + 7); x.globalAlpha = .25 + (k % 50) / 100; x.fillStyle = pal[i % 2]; x.beginPath(); x.arc(k % w, Math.abs(k >> 3) % h, 20 + k % 60, 0, 7); x.fill(); }
  x.globalAlpha = 1; x.fillStyle = "#fff"; x.font = "16px sans-serif"; x.fillText(p.slice(0, 40), 12, h - 14);
  const u = c.toDataURL(); gal.unshift(u); $("#dl").href = u;
  $("#gallery").innerHTML = gal.map(s => `<img src="${s}">`).join("");
};
