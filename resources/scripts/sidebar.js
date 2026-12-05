const activeClasses = ["bg-highlight", "text-icon"];

document.addEventListener("click", (event) => {
  const clickedItem = event.target.closest("#sidebar-list li");
  if (!clickedItem) return;

  document.querySelectorAll("#sidebar-list li").forEach((item) => item.classList.remove(...activeClasses));

  clickedItem.classList.add(...activeClasses);
});

