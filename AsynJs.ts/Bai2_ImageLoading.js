function createImage(imgPath) {
  return new Promise(function (resolve, reject) {
    var img = document.createElement("img");
    img.src = imgPath;
    img.addEventListener("load", function () {
      var _a;
      (_a = document.querySelector(".images")) === null || _a === void 0
        ? void 0
        : _a.appendChild(img);
      resolve(img);
    });
    img.addEventListener("error", function () {
      return reject(new Error("Image load error"));
    });
  });
}
var currentImg;
createImage("img/img-1.jpg")
  .then(function (img) {
    currentImg = img;
    return wait(2000);
  })
  .then(function () {
    currentImg.style.display = "none";
    return createImage("img/img-2.jpg");
  })
  .then(function (img) {
    currentImg = img;
    return wait(2000);
  })
  .then(function () {
    currentImg.style.display = "none";
  })
  .catch(function (err) {
    return console.error(err);
  });
function wait(seconds) {
  return new Promise(function (resolve) {
    return setTimeout(resolve, seconds * 1000);
  });
}
