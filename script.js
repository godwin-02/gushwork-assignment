/* ========================= */
/* script.js */
/* ========================= */

// =========================
// LOADER
// =========================

window.addEventListener("load",()=>{

  const loader =
  document.getElementById("loader");

  setTimeout(()=>{

    loader.classList.add("hide");

  },1500);

});

// =========================
// HEADER SCROLL EFFECT
// =========================

const header =
document.getElementById("header");

window.addEventListener("scroll",()=>{

  if(window.scrollY > 100){

    header.classList.add("scrolled");

  }else{

    header.classList.remove("scrolled");

  }

});

// =========================
// CUSTOM CURSOR
// =========================

const cursor =
document.querySelector(".cursor");

document.addEventListener("mousemove",(e)=>{

  cursor.style.left =
  e.clientX + "px";

  cursor.style.top =
  e.clientY + "px";

});

// =========================
// MOBILE MENU
// =========================

const menuBtn =
document.getElementById("menuBtn");

const mobileMenu =
document.getElementById("mobileMenu");

menuBtn.addEventListener("click",()=>{

  mobileMenu.classList.toggle("active");

});

// CLOSE MENU AFTER CLICK

const mobileLinks =
document.querySelectorAll(".mobile-menu a");

mobileLinks.forEach((link)=>{

  link.addEventListener("click",()=>{

    mobileMenu.classList.remove("active");

  });

});

// =========================
// REVEAL ANIMATION
// =========================

const reveals =
document.querySelectorAll(".reveal");

function revealSections(){

  reveals.forEach((section)=>{

    const windowHeight =
    window.innerHeight;

    const revealTop =
    section.getBoundingClientRect().top;

    if(revealTop < windowHeight - 100){

      section.classList.add("active");

    }

  });

}

window.addEventListener(
  "scroll",
  revealSections
);

revealSections();

// =========================
// PROJECT SLIDER
// =========================

const sliderTrack =
document.getElementById("sliderTrack");

const nextBtn =
document.querySelector(".next");

const prevBtn =
document.querySelector(".prev");

let position = 0;

nextBtn.addEventListener("click",()=>{

  position -= 450;

  if(Math.abs(position)
  > sliderTrack.scrollWidth / 2){

    position = 0;

  }

  sliderTrack.style.transform =
  `translateX(${position}px)`;

});

prevBtn.addEventListener("click",()=>{

  position += 450;

  if(position > 0){

    position =
    -(sliderTrack.scrollWidth / 3);

  }

  sliderTrack.style.transform =
  `translateX(${position}px)`;

});

// =========================
// PREMIUM CONTACT ALERT
// =========================

const form =
document.querySelector(".contact-form");

form.addEventListener("submit",(e)=>{

  e.preventDefault();

  // CREATE ALERT

  const notification =
  document.createElement("div");

  notification.classList.add(
    "premium-alert"
  );

  notification.innerHTML = `

    <div class="alert-icon">

      <i class="ri-checkbox-circle-fill"></i>

    </div>

    <div class="alert-content">

      <h3>
        Message Sent Successfully
      </h3>

      <p>
        Thank you for contacting us.
        Our team will reach out to you soon.
      </p>

    </div>

  `;

  document.body.appendChild(
    notification
  );

  // SHOW ALERT

  setTimeout(()=>{

    notification.classList.add(
      "show"
    );

  },100);

  // REMOVE ALERT

  setTimeout(()=>{

    notification.classList.remove(
      "show"
    );

    setTimeout(()=>{

      notification.remove();

    },500);

  },4000);

  // RESET FORM

  form.reset();

});

// =========================
// ACTIVE NAV LINK
// =========================

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(".nav a");

window.addEventListener("scroll",()=>{

  let current = "";

  sections.forEach((section)=>{

    const sectionTop =
    section.offsetTop;

    if(pageYOffset >= sectionTop - 200){

      current =
      section.getAttribute("id");

    }

  });

  navLinks.forEach((link)=>{

    link.classList.remove("active");

    if(
      link.getAttribute("href")
      .includes(current)
    ){

      link.classList.add("active");

    }

  });

});

// =========================
// PARALLAX EFFECT
// =========================

window.addEventListener("scroll",()=>{

  const scrolled =
  window.pageYOffset;

  const heroContent =
  document.querySelector(
    ".hero-content"
  );

  heroContent.style.transform =
  `translateY(${scrolled * 0.2}px)`;

});

// =========================
// BUTTON RIPPLE EFFECT
// =========================

const buttons =
document.querySelectorAll(
  ".primary-btn,.secondary-btn,.contact-form button"
);

buttons.forEach((button)=>{

  button.addEventListener(
    "click",
    function(e){

      const circle =
      document.createElement("span");

      const diameter =
      Math.max(
        this.clientWidth,
        this.clientHeight
      );

      const radius =
      diameter / 2;

      circle.style.width =
      circle.style.height =
      `${diameter}px`;

      circle.style.left =
      `${e.clientX -
      this.offsetLeft -
      radius}px`;

      circle.style.top =
      `${e.clientY -
      this.offsetTop -
      radius}px`;

      circle.classList.add(
        "ripple"
      );

      const ripple =
      this.getElementsByClassName(
        "ripple"
      )[0];

      if(ripple){

        ripple.remove();

      }

      this.appendChild(circle);

    }

  );

});