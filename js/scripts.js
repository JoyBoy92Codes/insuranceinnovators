/*!
 * Start Bootstrap - Modern Business v5.0.5 (https://startbootstrap.com/template-overviews/modern-business)
 * Copyright 2013-2021 Start Bootstrap
 * Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-modern-business/blob/master/LICENSE)
 */
// This file is intentionally blank
// Use this file to add JavaScript to your project

window.addEventListener("scroll", () => {
  if (window.scrollY > 80) {
    document.querySelector(".navbar").classList.add("navbar-height-shrink");
  } else if (window.scrollY <= 80) {
    document.querySelector(".navbar").classList.remove("navbar-height-shrink");
  }
});

document.addEventListener("DOMContentLoaded", () => {
  console.log("working");
  setTimeout(() => {
    document.querySelector(".screen-container").classList.add("hide-loader");
  }, 2000);
});
