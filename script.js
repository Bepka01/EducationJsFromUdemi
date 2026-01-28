const btn = document.querySelector("#myBtn");
const spoiler = document.querySelector("#spoiler");
console.log(btn, spoiler);

btn.addEventListener("click", toggleSpoler);
document.addEventListener("keydown", escCloseSpoiler);

function toggleSpoler() {
  if (spoiler.style.display === "none" || spoiler.style.display === "") {
    spoiler.style.display = "block";
  } else {
    spoiler.style.display = "none";
  }
}
function escCloseSpoiler(event) {
  if (spoiler.style.display === "block") {
    if (event.key === "Escape") {
      spoiler.style.display = "none";
    }
  }
}
