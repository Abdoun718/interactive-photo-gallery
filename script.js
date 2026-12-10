
function upDate(previewPic) {
    console.log("Mouse over or keyboard focus!");

    console.log(previewPic.alt);
    console.log(previewPic.src);

    let image = document.getElementById("image");

    image.textContent = previewPic.alt;

    image.style.backgroundImage = "url('" + previewPic.src + "')";
}

function undo() {
    let image = document.getElementById("image");

    image.style.backgroundImage = "url('')";

    image.textContent = "Hover over an image below to display here";
}

function addTabindex() {
    console.log("Page loaded!");

    let images = document.querySelectorAll(".gallery img");

    for (let i = 0; i < images.length; i++) {
        images[i].setAttribute("tabindex", "0");
    }
}

window.onload = addTabindex;
