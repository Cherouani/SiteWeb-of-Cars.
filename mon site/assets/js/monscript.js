
function selectImage(thumbnail) {
    const gallery = thumbnail.closest(".gallery");
    const mainImage = gallery.querySelector(".gallery-main");
    mainImage.src = thumbnail.src;
    mainImage.alt = thumbnail.alt;

    gallery.querySelectorAll(".gallery-thumbs img")
        .forEach(function(img) { img.classList.remove("active");});
    thumbnail.classList.add("active");
}
function moveImage(button, direction) {
    const gallery = button.closest(".gallery");
    const thumbnails = Array.from(
        gallery.querySelectorAll(".gallery-thumbs img")
    );

    let currentIndex = thumbnails.findIndex(function(img) {
        return img.classList.contains("active");
    });

    currentIndex =
        (currentIndex + direction + thumbnails.length)
        % thumbnails.length;

    selectImage(thumbnails[currentIndex]);
}