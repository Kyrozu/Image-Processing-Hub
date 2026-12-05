const API =
  "https://itzhaxgrtijwult3hce56ecqci0qkmqu.lambda-url.us-east-1.on.aws/";

async function loadGallery() {
  const grid = document.getElementById("imageGrid");
  const tpl = document.getElementById("cardTpl");
  if (!grid || !tpl) {
    console.warn("imageGrid / cardTpl belum ada di halaman");
    return;
  }

  const r = await fetch(`${API}?action=list`);
  const text = await r.text(); // baris ini yang hilang
  if (!r.ok) {
    console.error(text);
    return;
  }
  const data = JSON.parse(text);

  // pastikan grid masih ada (user mungkin pindah halaman saat fetch)
  const gridNow = document.getElementById("imageGrid");
  if (!gridNow) return;
  gridNow.innerHTML = "";

  if (!data.items.length) {
    gridNow.innerHTML = '<p class="col-span-5 text-center">No images yet.</p>';
    return;
  }

  data.items.forEach((item) => {
    const card = tpl.content.cloneNode(true);

    const img = card.querySelector(".card-img");
    img.src = item.urls.medium || item.urls.thumbnail;
    img.alt = item.name;
    img.addEventListener("click", () => window.open(item.urls.large));

    card.querySelector(".card-title").textContent = item.name;

    const tagBox = card.querySelector(".card-tags");
    (item.tags || []).slice(0, 4).forEach((t) => {
      const s = document.createElement("span");
      s.className = "bg-highlight text-dark-blue rounded-full px-2 py-0.5";
      s.textContent = `${t.name} ${Math.round(t.confidence)}%`;
      tagBox.appendChild(s);
    });

    gridNow.appendChild(card);
  });
}
