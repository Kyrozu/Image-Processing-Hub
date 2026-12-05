//fetch sidebar
fetch("views/sidebar.html")
  .then(function (response) {
    if (!response.ok) throw new Error("Status: " + response.status);
    return response.text();
  })
  .then(function (response_text) {
    document.getElementById("sidebar").innerHTML = response_text;

    document.querySelectorAll("[data-page]").forEach((button) => {
      button.addEventListener("click", () => {
        loadPage(button.dataset.page);
      });
    });
  })
  .catch(function (error) {
    document.getElementById("sidebar").textContent =
      "Could not load the page. Check your connection and reload.";
  });

function loadPage(page) {
  fetch(page)
    .then(function (response) {
      if (!response.ok) throw new Error("Status: " + response.status);
      return response.text();
    })
    .then(function (response_text) {
      document.getElementById("content").innerHTML = response_text;

      // jalankan script khusus halaman setelah HTML-nya masuk
      if (page.includes("gallery") && typeof loadGallery === "function") {
        loadGallery();
      }
    })
    .catch(function (error) {
      console.error(error);
      document.getElementById("content").innerHTML = "<p>Page not found.</p>";
    });
}

loadPage("views/contents/gallery.html");
