
function upDate(previewPic) {
    console.log("Mouse over an image!");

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
