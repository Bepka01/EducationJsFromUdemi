/*Практика на маппинг массивов и коллекций
1) Дан массив чисел numbers. Создайте на его основе новый массив doubledNumbers, в котором каждый элемент из оригинального массива умножен на два.

2) Дана коллекция developers. Создайте на ее основе новую коллекцию middleDevelopers, увеличив значения ключа salary на 500, а также добавив к ключу skills значение 'TypeScript'.*/
const numbers = [1, 22, 12, 66, 90, 51, 11];

const doubledNumbers = numbers.map((num) => num * 2);
console.log(numbers);
console.log(doubledNumbers);

const developers = [
  {
    id: 1,
    fullName: "Anton Petrov",
    skills: ["HTML", "CSS", "JavaScript", "Git", "React"],
    salary: 1000,
  },
  {
    id: 2,
    fullName: "Ivan Ivanov",
    skills: ["HTML", "CSS", "JavaScript", "Git", "Vue"],
    salary: 950,
  },
  {
    id: 3,
    fullName: "Albert Sidorov",
    skills: ["HTML", "CSS", "JavaScript", "Git", "jQuery"],
    salary: 850,
  },
];
const middleDevelopers = developers.map((dev) => {
  return {
    ...dev,
    skills: [...dev.skills, "TypeScript"],
    salary: dev.salary + 500,
  };
});
console.log(middleDevelopers);
console.log(developers);
/*Практика на фильтрацию
1) Дан массив строк names. Создайте новый массив shortNames, сохранив в него только значения из оригинального массива, длина которых не превышает 5 символов.

2) Дана коллекция products. Создайте на базе нее новую коллекцию cheapProducts, поместив в нее только элементы оригинальной коллекции, ключ price в которых ниже 300.

3) Дана коллекция developers, где у каждого элемента имеется свойство skills. Создайте новую коллекцию tsDevelopers, добавив туда только те элементы оригинальной коллекции, у которой в массиве skills есть значение 'TypeScript'. */

const names = [
  "Mikhail",
  "Ivan",
  "Albert",
  "John",
  "Ian",
  "Petr",
  "Alexandr",
  "Oleg",
  "Jaroslav",
  "Vsevolod",
];
const shortNames = names.filter((name) => name.length <= 5);
console.log(shortNames);

const products = [
  {
    id: 1,
    name: "Intro to JavaScript",
    category: "books",
    price: 150,
  },
  {
    id: 2,
    name: "Intro to CSS",
    category: "books",
    price: 120,
  },
  {
    id: 3,
    name: "Deep dive into JavaScript",
    category: "books",
    price: 350,
  },
  {
    id: 4,
    name: "Intro to PHP",
    category: "books",
    price: 250,
  },
  {
    id: 5,
    name: "Deep dive into PHP",
    category: "books",
    price: 350,
  },
];
const cheapProducts = products.filter((products) => products.price < 300);
console.log(cheapProducts);

const developers2 = [
  {
    id: 1,
    fullName: "Ivan Ivanov",
    skills: ["HTML", "CSS", "Git", "Gulp", "Pug"],
  },
  {
    id: 2,
    fullName: "Petr Petrov",
    skills: ["HTML", "CSS", "Git", "JavaScript", "npm"],
  },
  {
    id: 3,
    fullName: "Ian Melnikov",
    skills: ["HTML", "CSS", "Git", "JavaScript", "TypeScript"],
  },
  {
    id: 4,
    fullName: "Antonio Banderas",
    skills: ["HTML", "CSS", "Git", "JavaScript", "TypeScript", "React"],
  },
];

const tsDevelopers = developers2.filter((dev) =>
  dev.skills.includes("TypeScript")
);
console.log(tsDevelopers);
/*Практика на reduce
Дана коллекция товаров в корзине order. У каждого товара есть цена price и количество quantity.

Подсчитайте общую стоимость товаров в корзине и сохраните значение в переменной totalPrice. */

const order = [
  {
    id: 1,
    name: "Лопата",
    price: 1000,
    quantity: 1,
  },
  {
    id: 2,
    name: "Удочка",
    price: 1200,
    quantity: 2,
  },
  {
    id: 3,
    name: "Ведро",
    price: 500,
    quantity: 3,
  },
  {
    id: 4,
    name: "Мороженое",
    price: 100,
    quantity: 8,
  },
];
const totalPrice = order.reduce((acc, product) => {
  return acc + product.price * product.quantity;
}, 0);
console.log(totalPrice);

/*Дана коллекция players. Найдите в ней объект с информацией об игроке с фамилией Messi и сохраните в новую переменную messi. */
const players = [
  {
    id: 1,
    name: "Andres",
    surname: "Iniesta",
    club: "Vissel Cobe",
  },
  {
    id: 2,
    name: "Eden",
    surname: "Hazard",
    club: "Real Madrid",
  },
  {
    id: 3,
    name: "Mo",
    surname: "Salah",
    club: "Liverpool",
  },
  {
    id: 4,
    name: "Lionel",
    surname: "Messi",
    club: "Barcelona",
  },
];

const messi = players.find((legend) => legend.surname === "Messi");
console.log(messi);

/*Дан массив food и коллекция players. Создайте одну общую функцию сортировки, которая бы позволяла сортировать food по алфавиту от А-Я, а также игроков коллекции по ключу surname. И отсортируйте данные массивы, с помощью созданной функции. */

const food = ["Apple", "Melon", "Banana", "Yogurt", "Orange", "Stawberry"];

const players1 = [
  {
    id: 1,
    name: "Lionel",
    surname: "Messi",
    club: "Barcelona",
  },
  {
    id: 2,
    name: "Cristiano",
    surname: "Ronaldo",
    club: "Juventus",
  },

  {
    id: 3,
    name: "Karim",
    surname: "Benzema",
    club: "Real Madrid",
  },
  {
    id: 4,
    name: "Maxi",
    surname: "Gomez",
    club: "Valencia",
  },
  {
    id: 5,
    name: "Quincy",
    surname: "Promes",
    club: "Spartak",
  },
];
function sortArr(a, b) {
  if (a > b) {
    return 1;
  }
  if (a < b) {
    return -1;
  }
  return 0;
}
food.sort(sortArr);
console.log(food);
players1.sort((a, b) => sortArr(a.surname, b.surname));
console.log(players1);

/*Практика на деструктуризацию массивов
Дана функция getInfo, возвращающая массив в результате вызова. Создайте переменные carName и carSeries и при помощи деструктуризации назначьте ей значения, возвращаемые функцией. */

function getInfo() {
  return ["BMW", "X3"];
}

const [carName, carSeries] = getInfo();
console.log(carName);
console.log(carSeries);

/*
Практика по деструктуризации объекта
Дан объект link. Используя деструктуризацию объекта, создайте новые переменные со значениями 'blank', 'link', 'anchor', 'Click me'. Имена переменных используйте согласно ключам (где необходимо, используйте переименование, создав переменную с именем renamed). */

const link = {
  href: "#",
  title: "simple link",
  target: "blank",
  className: "link",
  id: null,
  children: {
    span: {
      content: "Click me",
      className: "anchor",
    },
  },
};

const {
  target,
  className,
  children: {
    span: { className: renamed, content },
  },
} = link;

console.log(target, className, renamed, content);

const obj22 = `{ "key1": "a", "key2": "b" }`;
const arr22 = `[1,2,3,4,5]`;

console.log(JSON.parse(arr22));
console.log(JSON.parse(obj22));

/*Преобразование данных в формат JSON
Дана коллекция players. Создайте новую переменную jsonPlayers и сохраните в ней оригинальную коллекцию в формате JSON. */

const players111 = [
  {
    id: 1,
    name: "Andres",
    surname: "Iniesta",
    club: "Vissel Cobe",
  },
  {
    id: 2,
    name: "Eden",
    surname: "Hazard",
    club: "Real Madrid",
  },
  {
    id: 3,
    name: "Mo",
    surname: "Salah",
    club: "Liverpool",
  },
  {
    id: 4,
    name: "Lionel",
    surname: "Messi",
    club: "Barcelona",
  },
];

const jsonPlayers = JSON.stringify(players111);
console.log(jsonPlayers);

const movies = ["Aladdin", "Home Alone", "Home", "Terminator", "Matrix"];

const getThreeMovies = (arr) => {
  arr.sort();
  const arrThreeMovies = [];
  for (let i = 0; i < 3 && i < arr.length; i++) {
    arrThreeMovies.push(arr[i]);
  }
  return arrThreeMovies;
};
console.log(getThreeMovies(movies));
