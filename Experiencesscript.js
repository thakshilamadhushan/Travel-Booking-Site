/*function showImage() {
    let imageContainer =document.createElement("div");
    imageContainer.className ="image-container";

    let image =document.createElement("img");
    image.src ="https://media.geeksforgeeks.org/wp-content/uploads/20210915115837/gfg3.png";
    let closeButton =document.createElement(
                            "button"
                        );
    closeButton.textContent = "Close";
    closeButton.className ="close-btn";
    closeButton.onclick =function () {
                            document.body.removeChild(
                            imageContainer
                        );
    };

    imageContainer.appendChild(closeButton);
    imageContainer.appendChild(image);

    document.body.appendChild(imageContainer);
}*/

function changeImage(thumbnail) {
    // Find the closest gallery div
    const gallery = thumbnail.closest(".gallery-container");

    // Find the main image inside this specific gallery
    const mainImage = gallery.querySelector(".main-image");

    // Update the main image source
    mainImage.src = thumbnail.src;

    // Remove active class from all thumbnails in this gallery
    const thumbnails = gallery.querySelectorAll(".thumbnail-row img");
    thumbnails.forEach(img => img.classList.remove("active"));

    // Add active class to the clicked thumbnail
    thumbnail.classList.add("active");
}

