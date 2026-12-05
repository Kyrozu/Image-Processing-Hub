// breadcrums
const breadcrumb = document.getElementById("breadcrumbs");

function createBreadcrumbs(name, url) {
  return ` / <a data-page="views/contents/${url}.html" class="cursor-pointer font-normal">${name}</a>`;
}

function getActiveSidebarItem() {
  return document.querySelector("#sidebar li.text-icon");
}

function updateBreadcrumbs() {
  let item = getActiveSidebarItem();
  const breadcrumb = document.getElementById("breadcrumbs");
  if (!breadcrumb || !item) return;

  const name = item.textContent.trim();
  const url = item.id;

  // TODO: masih suport 1 breadcrumb saja
  breadcrumb.innerHTML = createBreadcrumbs(name, url);
}

document.addEventListener("click", (event) => {
  const clickedItem = event.target.closest("#sidebar-list li");
  if (clickedItem) updateBreadcrumbs(clickedItem);
});

// first load. If the sidebar is loaded with fetch, call updateBreadcrumbs() after inserting it.
window.addEventListener("load", () => updateBreadcrumbs());
