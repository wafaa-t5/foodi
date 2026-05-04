'use strict';

// الهيدر يبقى ثابت بلون نبيتي لما تعملي سكرول
const header = document.querySelector("[data-header]");

window.addEventListener("scroll", function () {
  if (window.scrollY > 100) {
    header.classList.add("active");
  } else {
    header.classList.remove("active");
  }
});

// المنيو في الموبايل
const navToggleBtn = document.querySelector("[data-nav-toggle-btn]");
const navbar = document.querySelector("[data-navbar]");
const navbarLinks = document.querySelectorAll("[data-nav-link]");

navToggleBtn.addEventListener("click", function () {
  navbar.classList.toggle("active");
  this.classList.toggle("active");
  document.body.classList.toggle("active");
});

// اقفل المنيو لما ادوس على لينك
for (let i = 0; i < navbarLinks.length; i++) {
  navbarLinks[i].addEventListener("click", function () {
    navbar.classList.remove("active");
    navToggleBtn.classList.remove("active");
    document.body.classList.remove("active");
  });
}

// البحث - زي ما هو شغال عندك
const searchBtn = document.querySelector("[data-search-btn]");
const searchContainer = document.querySelector("[data-search-container]");
const searchCloseBtn = document.querySelector("[data-search-close]");

searchBtn.addEventListener("click", function () {
  searchContainer.classList.add("active");
  document.body.classList.add("active");
});

searchCloseBtn.addEventListener("click", function () {
  searchContainer.classList.remove("active");
  document.body.classList.remove("active");
});
// ======= فلتر المنيو =======
const filterBtns = document.querySelectorAll("[data-filter-btn]");
const foodMenuItems = document.querySelectorAll("[data-category]");

filterBtns.forEach(btn => {
  btn.addEventListener("click", function() {
    // شيل active من كل الزراير
    filterBtns.forEach(el => el.classList.remove("active"));
    this.classList.add("active");
    
    const filterValue = this.dataset.filterBtn;
    
    foodMenuItems.forEach(item => {
      if (filterValue === "all" || item.dataset.category === filterValue) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });
  });
});
// ======= زرار الرجوع لفوق =======
const backTopBtn = document.querySelector("[data-back-top-btn]");

window.addEventListener("scroll", function() {
  if (window.scrollY >= 100) {
    backTopBtn.classList.add("active");
  } else {
    backTopBtn.classList.remove("active");
  }
});