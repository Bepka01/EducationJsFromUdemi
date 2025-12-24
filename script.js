let myFavoriteMovie = "Остров проклятых";
console.log(`Мой любимый фильм это:`, myFavoriteMovie);

const birthYear = 2001;
console.log(`Я рожден в `, birthYear);

const x = Math.floor(Math.random() * 100);
console.log(x);
let isOdd = x % 2 === 0 ? true : false;
console.log(isOdd);

const spainCapital = "Valencia";
let isCorrectAnswer;

// Конструкция if..else
// if (spainCapital === 'Madrid') {
//     isCorrectAnswer = true;
// } else if (spainCapital === 'madrid') {
//     isCorrectAnswer = true;
// } else if (spainCapital === 'MADRID') {
//     isCorrectAnswer = true;
// } else {
//     isCorrectAnswer = false;
// }

// Добавьте код здесь, переписав конструкцию выше на switch

switch (spainCapital) {
  case "Madrid":
    isCorrectAnswer = true;
    break;
  case "madrid":
    isCorrectAnswer = true;
    break;
  case "MADRID":
    isCorrectAnswer = true;
    break;
  default:
    isCorrectAnswer = false;
}

// Задание 2
const a = 1;
const b = 2;
let result = a + b < 4 ? "Мало" : "Много";

// if (a + b < 4) {
//   result = 'Мало';
// } else {
//   result = 'Много';
// }

// Добавьте код здесь, переписав конструкцию выше на тернарный оператор

// 1) Создайте массив numbers и сохраните в нем 3 числа - 1, 2 и 3

const num = [1, 2, 3];
console.log(num);

// 2) Создайте переменную luckyNumber и сохраните в него последнее число из массива (используя индекс массива).

const luckyNumber = num[num.length - 1];
console.log(luckyNumber);

// 3) Удалите последний элемент массива и добавьте в конец массива два новых числа.
num.pop();
num.push(4, 5);
console.log(num);

/*Дан массив чисел. В цикле while обойдите массив и значения всех элементов с нечетным индексом умножьте на 2.

Значения элементов с четным индексом должны остаться без изменения.

Эта тема рассматривается в*/
let index = 0;
const numbers = [1, 2, 3, 4, 5, 6];
while (index < numbers.length) {
  if (index % 2 === 1) {
    numbers[index] = numbers[index] * 2;
  }
  index++;
}
console.log(numbers);

const numbers1 = [1, 2, 3, 4, 5, 6];

/*Дан массив чисел.

Обойдите массив циклом for. Значение каждого элемента с четным индексом увеличьте на 3.

Значения нечетных элементов должно остаться без изменения.*/
for (let i = 0; i < numbers1.length; i++) {
  if (i % 2 === 0) {
    numbers1[i] = numbers1[i] + 3;
  }
}
console.log(numbers1);

/*1. Напишите функцию multiply, которая принимает 3 значения, перемножает их и возвращает результат.

2. Напишите функцию euroToRub, которая принимает один параметр (число в евро) и возвращает число - количество рублей по курсу 1 евро = 90 рублей.

3. Напишите функцию milesToKm, которая принимает один параметр (число в милях) и возвращает значение в километрах.*/

function multiply(a, b, c) {
  return a * b * c;
}

function euroToRub(eur) {
  return (eur = eur * 90);
}
console.log(euroToRub(2));

function milesToKm(mile) {
  return (mile = mile * 1.6);
}
let trie = 5;
var secretNum = Math.floor(Math.random() * 10);
function guessNum(num) {
  if (num === secretNum) {
    alert("Правильно");
    return;
  } else {
    trie--;
    alert(`Попробуй еще раз, осталось ${trie} попыток `);
    if (trie === 0) {
      alert("Попытки закончились");
      return;
    }
  }
}
