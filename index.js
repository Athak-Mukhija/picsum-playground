const express = require("express");
const axios = require("axios");
const app = express();
const port = 3000;

app.use(express.static("public"));
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

// HOME
app.get("/", async (req, res) => {
  try {
    const response = await axios.get(
      "https://picsum.photos/v2/list?page=1&limit=100"
    );

    const images = response.data;

    const randomImage =
      images[Math.floor(Math.random() * images.length)];

    res.render("index", {
      image: randomImage
    });

  } catch (error) {
    console.log(error.message);
    res.status(500).render("error", {
  message: "Unable to fetch image data from API."
});
  }
});

// GENERATE IMAGE
app.post("/generate", (req, res) => {
  const { width, height, grayscale, blur } = req.body;

  let finalWidth = width || height;
  let finalHeight = height || width;

  if (!width && !height) {
    finalWidth = 300;
    finalHeight = 300;
  }

  let imageUrl = `https://picsum.photos/${finalWidth}/${finalHeight}`;

  let queryParams = [];

  if (grayscale) {
    queryParams.push("grayscale");
  }

  if (blur) {
    queryParams.push("blur=3");
  }

  if (queryParams.length > 0) {
    imageUrl += "?" + queryParams.join("&");
  }

  res.render("index", { imageUrl });
});



app.get("/list", async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = 60;

  try {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${page}&limit=${limit}`
    );

    const images = response.data;

    res.render("list", {
      images,
      currentPage: page,
    });

  } catch (error) {
    console.log(error.message);
    res.status(500).render("error", {
  message: "Unable to fetch image data from API."
});
  }
});

app.get("/image/:id", async (req, res) => {
  const imageId = req.params.id;

  try {
    const response = await axios.get(
      `https://picsum.photos/id/${imageId}/info`
    );

    const image = response.data;

    res.render("details", { image });

  } catch (error) {
    console.log(error.message);
    res.status(500).render("error", {
    message: "Unable to fetch image data from API."
});;
  }
});

app.use((req, res) => {
  res.status(404).render("404");
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});