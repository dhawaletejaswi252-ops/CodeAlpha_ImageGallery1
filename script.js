

const images = [
    "https://images.unsplash.com/photo-1500534623283-312aade485b7",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    "https://images.unsplash.com/photo-1552053831-71594a27632d",
    "https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
    "https://images.unsplash.com/photo-1469474968028-56623f02e42e",
    "https://images.unsplash.com/photo-1543466835-00a7907e9de1"
];

let currentImage = 0;


// Open Lightbox

function openLightbox(index) {

    currentImage = index;

    document.getElementById("lightbox").style.display = "flex";

    document.getElementById("lightbox-img").src =
        images[currentImage];
}


// Close Lightbox

function closeLightbox() {

    document.getElementById("lightbox").style.display = "none";
}


// Next / Previous Image

function changeImage(direction) {

    currentImage = currentImage + direction;

    if (currentImage >= images.length) {
        currentImage = 0;
    }

    if (currentImage < 0) {
        currentImage = images.length - 1;
    }

    document.getElementById("lightbox-img").src =
        images[currentImage];
}


// Category Filter

function filterImages(category) {

    const items = document.querySelectorAll(".gallery-item");

    items.forEach(function(item) {

        if (category === "all") {

            item.style.display = "block";

        } else if (item.classList.contains(category)) {

            item.style.display = "block";

        } else {

            item.style.display = "none";

        }

    });
}


// Keyboard Support

document.addEventListener("keydown", function(event) {

    const lightbox =
        document.getElementById("lightbox");

    if (lightbox.style.display === "flex") {

        if (event.key === "ArrowRight") {
            changeImage(1);
        }

        if (event.key === "ArrowLeft") {
            changeImage(-1);
        }

        if (event.key === "Escape") {
            closeLightbox();
        }

    }

});