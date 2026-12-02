import { places } from "../data/discover.mjs";

const visitMessageEl = document.querySelector("#visit-message");
const visitBanner = document.querySelector(".visitor-banner");
const closeBannerBtn = document.querySelector("#close-visit-banner");

const MS_PER_DAY = 1000 * 60 * 60 * 24;
const STORAGE_KEY = "caracasChamberLastVisit";
const now = Date.now();
const lastVisit = Number(localStorage.getItem(STORAGE_KEY));

if (visitMessageEl) {
  if (!lastVisit) {
    visitMessageEl.textContent = "Welcome! Let us know if you have any questions.";
  } else {
    const elapsedMs = now - lastVisit;
    if (elapsedMs < MS_PER_DAY) {
      visitMessageEl.textContent = "Back so soon! Awesome!";
    } else {
      const daysAgo = Math.floor(elapsedMs / MS_PER_DAY);
      const dayLabel = daysAgo === 1 ? "day" : "days";
      visitMessageEl.textContent = `You last visited ${daysAgo} ${dayLabel} ago.`;
    }
  }
}

localStorage.setItem(STORAGE_KEY, String(now));

if (closeBannerBtn && visitBanner) {
  closeBannerBtn.addEventListener("click", () => {
    visitBanner.hidden = true;
  });
}

const gridContainer = document.querySelector("#discover-grid");
const modal = document.querySelector("#discover-modal");
const closeModalBtn = document.querySelector("#close-discover-modal");
const modalTitle = document.querySelector("#discover-modal-title");
const modalAddress = document.querySelector("#discover-modal-address");
const modalDesc = document.querySelector("#discover-modal-desc");
const modalHours = document.querySelector("#discover-modal-hours");
const modalHighlight = document.querySelector("#discover-modal-highlight");

function openPlaceModal(place) {
  if (!modal) {
    return;
  }
  modalTitle.textContent = place.title;
  modalAddress.textContent = place.address;
  modalDesc.textContent = place.description;
  modalHours.textContent = place.hours;
  modalHighlight.textContent = place.highlight;
  modal.showModal();
}

if (gridContainer) {
  places.forEach((place, index) => {
    const card = document.createElement("article");
    card.className = `discover-card area-card-${index + 1}`;

    const heading = document.createElement("h2");
    heading.textContent = place.title;

    const figure = document.createElement("figure");
    const img = document.createElement("img");
    img.src = place.image;
    img.alt = place.alt;
    img.width = 300;
    img.height = 200;
    if (index > 0) {
      img.loading = "lazy";
    }
    figure.appendChild(img);

    const address = document.createElement("address");
    address.textContent = place.address;

    const description = document.createElement("p");
    description.textContent = place.description;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "learn-more-btn";
    button.textContent = "Learn More";
    button.addEventListener("click", () => openPlaceModal(place));

    card.append(heading, figure, address, description, button);
    gridContainer.appendChild(card);
  });
}

if (closeModalBtn && modal) {
  closeModalBtn.addEventListener("click", () => modal.close());
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      modal.close();
    }
  });
}