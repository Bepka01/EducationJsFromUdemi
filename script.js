/*рактика создания функциональных выражений
Создайте функцию (как функциональное выражение - function expression), которая принимает 4 числа и возвращает их среднее арифметическое.

Сохраните функцию в переменную average. */

const avarage = function (a, b, c, d) {
  return (a + b + c + d) / 4;
};

/*Практика создания стрелочных функций
1) Создайте стрелочную функцию, которая принимает число и возвращает квадрат этого числа (использую короткую запись стрелочной функции). Сохраните функцию в переменную square.

2) Создайте стрелочную функцию, которая принимает 2 числа и возвращает их произведение. Сохраните функцию в переменную multiply.

3) Создайте стрелочную функцию, которая принимает возраст, проверяет его на критерий 18+, и в зависимости от проверки: печатает в консоль "welcome" или "access denied". Сохраните функцию в переменную checkAge. */

const square = (a) => {
  return a ** 2;
};
console.log(square(5));

const multiply = (a, b) => {
  return a * b;
};
console.log(multiply(2, 3));

const checkAge = (age) => {
  age >= 18 ? console.log("welcome") : console.log("access denied");
};
checkAge(18);

/* Практика по созданию функций высшего порядка
Создайте функции-колбэки isOdd и isEven.  Обе принимают число, и возвращают true, соответственно, isOdd если переданное число нечетное, а isEven - когда число четное. В противном случае функции возвращают false.

Примеры:

- isOdd(5) // true
- isOdd(4) // false
- isEven(4) // true
- isEven(5) // false

Вызовите функцию filterArray два раза. Первый раз, передав ему массив numbers и колбэк isOdd. Второй раз - массив numbers и колбэк isEven.*/

function filterArray(array, callback) {
  const newArray = [];
  for (let i = 0; i < array.length; i += 1) {
    if (callback(array[i])) newArray.push(array[i]);
  }
  return newArray;
}
const numbers = [1, 2, 3, 4, 5];

function isOdd(num) {
  if (num % 2 === 1) {
    return num;
  }
}
function isEven(num) {
  if (num % 2 === 0) {
    return num;
  }
}

console.log(filterArray(numbers, isEven)); // Должен вывести: [2, 4]
console.log(filterArray(numbers, isOdd)); // Должен вывести: [1, 3, 5]

/*Напишите функцию getLength, которая в качестве параметра будет принимать массив и рекурсивно высчитывать его длину (количество элементов).

По условию задачи нельзя использовать встроенное свойство length массива.

Используйте метод pop для удаления элементов массива, чтобы подсчитать итоговое количество. */

// function doAfterDelay(callback, seconds) {
//   setTimeout(callback, seconds);
// }
const arrOld = [1, 2, 3, 4, 5];

function getLength(arr) {
  if (arr.pop() === undefined) {
    return 0;
  }
  return 1 + getLength(arr);
}
console.log(getLength(arrOld));

/* Практика на замыкание
Создайте функцию addByX. Которая принимает 1 параметр (число) и возвращает новую функцию, которая также принимает число и возвращает его сумму с исходным параметром.



Примеры использования:

const addByTwo = addByX(2);
addByTwo(3); // 5
addByTwo(5); // 7

const addByFour = addByX(4);
addByFour(3); // 7
addByFour(5); // 9
// */

function addByTwo(Number) {
  return (n) => {
    return n + Number;
  };
}
const sumTo = addByTwo(3);
console.log(sumTo(5));

const obj = {
  name: "murka",
  say() {
    console.log(this.name);
  },
};
obj.say();

const otherObj = {
  name: `ebalai`,
};

const supporter1 = {
  club: "Milan",

  chant() {
    setTimeout(() => {
      console.log("forza", this.club);
    }, 1000);
  },
};

const supporter2 = {
  club: "Inter",
};

supporter2.chant = supporter1.chant;
supporter1.chant();
supporter2.chant();

/*Проект. Практика
Создайте функцию censor, которая не принимает аргументов. Функция должна возвращать новую функцию, принимающую опционально 1 или 2 параметра (оба - строки).

Когда возвращаемая функция принимает 2 параметра, то она ничего не возвращает, а сохраняет полученные значения как пару (пара - это массив с двумя значениями).

Когда возвращаемая функция принимает 1 параметр, то она возвращает полученную строку, заменив в ней все слова, согласно ранее сохранённым парам.

Пример использования:

const changeScene = censor();

changeScene('PHP', 'JS');

changeScene('backend', 'frontend');

console.log(changeScene('PHP is the most popular programming language for backend web-development')); // должно распечатать 'JS is the most popular programming language for frontend web-development'



Примечание: в переданной строке, в качестве единственного параметра, замена происходит согласно парам, где первое значение пары - что мы хотим заменить, второе значение пары - на что хотим заменить. */

// должно распечатать 'JS is the most popular programming language for frontend web-development'

function censor() {
  const censorArr = [];
  return (str1, str2) => {
    if (str2 !== undefined) {
      censorArr.push([str1, str2]);
    } else {
      for (let para of censorArr) {
        str1 = str1.replace(new RegExp(para[0], "gi"), para[1]);
      }
      return str1;
    }
  };
}

const changeWord = censor();

changeWord("hello");

console.log(
  changeWord(
    "PHP is the most popular programming language for backend web-development"
  )
);
