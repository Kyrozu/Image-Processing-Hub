// Toggle password visibility
const pw = document.getElementById("password");
const btn = document.getElementById("toggle");
btn.addEventListener("click", () => {
  const show = pw.type === "password";
  pw.type = show ? "text" : "password";
  btn.textContent = show ? "Hide" : "Show";
});

