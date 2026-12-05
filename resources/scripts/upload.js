const API = "https://itzhaxgrtijwult3hce56ecqci0qkmqu.lambda-url.us-east-1.on.aws/";
let activeTag = "",
  allTags = {};
const $ = (id) => document.getElementById(id);
const log = (m) => ($("log").textContent += m + "\n");

async function uploadOne(file) {
  const type = file.type || "image/jpeg";
  const r = await fetch(`${API}?action=upload-url&filename=${encodeURIComponent(file.name)}&type=${encodeURIComponent(type)}&watermark=${$("wm").checked ? 1 : 0}`);
  const { url } = await r.json();
  const p = await fetch(url, { method: "PUT", headers: { "Content-Type": type }, body: file });
  if (!p.ok) throw new Error("S3 upload failed " + p.status);
  log("✓ uploaded " + file.name);
}

$("up").onclick = async () => {
  const list = [...$("files").files];
  if (!list.length) return alert("Choose images first");
  $("log").textContent = "";
  let i = 0;
  const worker = async () => {
    while (i < list.length) {
      const f = list[i++];
      try {
        await uploadOne(f);
      } catch (e) {
        log("✗ " + f.name + ": " + e.message);
      }
    }
  };
  await Promise.all([worker(), worker(), worker(), worker()]);
  log("Processing in the background... gallery refreshes automatically.");
  let n = 0;
  const t = setInterval(() => {
    load();
    if (++n >= 8) clearInterval(t);
  }, 5000);
};

async function load() {
  const params = new URLSearchParams({ action: "list" });
  if (activeTag) params.set("tag", activeTag);
  if ($("q").value) params.set("q", $("q").value);
  const data = await (await fetch(`${API}?${params}`)).json();
  if (!activeTag && !$("q").value) {
    allTags = {};
    data.items.forEach((i) => (i.tags || []).forEach((t) => (allTags[t.name] = (allTags[t.name] || 0) + 1)));
  }
  $("chips").innerHTML = "";
  Object.keys(allTags)
    .sort()
    .forEach((t) => {
      const c = document.createElement("span");
      c.className = "chip" + (t === activeTag ? " on" : "");
      c.textContent = `${t} (${allTags[t]})`;
      c.onclick = () => {
        activeTag = activeTag === t ? "" : t;
        load();
      };
      $("chips").appendChild(c);
    });
  $("grid").innerHTML =
    data.items
      .map(
        (i) => `
    <div class="item">
      <img loading="lazy" src="/processed/${i.imageId}/thumbnail.jpg"
           onclick="window.open('/processed/${i.imageId}/large.jpg')">
      <div><b>${i.name}</b><br>${(i.tags || [])
        .slice(0, 6)
        .map((t) => `<span class="tag">${t.name} ${Math.round(t.confidence)}%</span>`)
        .join("")}</div>
    </div>`,
      )
      .join("") || "<p>No images yet.</p>";
}
$("refresh").onclick = load;
$("q").oninput = () => {
  clearTimeout(window.__t);
  window.__t = setTimeout(load, 300);
};
load();
