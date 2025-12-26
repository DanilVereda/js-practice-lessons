let x = 3;

// if (x > 5) {
//   console.log('X is bigger than 5');
// }

// if (x === 5) {
//   console.log('X is exactly 5');
// }

// if (x > 5) {
//   console.log('X is bigger than 5');
//   if (x > 50) {
//     console.log('X is bigger than 50');
//   }
// }

// if (x === 3) console.log('X is 3');

// let time = 12;

// if (time < 5) {
//   console.log('Good night');
// } else if (time < 10) {
//   console.log('Good morning');
// } else if (time < 18) {
//   console.log('Good day');
// } else if (time < 18) {
//   console.log('Good evening');
// } else {
//   console.log('Your input is wrong');
// }

// let isAdult = false;

// if (!isAdult) {
//   console.log('You can enter');
// }

// console.log(!!true);
// console.log(!!0);
// console.log(!!'String');

// const numberA = 15;
// const numberB = 1;

// if (numberA > 0 && numberB > 0) {
//   console.log('Both numbers are positive');
// } else if (numberA < 0 && numberB < 0) {
//   console.log('Both numbers are negative');
// } else {
//   console.log('One number is negative');
// }

// const numberA = 15;
// const numberB = -1;

// if (numberA > 0 && numberB > 0) {
//   console.log('Both numbers are positive');
// } else if (numberA < 0 || numberB < 0) {
//   console.log('At least one number is negative');
// }

// let age = 17;

// let message = age >= 18 ? 'Access granted' : 'Access aborted';

// console.log(message);

// Passenger should have enough money on bank account
// Passenger should be elder than 18
// Passenger should not have more than 20kg of baggage

let money = 300;
let isPassengerAdult = true;
let baggageWeight = 10;

let ticketPrice = 500;
let allowedBaggageWeight = 20;

if (money > ticketPrice && isPassengerAdult && baggageWeight < allowedBaggageWeight) {
  console.log('You can buy a ticket');
} else if (money < ticketPrice) {
  console.log("You don't have enough money");
} else if (!isPassengerAdult) {
  console.log("You can't buy a ticket");
} else if (baggageWeight >= allowedBaggageWeight) {
  console.log("You don't have enough money");
}
