// Pop-up viewer for the gallery.
// It reads each painting's image, title, details and story straight from the page,
// so adding a painting only means adding a <figure> in index.html.

const viewer = document.querySelector(".viewer");
const viewerImage = viewer.querySelector(".viewer-image");
const viewerTitle = viewer.querySelector(".viewer-title");
const viewerDetails = viewer.querySelector(".viewer-details");
const viewerStory = viewer.querySelector(".viewer-story");

const paintings = [...document.querySelectorAll(".gallery .painting")].map((figure) => ({
  link: figure.querySelector("a"),
  src: figure.querySelector("a").getAttribute("href"),
  title: figure.querySelector("h3").textContent.trim(),
  details: figure.querySelector(".painting-details")?.textContent.trim() || "",
  story: figure.querySelector(".painting-story")?.textContent.trim() || "",
}));

let current = 0;

function show(index) {
  current = (index + paintings.length) % paintings.length;
  const p = paintings[current];
  viewerImage.src = p.src;
  viewerImage.alt = p.title;
  viewerTitle.textContent = p.title;
  viewerDetails.textContent = p.details;
  viewerStory.textContent = p.story;
}

function open(index) {
  show(index);
  if (!viewer.open) viewer.showModal();
}

// Clicking a painting in the grid opens it in the viewer.
paintings.forEach((p, i) => {
  p.link.addEventListener("click", (event) => {
    event.preventDefault();
    open(i);
  });
});

// The featured banner opens the same painting if it is also in the gallery.
document.querySelectorAll(".featured a").forEach((link) => {
  const i = paintings.findIndex((p) => p.src === link.getAttribute("href"));
  if (i === -1) return;
  link.addEventListener("click", (event) => {
    event.preventDefault();
    open(i);
  });
});

viewer.querySelector(".viewer-close").addEventListener("click", () => viewer.close());
viewer.querySelector(".viewer-prev").addEventListener("click", () => show(current - 1));
viewer.querySelector(".viewer-next").addEventListener("click", () => show(current + 1));

// Arrow keys step through paintings; Esc closes (built into <dialog>).
viewer.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") show(current - 1);
  if (event.key === "ArrowRight") show(current + 1);
});

// Clicking the dark background (not the painting or text) closes the viewer.
viewer.addEventListener("click", (event) => {
  if (event.target === viewer || event.target.classList.contains("viewer-body")) viewer.close();
});
