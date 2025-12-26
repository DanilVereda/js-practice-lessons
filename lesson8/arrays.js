const namesList = ['Dave', 'Alex', 'Eric'];
// const namesList2 = new Array('Dave', 'Alex', 'Eric');

// console.log(namesList);
// console.log(namesList[2]);
// console.log(namesList.length);
// console.log(namesList[namesList.length - 1]);

// const firstArrayElement = namesList[0];
// console.log(firstArrayElement);
// console.log(namesList[0].toUpperCase());
// namesList[0] = 'George';
// console.log(namesList);

// const fruits = ['apple', 'pineapple', 'banana', 'orange'];

// // for (i = 0; i < fruits.length; i++) {
// //   console.log(`Index: ${i}, element: ${fruits[i]}`);
// // }

// for (const fruit of fruits) {
//   console.log(fruit);
// }

// const array = [1, 2, 3, 'four', true, 'six', 1000, 2000];

// for (let i = 0; i < array.length; i++) {
//   if (typeof array[i] === 'number') {
//     console.log(array[i]);
//   }
// }

// for (const element of array) {
//   if (typeof element === 'number') {
//     console.log(element);
//   }
// }

// split
// const sentence = 'Test sentence for JS';
// const words = sentence.split('e');
// console.log(words);

// join

// const fruits = ['apple', 'banana', 'orange'];
// const fruitsString = fruits.join(', ');
// console.log(fruitsString);

// indexOf

// const numbers = [10, 20, 30, 100, 100, 100, 20];
// console.log(numbers.indexOf(100));

// // includes
// console.log(numbers.includes(10));

// push, pop, shift, unshift
// const numbers = [10, 20, 30, 40, 50, 60, 70, 80];

// // numbers.push('New item', 10);

// const removedElement = numbers.pop();

// console.log(numbers);
// console.log(removedElement);

// concat

// const array1 = [10, 20, 30];
// const array2 = [40, 50, 60];
// const concatenatedArray = array1.concat(array2);

// console.log(concatenatedArray);

// slice

// const colors = ['red', 'blue', 'white'];
// colors.splice(2, 0, 'black', 'green');

// console.log(colors);

// let str = 'Test string test string';

// let wordsCount = str.split(' ').length;
// console.log(wordsCount);

// const numbers = [1, 2, 3, 4, 5];
// numbers.forEach((number) => {
//   console.log(number * 2);
// });

// const numbers = [1, 2, 3, 4, 5];
// const evenNumbers = numbers.filter((number) => number % 2 === 0);

// console.log(evenNumbers);

// const numbers = [1, 2, 3, 4, 5];
// const firstEvenNumber = numbers.find((number) => number % 2 === 0);

// console.log(firstEvenNumber);

// const numbers = [1, 2, 3, 4, 5];
// const firstEvenNumberIndex = numbers.findIndex((number) => number % 2 === 0);

// console.log(firstEvenNumberIndex);

// const numbers = [1, 2, 3, 4, 5];
// const doubledNumbers = numbers.map((number) => number * 2);

// console.log(doubledNumbers);

// const nestedArray = [
//   [1, 2],
//   [3, 4],
//   [5, 6],
// ];
// const flatArray = nestedArray.flat(); // [1, 2, 3, 4, 5, 6]

// console.log(flatArray);

// const months = ['March', 'Jan', 'Feb', 'Dec'];
// const numbers = [1, 2, 3, 4, 10, 40, 5, 6];
// numbers.sort((a, b) => a - b);
// console.log(numbers);

// const numbers = [1, 2, 3, 4, 5];
// numbers.reverse(); // [5, 4, 3, 2, 1]
// console.log(numbers);

// const numbers = [1, 2, 3, 4, 5];
// const sum = numbers.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
// console.log(sum);

// const numbers = [1, 2, 3, 4, 5];
// const hasEvenNumber = numbers.some((number) => number % 2 === 0);

// const numbers = [2, 4, 6, 8, 10];
// const allEvenNumbers = numbers.every((number) => number % 2 === 0);

// console.log(allEvenNumbers);

// let a = 7;
// let b = a;

// a = 10;

// console.log(a);
// console.log(b);

// const array1 = [10, 20, 30];
// const array2 = array1;

// array1[0] = 100;

// console.log(array1);
// console.log(array2);

// const originalArray = [1, 2, 3, 4, 5];
// const copiedArray = structuredClone(originalArray);
// originalArray[0] = 100;

// console.log(originalArray);
// console.log(copiedArray);

// const set = new Set(); // Порожній об'єкт Set
// const setFromArray = new Set([1, 2, 3, 3, 4, 4, 5]); // Створення з масиву

// console.log(setFromArray);

// const numbers = [-5, 20, 40, 10, 0];
// const allPositive = numbers.every((num) => num >= 0);

// console.log(allPositive);

// const words = ['apple', 'banana', 'city', 'country', 'dot'];

// let filteredWords = words.filter((words) => words.length > 5);
// console.log(filteredWords);

// let numbers = [1, 2, 3, 4, 5, 6];

// numbers.forEach((num) => {
//   console.log(num * num);
// });

// let result = numbers.map((num) => num * num);
// console.log(result);

let matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

// console.log(matrix[1][0]);

for (let i = 0; i < matrix.length; i++) {
  for (let j = 0; j < matrix[i].length; j++) {
    console.log(matrix[i][j]);
  }
}
