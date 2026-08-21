const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navBar = document.querySelector(".navbar");
const pageSections = document.querySelectorAll("main section[id], header[id]");
const pageNavLinks = document.querySelectorAll(".nav-link");
const yearEl = document.querySelector("#year");
const revealElements = document.querySelectorAll(".reveal");
const zomatoButtons = document.querySelectorAll(".zomato-trigger");
const contactForm = document.querySelector(".contact-form");
const adminMenuHeading = document.querySelector("#admin-menu-heading");
const adminMenuDescription = document.querySelector("#admin-menu-description");
const adminAboutImage = document.querySelector("#admin-about-image");
const adminInstagramLink = document.querySelector("#admin-instagram-link");
const biscoffImgDisplay = document.querySelector("#biscoff-img-display");
const chocoImgDisplay = document.querySelector("#choco-img-display");
const strawberryImgDisplay = document.querySelector("#strawberry-img-display");
const comboImgDisplay = document.querySelector("#combo-img-display");
const comboTitleDisplay = document.querySelector("#combo-title-display");
const comboDescDisplay = document.querySelector("#combo-desc-display");
const starButtons = document.querySelectorAll(".star-btn");
const feedbackReview = document.querySelector("#feedback-review");
const feedbackSubmit = document.querySelector("#feedback-submit");
const feedbackMessage = document.querySelector("#feedback-message");
const lastFeedbackRating = document.querySelector("#last-feedback-rating");
const lastFeedbackReview = document.querySelector("#last-feedback-review");
const adminDefaults = {
  heading: "Premium Selection, Crafted with Dil",
  description:
    "Explore our signature treats and savory bites, curated for rich flavor, elegant presentation, and everyday indulgence.",
  imageUrl: "images/cake.jpeg",
  instagramUrl: "https://www.instagram.com/dil__se__dessert?utm_source=qr&igsh=YThmZjFsd29rZmcy",
};
const dessertImageDefaults = {
  biscoffImg: "images/lotus_biscoff.jpeg",
  chocoImg: "images/tripple_choco.jpeg",
  strawberryImg: "images/strawberry_SPL.jpeg",
  comboImg: "images/combo_offerphoto.jpeg",
};
const adminStorageKey = "siteData";
const dessertImagesStorageKey = "dessertImages";
const feedbackStorageKey = "feedbackData";
let selectedRating = 0;

const normalizeImagePath = (value, fallback = "") => {
  const trimmedValue = (value || "").trim();
  if (!trimmedValue) return fallback;

  const lowerValue = trimmedValue.toLowerCase();
  if (
    lowerValue.startsWith("http://") ||
    lowerValue.startsWith("https://") ||
    lowerValue.startsWith("data:") ||
    lowerValue.startsWith("blob:") ||
    trimmedValue.startsWith("images/") ||
    trimmedValue.startsWith("./") ||
    trimmedValue.startsWith("../") ||
    trimmedValue.startsWith("/")
  ) {
    return trimmedValue;
  }

  return `images/${trimmedValue}`;
};

const applyAdminContent = () => {
  let adminContent = adminDefaults;

  try {
    const storedContent = localStorage.getItem(adminStorageKey);
    if (storedContent) {
      const parsedContent = JSON.parse(storedContent);
      adminContent = {
        heading: parsedContent.heading || adminDefaults.heading,
        description: parsedContent.description || adminDefaults.description,
        imageUrl: normalizeImagePath(parsedContent.imageUrl, adminDefaults.imageUrl),
        instagramUrl: parsedContent.instagramUrl || adminDefaults.instagramUrl,
      };
    }
  } catch (error) {
    adminContent = adminDefaults;
  }

  if (adminMenuHeading) adminMenuHeading.textContent = adminContent.heading;
  if (adminMenuDescription) adminMenuDescription.textContent = adminContent.description;
  if (adminAboutImage) adminAboutImage.src = adminContent.imageUrl;
  if (adminInstagramLink) adminInstagramLink.href = adminContent.instagramUrl;
};

const loadDessertImages = () => {
  const defaultText = "Special Combo Offer";
  let dessertImages = {};

  try {
    const storedDessertImages = localStorage.getItem(dessertImagesStorageKey);
    dessertImages = storedDessertImages ? JSON.parse(storedDessertImages) || {} : {};
  } catch (error) {
    dessertImages = {};
  }

  if (biscoffImgDisplay) {
    biscoffImgDisplay.src = normalizeImagePath(dessertImages.biscoffImg, dessertImageDefaults.biscoffImg);
  }

  if (chocoImgDisplay) {
    chocoImgDisplay.src = normalizeImagePath(dessertImages.chocoImg, dessertImageDefaults.chocoImg);
  }

  if (strawberryImgDisplay) {
    strawberryImgDisplay.src = normalizeImagePath(dessertImages.strawberryImg, dessertImageDefaults.strawberryImg);
  }

  if (comboImgDisplay) {
    comboImgDisplay.src = normalizeImagePath(dessertImages.comboImg, dessertImageDefaults.comboImg);
  }

  if (comboTitleDisplay) {
    comboTitleDisplay.textContent = dessertImages.comboTitle || defaultText;
  }

  if (comboDescDisplay) {
    comboDescDisplay.textContent = dessertImages.comboDesc || defaultText;
  }
};

const updateStarUI = (rating) => {
  if (!starButtons.length) return;

  starButtons.forEach((button) => {
    const buttonRating = Number(button.dataset.rating || "0");
    button.classList.toggle("active", buttonRating <= rating);
  });
};

const showLastFeedback = (feedbackData) => {
  if (lastFeedbackRating) {
    lastFeedbackRating.textContent = feedbackData.rating
      ? `Rating: ${feedbackData.rating}/5`
      : "Rating: Not submitted yet";
  }

  if (lastFeedbackReview) {
    lastFeedbackReview.textContent = feedbackData.review
      ? `Review: ${feedbackData.review}`
      : "Review: Not submitted yet";
  }
};

const loadFeedback = () => {
  let feedbackData = { rating: 0, review: "" };

  try {
    const rawFeedback = localStorage.getItem(feedbackStorageKey);
    if (rawFeedback) {
      const parsedFeedback = JSON.parse(rawFeedback);
      feedbackData = {
        rating: Number(parsedFeedback.rating) || 0,
        review: (parsedFeedback.review || "").trim(),
      };
    }
  } catch (error) {
    feedbackData = { rating: 0, review: "" };
  }

  selectedRating = feedbackData.rating;
  updateStarUI(selectedRating);
  showLastFeedback(feedbackData);

  if (feedbackReview) {
    feedbackReview.value = feedbackData.review;
  }
};

const saveFeedback = () => {
  if (!feedbackReview || !feedbackMessage) return;

  const reviewText = feedbackReview.value.trim();

  if (!selectedRating || !reviewText) {
    feedbackMessage.textContent = "Please select a rating and write a review.";
    feedbackMessage.classList.add("error");
    return;
  }

  const feedbackData = {
    rating: selectedRating,
    review: reviewText,
  };

  localStorage.setItem(feedbackStorageKey, JSON.stringify(feedbackData));
  feedbackMessage.classList.remove("error");
  feedbackMessage.textContent = "Thank you for feedback!";
  showLastFeedback(feedbackData);
};

const bindFeedbackEvents = () => {
  if (starButtons.length) {
    starButtons.forEach((button) => {
      button.addEventListener("click", () => {
        selectedRating = Number(button.dataset.rating || "0");
        updateStarUI(selectedRating);
      });
    });
  }

  if (feedbackSubmit) {
    feedbackSubmit.addEventListener("click", saveFeedback);
  }
};

const bindSmoothAnchorScroll = () => {
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  if (!anchorLinks.length) return;

  anchorLinks.forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const targetSelector = anchor.getAttribute("href");
      if (!targetSelector || targetSelector === "#") return;

      const target = document.querySelector(targetSelector);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
};

document.body.classList.add("nav-ready");
applyAdminContent();

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

if (navBar) {
  const updateNavbarState = () => {
    navBar.classList.toggle("scrolled", window.scrollY > 50);
  };

  updateNavbarState();
  window.addEventListener("scroll", updateNavbarState, { passive: true });
}

if (pageSections.length && pageNavLinks.length) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const targetId = entry.target.getAttribute("id");
        if (!targetId) return;

        pageNavLinks.forEach((link) => {
          const isActive = link.getAttribute("href") === `#${targetId}`;
          link.classList.toggle("active", isActive);
        });
      });
    },
    { threshold: 0.55 }
  );

  pageSections.forEach((section) => sectionObserver.observe(section));
}

if (revealElements.length) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  revealElements.forEach((element) => revealObserver.observe(element));
}

if (zomatoButtons.length) {
  zomatoButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      alert("Zomato link coming soon!");
    });
  });
}

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    alert("Thanks! Your message has been received.");
    contactForm.reset();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  loadDessertImages();
  loadFeedback();
  bindFeedbackEvents();
  bindSmoothAnchorScroll();
});
