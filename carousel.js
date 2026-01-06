const images = [
  "https://picsum.photos/id/1015/400/250",
  "https://picsum.photos/id/1025/400/250",
  "https://picsum.photos/id/1035/400/250"
];

let i = 0;

const img = document.getElementById("img");
const pos = document.getElementById("position");

function update() {
  img.src = images[i];
  pos.innerText = `Image ${i + 1} of ${images.length}`;
}

update();

function next() {
  i = (i + 1) % images.length;
  update();
}

function prev() {
  i = (i - 1 + images.length) % images.length;
  update();
}

function selectImage() {
  localStorage.setItem("selectedImage", images[i]);
  window.location.href = "selected.html";
}
