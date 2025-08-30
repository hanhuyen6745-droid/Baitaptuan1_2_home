function createImage(imgPath: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = document.createElement("img");
    img.src = imgPath;
    img.addEventListener("load", () => {
      document.querySelector(".images")?.appendChild(img);
      resolve(img);
    });
    img.addEventListener("error", () => reject(new Error("Image load error")));
  });
}

let currentImg: HTMLImageElement;

createImage("img/img-1.jpg")
  .then((img) => {
    currentImg = img;
    return wait(2000);
  })
  .then(() => {
    currentImg.style.display = "none";
    return createImage("img/img-2.jpg");
  })
  .then((img) => {
    currentImg = img;
    return wait(2000);
  })
  .then(() => {
    currentImg.style.display = "none";
  })
  .catch((err) => console.error(err));

function wait(seconds: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, seconds * 1000));
}
