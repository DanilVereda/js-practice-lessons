// for (let i = 0; i < 10; i++) {
//   console.log(i);
// }

// for (let i = 0; i <= 10; i++) {
//   if (i % 2 === 0) {
//     console.log(i);
//   }
// }

// for (let i = 0; i < 10; i += 5) {
//   console.log(i);
// }

// for (let i = 0; i < 10; i++) {
//   if (i === 3) {
//     continue;
//   }

//   console.log(i);
// }

// for (let a = 0, b = 0; a < 10 && b < 10; a++, b += 2) {
//   console.log(`a: ${a}, b: ${b}`);
// }

// let i = 0;
// while (i < 10) {
//   console.log(i);
//   i++;
// }

// let i = 16;

// do {
//   console.log(i);
//   i++;
// } while (i < 10);

// let userInput = 'Test string';
// let vowelCount = 0;

// for (let i = 0; i < userInput.length; i++) {
//   let currentChat = userInput[i];
//   if (
//     currentChat === 'a' ||
//     currentChat === 'e' ||
//     currentChat === 'o' ||
//     currentChat === 'u' ||
//     currentChat === 'i'
//   ) {
//     vowelCount++;
//     console.log(`Dound vowel. Index ${i}, letter ${currentChat}`);
//   }
// }

let userInput = 'Test string';
const vowelList = 'aeiou';
let vowelCount = 0;

for (let i = 0; i < userInput.length; i++) {
  let currentChat = userInput[i];

  if (vowelList.includes(currentChat)) {
    vowelCount++;
    console.log(`Dound vowel. Index ${i}, letter ${currentChat}`);
  }
}

console.log(vowelCount);
