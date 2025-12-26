// Function Declaration

// function sayHello() {
//   console.log('Hello!');
// }

// sayHello();

// function calculateSum(num1, num2) {
//   const result = num1 + num2;
//   console.log(`${num1} + ${num2} = ${result}`);
// }

// calculateSum(10, 20);

// function getSum(num1, num2) {
//   const result = num1 + num2;
//   return result;
// }

// const result = getSum(10, 20);
// console.log(result);

// function isGreaterThanTen(number) {
//   return number > 10;
// }

// console.log(isGreaterThanTen(5));

// Function Expression

// const greet = function (userName) {
//   console.log(`Hello, ${userName}!`);
// };

// greet('Anonym');

// foo1();
// function foo1() {
//   console.log('test');
// }

// const foo2 = function () {
//   console.log('test2');
// };

// foo2();

// const sayHello = () => console.log('Hello');

// sayHello();

// const addNumbers = (num1, num2) => {
//   return num1 + num2;
// };

// console.log(addNumbers(10, 20));

// const multiple = (num) => num * num;

// console.log(multiple(2));

// function getRandomNumber(min, max) {
//   return Math.floor(Math.random() * (max - min + 1) + min);
// }

// console.log(getRandomNumber(30, 40));

// let globalVariable = 'I am global';
// let testVariable = 'test';

// function someFunction() {
//   let localVariable = 'I am local';
//   let testVariable = 'test from function';
//   console.log(testVariable);
// }

// console.log(testVariable);
// someFunction();

// function greet(name = 'Anonymous') {
//   console.log(`Hello, ${name}`);
// }

// greet('Chel');

// function sum(num1 = 5, num2 = 10) {
//   console.log(num1 + num2);
// }

// sum(undefined, 20);

// function sum(num1, num2) {
//   console.log('Before return');
//   return num1 + num2;
//   console.log('After return');
// }

// console.log(sum(5, 3));

// function sum(...numbers) {
//   console.log(numbers);
// }

// sum(10, 20, 30, 40);

function divideNumbers(a, b) {
  if (b === 0) {
    throw new Error('Error. You can not divide by zero');
  }
  return a / b;
}

try {
  console.log(divideNumbers(10, 0));
  console.log('Console log in try');
} catch (e) {
  console.log('Error was triggered. Text is', e.message);
} finally {
  console.log('Finally code');
}

console.log('After dividing');
