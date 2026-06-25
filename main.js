/*~~~~~~~~~~~~~~~ TOGGLE BUTTON ~~~~~~~~~~~~~~~*/
const navMenu = document.getElementById("nav-menu");
const navLink = document.querySelectorAll(".nav-link");
const hamburger = document.getElementById("hamburger");

/*~~~~~~~~~~~~~~~ SHOW MENU ~~~~~~~~~~~~~~~*/

hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("left-0");

  hamburger.classList.toggle("ri-menu-3-line");
  hamburger.classList.toggle("ri-close-large-line");
});

/*~~~~~~~~~~~~~~~ HIDE MENU WHEN LINK CLICKED ~~~~~~~~~~~~~~~*/
navLink.forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("left-0");

    hamburger.classList.add("ri-menu-3-line");
    hamburger.classList.remove("ri-close-large-line");
  });
});

/*~~~~~~~~~~~~~~~ SHOW SCROLL UP ~~~~~~~~~~~~~~~*/
const scrollUp = () => {
  const scrollUpBtn = document.getElementById("scroll-up");

  if (window.scrollY >= 250) {
    scrollUpBtn.classList.remove("-bottom-1/2");
    scrollUpBtn.classList.add("bottom-4");
  } else {
    scrollUpBtn.classList.add("-bottom-1/2");
    scrollUpBtn.classList.remove("bottom-4");
  }
};

window.addEventListener("scroll", scrollUp);
/*~~~~~~~~~~~~~~~ CHANGE BACKGROUND HEADER ~~~~~~~~~~~~~~~*/
const scrollHeader = () => {
  const header = document.getElementById("navbar");

  if (!header) return;

  if (window.scrollY >= 50) {
    header.classList.add(
      "border-b",
      "border-yellow-500",
      "bg-green-950",
      "shadow-md"
    );
  } else {
    header.classList.remove(
      "border-b",
      "border-yellow-500",
      "bg-green-950",
      "shadow-md"
    );
  }
};

window.addEventListener("scroll", scrollHeader);

// Page refresh ke samay bhi function run hoga
scrollHeader();

/*~~~~~~~~~~~~~~~ SWIPER ~~~~~~~~~~~~~~~*/
const swiper = new Swiper('.swiper', {
  // Optional parameters
 speed: 400,
 spaceBetween:30,
 autoplay:{
  delay:3000,
  disableOnInteraction : false
 },

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    clickable:true,
  },
   grabCursor: true,
   breakpoints : {
    640:{
      slidesPerView:1
    },
    768:{
      slidesPerView:2
    },
    1024:{
      slidesPerView:3
    },
   }
});


/*~~~~~~~~~~~~~~~ SCROLL SECTIONS ACTIVE LINK ~~~~~~~~~~~~~~~*/

/*~~~~~~~~~~~~~~~ SCROLL SECTIONS ACTIVE LINK ~~~~~~~~~~~~~~~*/

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

const activeLink = () => {
  let current = "home";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;

    if (
      window.scrollY >= sectionTop - 100 &&
      window.scrollY < sectionTop + sectionHeight - 100
    ) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");

    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
};

window.addEventListener("scroll", activeLink);

// Page load hote hi Home link active rahega
activeLink();
/*~~~~~~~~~~~~~~~ SCROLL REVEAL ANIMATION ~~~~~~~~~~~~~~~*/
const sr = ScrollReveal({
  origin: "top",
  distance: "60px",
  duration: 1500,
  delay: 300,
  reset: true
});

/* Home */
sr.reveal(".home__data", {
  origin: "left"
});

sr.reveal(".home__image", {
  origin: "right",
  delay: 500,
  scale: 0.5
});

/* Services */
sr.reveal(".service__card", {
  origin: "top",
  interval: 150
});

/* About heading */
sr.reveal(".about__top", {
  origin: "top"
});

/* About leaf */
sr.reveal(".about__leaf", {
  origin: "right",
  delay: 1000
});

/* About right-side elements */
sr.reveal(".about__item__1-content, .about__item__2-img", {
  origin: "right"
});

/* About left-side elements */
sr.reveal(".about__item__2-content, .about__item__1-img", {
  origin: "left"
});

sr.reveal(".popular__top", {
  origin: "top",
  delay:"1000",
});

sr.reveal(".popular__card", {
  origin: "top",
  interval: 150
});

sr.reveal(".review__top", {
  origin: "top",
  delay:"1000",
});

sr.reveal(".review__leaf", {
  origin: "left",
  delay: 1000
});

sr.reveal(".review__swiper", {
  origin: "top"
});

sr.reveal(".review__leaf",{delay:1000,origin:"leaf"})
sr.reveal(".footer__floral",{delay:1000,origin:"leaf"})

sr.reveal(".footer__icon", {
  origin: "top"
});
sr.reveal(".footer__content", {
  origin: "top"
});
sr.reveal(".copy__right", {
  origin: "top"
});