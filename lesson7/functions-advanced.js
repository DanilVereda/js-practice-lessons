// function hof(callback) {
//   console.log('inside HOF');
//   callback();
// }

// function sayHi() {
//   console.log('Hi');
// }

// function sayBye() {
//   console.log('Bye');
// }

// hof(sayBye);

// const hof = (callback, message) => {
//   console.log('Hello from HOF');
//   callback(message);
// };

// const sayHi = () => console.log('Hi!');
// const sayBye = () => console.log('Bye!');
// const saySomething = (message) => console.log(message);

// hof(saySomething, 'test test');

// function processPayment(onSuccessCb, onFailureCb, paymentId) {
//   const isPaymentSuccess = false;

//   if (isPaymentSuccess) {
//     onSuccessCb(paymentId);
//   } else {
//     onFailureCb(paymentId);
//   }
// }

// function onPaymentSuccess(paymentId) {
//   console.log(`Payment ${paymentId} is successful`);
// }

// function onPaymentFailure(paymentId) {
//   console.log(`Payment ${paymentId} is failed`);
// }

// processPayment(onPaymentSuccess, onPaymentFailure, '678900876578');

// function counter() {
//   let count = 1;
//   return count++;
// }

// console.log(counter());
// console.log(counter());
// console.log(counter());

// function counter() {
//   let count = 1;

//   return function () {
//     return count++;
//   };
// }

// let counter1 = counter();

// console.log(counter1());
// console.log(counter1());
// console.log(counter1());
// console.log(counter1());

// function countToTenRecursion(startValue) {
//   if (startValue <= 10) {
//     console.log(startValue);
//     countToTenRecursion(++startValue);
//   } else {
//     console.log('Finish');
//   }
// }

// countToTenRecursion(9);

// IIFE

// (function sayHello(name) {
//   console.log(`Hello ${name}`);
// })('Peter');

// const add = (a) => {
//   return (b) => {
//     return a + b;
//   };
// };
// console.log(add(3)(4));

// const array = [1, 2, 3];

// const itr = array[Symbol.iterator]();
// console.log(itr.next());

// function* generator() {
//   yield 1;
//   yield 2;
//   yield 3;
//   yield 4;
// }

// const gen = generator();
// console.log(gen.next());

function outerFunction() {
  const outerVariable = 'I am outer variable';

  function innerFunction() {
    console.log('Inside inner function');
    console.log(outerVariable);
  }
  innerFunction();
}

outerFunction();
