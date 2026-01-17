const STORAGE_KEY = "virtualGalleryData_v1";

let gallery = loadGallery();
let current = gallery.length ? 0 : -1;

const fileInput = document.getElementById("fileInput");
const titleInput = document.getElementById("titleInput");
const artistInput = document.getElementById("artistInput");
const descInput = document.getElementById("descInput");
const addBtn = document.getElementById("addBtn");

const artImg = document.getElementById("artImg");
const metaLine = document.getElementById("metaLine");
const descLine = document.getElementById("descLine");
const commentsDiv = document.getElementById("comments");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

function saveGallery() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(gallery));
}

function loadGallery() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function render() {
  if (current < 0 || current >= gallery.length) {
    metaLine.textContent = "No artwork yet. Upload one above.";
    descLine.textContent = "";
    artImg.src = "";
    commentsDiv.innerHTML = "";
    return;
  }

  const item = gallery[current];
  artImg.src = item.dataUrl;
  metaLine.textContent = `${item.title || "Untitled"} — ${item.artist || "Anonymous"}`;
  descLine.textContent = item.desc || "(No description)";

  commentsDiv.innerHTML = "";
  item.comments.forEach((c) => {
    const el = document.createElement("div");
    el.className = "comment";
    el.textContent = c;
    commentsDiv.appendChild(el);
  });
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

addBtn.addEventListener("click", async () => {
  const file = fileInput.files[0];
  if (!file) return alert("Upload an image first.");

  const dataUrl = await fileToDataUrl(file);

  gallery.push({
    dataUrl, // base64 image
    title: titleInput.value.trim(),
    artist: artistInput.value.trim(),
    desc: descInput.value.trim(),
    comments: [],
  });

  saveGallery();

  // Clear inputs
  fileInput.value = "";
  titleInput.value = "";
  artistInput.value = "";
  descInput.value = "";

  current = gallery.length - 1;
  render();
});

prevBtn.addEventListener("click", () => {
  if (gallery.length === 0) return;
  current = (current - 1 + gallery.length) % gallery.length;
  render();
});

nextBtn.addEventListener("click", () => {
  if (gallery.length === 0) return;
  current = (current + 1) % gallery.length;
  render();
});

render();

