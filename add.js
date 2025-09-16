const swiper = new Swiper(".mySwiper", {
  slidesPerView: "auto",
  spaceBetween: 16,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
});


const toggleBtn = document.getElementById("toggleBtn");
const toggleText = toggleBtn.querySelector("span");
const hiddenBtns = document.querySelector(".servis");

toggleBtn.addEventListener("click", () => {
  hiddenBtns.classList.toggle("show");
  toggleBtn.classList.toggle("rotated");

  toggleText.textContent = hiddenBtns.classList.contains("show")
    ? "Скрыть"
    : "Показать ещё";
});


