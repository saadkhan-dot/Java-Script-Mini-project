const showBtn = document.getElementById("showBtn");
const hideBtn = document.getElementById("hideBtn");
const image = document.getElementById("myImage");

showBtn.addEventListener("click", function() {
    image.style.display = "block";
});

hideBtn.addEventListener("click", function() {
    image.style.display = "none";
});
