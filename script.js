// 1. Live Seoul Time Pill
const clockEl = document.getElementById("liveClock");

function updateSeoulClock() {
  const seoulTime = new Date().toLocaleTimeString("en-US", {
    timeZone: "Asia/Seoul",
    hour: "2-digit",
    minute: "2-digit",
  });
  clockEl.textContent = `Seoul • ${seoulTime} KST`;
}

updateSeoulClock();
setInterval(updateSeoulClock, 30000);

// 2. Portrait Switcher (Campus vs. Heritage)
const chipButtons = document.querySelectorAll(".chip-btn");
const featurePortrait = document.getElementById("featurePortrait");
const portraitCaption = document.getElementById("portraitCaption");

chipButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    chipButtons.forEach((item) => item.classList.remove("active"));
    btn.classList.add("active");
    featurePortrait.src = btn.dataset.img;
    portraitCaption.textContent = btn.dataset.caption;
  });
});

// 3. Skills Tab Switcher
const skillTabs = document.querySelectorAll(".skill-tab");
const skillRole = document.getElementById("skillRole");
const skillSummary = document.getElementById("skillSummary");

skillTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    skillTabs.forEach((item) => item.classList.remove("active"));
    tab.classList.add("active");
    skillRole.textContent = tab.dataset.role;
    skillSummary.textContent = tab.dataset.summary;
  });
});

// 4. Lightbox Viewer for Grades 11-12 Works & Hobbies
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxMeta = document.getElementById("lightboxMeta");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxDesc = document.getElementById("lightboxDesc");
const closeLightbox = document.getElementById("closeLightbox");

const galleryTriggers = document.querySelectorAll(".media-card");

galleryTriggers.forEach((card) => {
  card.addEventListener("click", () => {
    lightboxImg.src = card.dataset.src;
    lightboxImg.alt = card.dataset.title;
    lightboxMeta.textContent = card.dataset.meta;
    lightboxTitle.textContent = card.dataset.title;
    lightboxDesc.textContent = card.dataset.desc;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  });
});

function hideLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}

closeLightbox.addEventListener("click", hideLightbox);

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    hideLightbox();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && lightbox.classList.contains("open")) {
    hideLightbox();
  }
});