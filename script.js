const dog = { name: "charli", age: "10", color: "black", weight: "32" };
dog.breed = "buldog";
console.log(dog);
const x = 10;

const htmlDiv = {
  className: "column",
  rel: "main",
  id: "block",
};

for (let key in htmlDiv) {
  console.log(key);
}

const nums = [1, 2, 3, 4, 5, 6];

for (let num of nums) {
  console.log(num);
}

const person = {
  name: "Anna",
  surname: "Dance",
  age: 18,
  sayHello() {
    console.log("hello");
  },
  changeSurname(surname) {
    this.surname = surname;
  },
};
person.sayHello();
person.changeSurname("QWERTY");
console.log(person);

// 1.
const correctAnswer = "JavaScript";
const userAnswer = " javaScript! ";

const isCorrect = userAnswer
  .toLocaleLowerCase()
  .includes(correctAnswer.toLocaleLowerCase());
console.log(isCorrect);

// 2.
const salary = 15000.2085;

const ridle = {
  question: "висит груша нельзя скушать",
  correctAnswer: `лампочка`,
  hints: ["Это не съедобное", "Это не фрукт"],
  tries: 3,
  checkAnswer(str) {
    if (str.toLocaleLowerCase().includes(this.correctAnswer)) {
      alert("Правильно!");
    } else {
      this.tries--;
      if (this.tries <= 0) {
        alert("Попытки закончились , попробуйте позже");
        return;
      }
      alert(`Осталось ${this.tries} попытки`);
      this.tries === 2 ? alert(this.hints[0]) : alert(this.hints[1]);
    }
  },
};

window.onload = function () {
  document.getElementById("ridle").innerHTML = ridle.question;
};

function check() {
  const input = document.getElementsByTagName("input")[0];
  const quessedAnswer = input.value;

  ridle.checkAnswer(quessedAnswer);
}
