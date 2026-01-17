const gallery = [];
let current = -1;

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

function render() {
  if (current < 0) {
    metaLine.textContent = "No artwork yet.";
    descLine.textContent = "";
    artImg.src = "";
    commentsDiv.innerHTML = "";
    return;
  }

  const item = gallery[current];
  artImg.src = item.url;
  metaLine.textContent = `${item.title || "Untitled"} — ${item.artist || "Anonymous"}`;
  descLine.textContent = item.desc || "(No description)";

  commentsDiv.innerHTML = "";
  item.comments.forEach(c => {
    const el = document.createElement("div");
    el.className = "comment";
    el.textContent = c;
    commentsDiv.appendChild(el);
  });
}

addBtn.onclick = () => {
  const file = fileInput.files[0];
  if (!file) return alert("Upload an image first");

  gallery.push({
    url: URL.createObjectURL(file),
    title: titleInput.value,
    artist: artistInput.value,
    desc: descInput.value,
    comments: []
  });

  current = gallery.length - 1;
  render();
};

prevBtn.onclick = () => {
  if (gallery.length) {
    current = (current - 1 + gallery.length) % gallery.length;
    render();
  }
};

nextBtn.onclick = () => {
  if (gallery.length) {
    current = (current + 1) % gallery.length;
    render();
  }
};

render();
