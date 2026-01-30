const arr = [10, 1, 21, 1, 33, 3, 33, 5, 8, 8, 1, 3, 5];
const sortedArr = _.sortedUniq(_.sortBy(arr));
console.log(sortedArr);

const userSkills = {
  css: "b2",
  html: "c1",
  js: "a2",
  ts: null,
  react: undefined,
  vue: null,
  lodash: "a1",
};
const userApprovedSkills = _.pickBy(
  userSkills,
  (skills) => skills !== undefined && skills !== null,
);
console.log(userApprovedSkills);

const moveTo = new MoveTo();

const btns = document.querySelectorAll("button");
btns.forEach((btn) => moveTo.registerTrigger(btn));

const link = document.querySelector("a");
link.addEventListener("click", handleClick);

function handleClick(event) {
  event.preventDefault();
  const target = this.getAttribute("href");
  moveTo.move(document.querySelector(target));
}
