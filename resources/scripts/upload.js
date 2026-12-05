const MAX_SIZE = 20 * 1024 * 1024;
const MAX_FILES = 100;
const ALLOWED = ["image/jpeg", "image/png", "image/webp"];

function setStatus(msg, append = false) {
  const el = document.getElementById("uploadStatus");
  if (!el) return;
  el.textContent = append ? el.textContent + msg + "\n" : msg + "\n";
}

async function uploadOne(file) {
  const type = file.type || "image/jpeg";
  const r = await fetch(
    `${API}?action=upload-url&filename=${encodeURIComponent(file.name)}` +
      `&type=${encodeURIComponent(type)}&watermark=0`
  );
  const text = await r.text();
  if (!r.ok) throw new Error("API " + r.status + ": " + text.slice(0, 150));
  const { url } = JSON.parse(text);

  const p = await fetch(url, {
    method: "PUT",
    headers: { "Content-Type": type },
    body: file,
  });
  if (!p.ok) throw new Error("S3 upload failed " + p.status);
}

async function uploadFiles(files) {
  if (!files.length) return;
  if (files.length > MAX_FILES) {
    setStatus(`Max ${MAX_FILES} files per batch. You selected ${files.length}.`);
    return;
  }

  setStatus("");
  const valid = [];
  files.forEach((f) => {
    if (!ALLOWED.includes(f.type)) setStatus(`✗ ${f.name}: only JPG, PNG, WEBP`, true);
    else if (f.size > MAX_SIZE) setStatus(`✗ ${f.name}: larger than 20 MB`, true);
    else valid.push(f);
  });
  if (!valid.length) return;

  setStatus(`Uploading ${valid.length} file(s)...`, true);
  let next = 0, done = 0, failed = 0;

  const worker = async () => {
    while (next < valid.length) {
      const f = valid[next++];
      try {
        await uploadOne(f);
        done++;
      } catch (e) {
        failed++;
        console.error(f.name, e);
        setStatus(`✗ ${f.name}: ${e.message}`, true);
      }
    }
  };
  await Promise.all([worker(), worker(), worker(), worker()]);

  setStatus(`Done: ${done} uploaded, ${failed} failed. Processing in the background...`, true);

  if (typeof loadGallery === "function") {
    let n = 0;
    const t = setInterval(() => {
      loadGallery();
      if (++n >= 6) clearInterval(t);
    }, 5000);
  }
}

// Event delegation: works even though the HTML is injected later
document.addEventListener("click", (e) => {
  if (e.target.closest("#chooseImagesBtn")) {
    document.getElementById("fileInput").click();
  }
});

document.addEventListener("change", (e) => {
  if (e.target.id === "fileInput") {
    uploadFiles([...e.target.files]);
    e.target.value = "";
  }
});

document.addEventListener("dragover", (e) => {
  if (e.target.closest("#dropzone")) e.preventDefault();
});

document.addEventListener("drop", (e) => {
  if (!e.target.closest("#dropzone")) return;
  e.preventDefault();
  uploadFiles([...e.dataTransfer.files]);
});