const btns = document.getElementsByClassName("accordion");
for (let i = 0; i < btns.length; i++) {
  btns[i].addEventListener("click", function () {
    const drop = this.nextElementSibling;
    drop.classList.toggle("show");
  });
}
