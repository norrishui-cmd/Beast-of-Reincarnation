const filterButtons = document.querySelectorAll(".filter");
const guideItems = document.querySelectorAll(".guide-item");
const trackerChecks = document.querySelectorAll('.tracker-grid input[type="checkbox"]');

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.toggle("active", item === button));
    guideItems.forEach((item) => {
      const shouldShow = filter === "all" || item.dataset.category === filter;
      item.classList.toggle("is-hidden", !shouldShow);
    });
  });
});

trackerChecks.forEach((checkbox, index) => {
  const key = `beast-guide-check-${index}`;
  checkbox.checked = localStorage.getItem(key) === "true";
  checkbox.addEventListener("change", () => {
    localStorage.setItem(key, checkbox.checked);
  });
});
