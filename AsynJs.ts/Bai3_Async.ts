async function loadNPause(): Promise<void> {
  try {
    let img = await createImage("img/img-1.jpg");
    await wait(2000);
    img.style.display = "none";

    img = await createImage("img/img-2.jpg");
    await wait(2000);
    img.style.display = "none";
  } catch (err) {
    console.error(err);
  }
}

async function loadAll(imgArr: string[]): Promise<void> {
  try {
    const imgs = imgArr.map(async (img) => await createImage(img));
    const imgElements = await Promise.all(imgs);
    imgElements.forEach((img) => img.classList.add("parallel"));
  } catch (err) {
    console.error(err);
  }
}

loadAll(["img/img-1.jpg", "img/img-2.jpg", "img/img-3.jpg"]);
