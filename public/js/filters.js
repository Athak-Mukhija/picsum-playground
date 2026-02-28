const img = document.getElementById("mainImage");
const grayscaleToggle = document.getElementById("grayscaleToggle");
const blurToggle = document.getElementById("blurToggle");
const blurValue = document.getElementById("blurValue");
const blurControl = document.getElementById("blurControl");
const newImageBtn = document.getElementById("newImageBtn");
const widthInput = document.getElementById("imgWidth");
const heightInput = document.getElementById("imgHeight");
const applySizeBtn = document.getElementById("applySizeBtn");

function updateImage() {
  const id = img.dataset.id;
  
  let width = widthInput.value || 500;
  let height = heightInput.value || width;
  
  let url = `https://picsum.photos/id/${id}/${width}/${height}`;

  let params = [];

  if (grayscaleToggle.checked) {
    params.push("grayscale");
  }

  if (blurToggle.checked) {
    params.push(`blur=${blurValue.value}`);
  }

  if (params.length > 0) {
    url += "?" + params.join("&");
  }

  img.classList.add("fade-out");

  setTimeout(() => {
    img.src = url;
    img.classList.remove("fade-out");
  }, 200);
}

grayscaleToggle.addEventListener("change", updateImage);

blurToggle.addEventListener("change", () => {
  blurControl.style.display = blurToggle.checked ? "block" : "none";
  updateImage();
});

blurValue.addEventListener("input", updateImage);

newImageBtn.addEventListener("click", () => {
  window.location.reload();
});

applySizeBtn.addEventListener("click", updateImage);