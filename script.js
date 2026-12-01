
// My two personal photographs

const images = [
    "photo1.jpg",
    "photo2.jpg"
];

// Initial photo
let currentImage = 0;

// NEXT PHOTO FUNCTION

function nextImage() {

    currentImage++;

    if (currentImage >= images.length) {
        currentImage = 0;
    }

    document.getElementById("myPhoto").src =
        images[currentImage];
}

// PREVIOUS PHOTO FUNCTION

function previousImage() {

    currentImage--;

    if (currentImage < 0) {
        currentImage = images.length - 1;
    }

    document.getElementById("myPhoto").src =
        images[currentImage];
}
