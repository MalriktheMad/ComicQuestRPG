const galleryName = document.getElementById("gallery-name");
const galleryCredit = document.getElementById("gallery-credit");
const toolbar = document.getElementById("gallery-toolbar");
const filters = document.getElementById("filters");
const workGrid = document.getElementById("work-grid");
const workCount = document.getElementById("work-count");
const emptyState = document.getElementById("empty-state");
const viewer = document.getElementById("viewer");
const viewerImage = document.getElementById("viewer-image");
const viewerTitle = document.getElementById("viewer-title");
const viewerCategory = document.getElementById("viewer-category");
const viewerDescription = document.getElementById("viewer-description");
const viewerLink = document.getElementById("viewer-link");
const viewerControls = document.getElementById("viewer-controls");
const viewerPosition = document.getElementById("viewer-position");

let openWork;
let imageIndex = 0;

document.title = gallery.name;
galleryName.textContent = gallery.name;
galleryCredit.textContent = gallery.credit;
galleryCredit.hidden = !gallery.credit;
toolbar.hidden = gallery.works.length === 0;

const categories = [...new Set(gallery.works.map((work) => work.category))];

for (const [label, category] of [["All work", null], ...categories.map((category) => [category, category])]) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.setAttribute("aria-pressed", String(category === null));
  button.addEventListener("click", () => {
    filters.querySelector('[aria-pressed="true"]').setAttribute("aria-pressed", "false");
    button.setAttribute("aria-pressed", "true");
    renderWorks(category);
  });
  filters.append(button);
}

function renderWorks(category) {
  const works = category ? gallery.works.filter((work) => work.category === category) : gallery.works;
  emptyState.hidden = works.length > 0;
  workGrid.hidden = works.length === 0;
  workCount.textContent = `${works.length} ${works.length === 1 ? "work" : "works"}`;
  workGrid.replaceChildren(...works.map(createWork));
}

function createWork(work, index) {
  const item = document.createElement("li");
  const button = document.createElement("button");
  button.type = "button";
  button.className = "work";
  button.addEventListener("click", () => openViewer(work));

  const artwork = document.createElement("span");
  artwork.className = "work-art";
  const image = document.createElement("img");
  image.src = work.images[0].src;
  image.alt = "";
  image.loading = index < 2 ? "eager" : "lazy";
  image.decoding = "async";
  const icon = document.createElement("span");
  icon.className = "work-icon";
  icon.setAttribute("aria-hidden", "true");
  artwork.append(image, icon);

  const details = document.createElement("span");
  details.className = "work-details";
  const title = document.createElement("span");
  title.className = "work-title";
  title.textContent = work.title;
  const medium = document.createElement("span");
  medium.className = "work-medium";
  medium.textContent = work.medium || work.category;
  details.append(title, medium);
  button.append(artwork, details);
  item.append(button);
  return item;
}

function openViewer(work) {
  openWork = work;
  imageIndex = 0;
  viewerTitle.textContent = work.title;
  viewerCategory.textContent = work.category;
  viewerDescription.textContent = work.description || "";
  viewerDescription.hidden = !work.description;
  viewerLink.hidden = !work.link;
  if (work.link) {
    viewerLink.href = work.link.href;
    viewerLink.textContent = work.link.label;
  }
  viewerControls.hidden = work.images.length < 2;
  showImage();
  viewer.showModal();
  viewer.scrollTop = 0;
}

function showImage() {
  const image = openWork.images[imageIndex];
  viewerImage.src = image.src;
  viewerImage.alt = image.alt;
  viewerPosition.textContent = `${imageIndex + 1} / ${openWork.images.length}`;
}

function stepImage(offset) {
  const count = openWork.images.length;
  if (count < 2) return;
  imageIndex = (imageIndex + offset + count) % count;
  showImage();
}

document.getElementById("viewer-close").addEventListener("click", () => viewer.close());
document.getElementById("viewer-prev").addEventListener("click", () => stepImage(-1));
document.getElementById("viewer-next").addEventListener("click", () => stepImage(1));
viewer.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    stepImage(event.key === "ArrowLeft" ? -1 : 1);
  }
});

renderWorks(null);
