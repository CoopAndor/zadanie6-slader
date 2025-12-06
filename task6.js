const images = [
    "https://avatars.mds.yandex.net/i?id=b099c6ef17bc68b795f4a68b036d2b5c51275404-6295814-images-thumbs&n=13",
    "https://avatars.mds.yandex.net/i?id=2507588f8eec29235fbdc5c5bcb81e11637849b1-3915061-images-thumbs&n=13",
    "https://avatars.mds.yandex.net/i?id=96f89c6e52c957c1238a25eb64d4720a69725808-9855103-images-thumbs&n=13"
];

let currentSlide = 0;
const imgElement = document.getElementById('slider-img');

function nextSlide() {
    currentSlide = (currentSlide + 1) % images.length;
    imgElement.src = images[currentSlide];
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + images.length) % images.length;
    imgElement.src = images[currentSlide];
}