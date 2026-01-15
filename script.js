/*Практика на получение ссылок на HTML-элементы
Дана html страница с разметкой. В app.js создайте переменные со следующими элементами:

в переменную title сохраните элемент заголовка h1

в переменную btn сохраните элемент кнопки button#btn

в переменную subtitle сохраните элемент h2 из второй секции (с текстом Second section)

в переменную sections сохраните все элементы section */

const title = document.querySelector("h1");
const btn = document.querySelector("#btn");
const subtitle = document.querySelector("section:nth-of-type(2) h2");
const sections = document.querySelectorAll("section");
