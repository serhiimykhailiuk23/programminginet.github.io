function createGallery(images) {
    if (!Array.isArray(images) || images.length === 0) {
        console.error("The image array is empty or invalid.");
        return;
    }

    let currentIndex = 0;

    const galleryImage = document.getElementById("galleryImage");
    const prevButton = document.getElementById("prevButton");
    const nextButton = document.getElementById("nextButton");

    function showImage() {
        galleryImage.src = images[currentIndex];
    }

    function nextImage() {
        currentIndex = (currentIndex + 1) % images.length;
        showImage();
    }

    function prevImage() {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        showImage();
    }

    nextButton.addEventListener("click", nextImage);
    prevButton.addEventListener("click", prevImage);

    showImage();
}

const imageFiles = [
    "images/image1.jpg",
    "images/image2.jpg",
    "images/image3.jpg",
    "images/image4.jpg"
];

createGallery(imageFiles);