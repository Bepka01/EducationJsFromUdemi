const btns = document.querySelectorAll("#clicker1, #clicker2");
console.log(btns);

btns.forEach((btn) =>
  btn.addEventListener("click", function () {
    btn.dataset.clicked++;
    console.log(`${btn.id}:${btn.dataset.clicked}`);
  })
);
