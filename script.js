// script.js
document.addEventListener("DOMContentLoaded", () => {
  const newsItems = document.querySelectorAll(".news-item");

  newsItems.forEach(item => {
    item.addEventListener("click", () => {
      const detail = item.querySelector(".detail");
      if (detail.style.display === "block") {
        detail.style.display = "none";
      } else {
        detail.style.display = "block";
      }
    });
  });
});
