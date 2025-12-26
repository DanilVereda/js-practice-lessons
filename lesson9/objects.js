// const oldObject = new Object();
// oldObject.age = 10;

// console.log(oldObject);

// const person = {
//   name: 'David',
//   age: 30,
//   sayHello: function () {
//     console.log(`Hello, my name is ${this.name}!`);
//   },
//   sayGoodBye(anotherName) {
//     console.log(`Goodbye, ${anotherName}!`);
//   },
//   getInfo() {
//     return `My name is ${this.name} and I am ${this.age} years old.`;
//   },
// };

// console.log(person);
// console.log(person.name);

// const personName = person.name;

// console.log(personName.toUpperCase());

// person.age = 31;
// person.city = 'Dnipro';
// // delete person.age;

// console.log(person);
// person.sayHello();
// person.sayGoodBye('Danylo');
// console.log(person.getInfo());

// const fullName = 'FirstName LastName';
// const email = 'test@gmail.com';
// const phone = '111-111-111';

// const user = {
//   fullName,
//   email,
//   phone,
// };

// console.log(user);

// const person = {
//   name: 'John',
//   age: 30,
//   address: {
//     country: 'Ukraine',
//     city: 'Dnipro',
//     street: 'Main Str',
//     phones: {
//       work: '111-111',
//       home: '222-222',
//       mobile: '333-333',
//     },
//   },
// };

// // console.log(person);
// console.log(person.address.phones.work);

// let propertyName = 'address';

// const person = {
//   name: 'John',
//   age: 30,
//   [propertyName]: 'New-York',
//   'user-country': 'Ukraine',
//   'user phone': '66666-666',
// };

// console.log(person[propertyName]);

// console.log(person['user-country']);

// const person = {
//   name: 'John',
//   age: 30,
//   address: null,
// };

// console.log(person.address?.street);

// const person = {
//   name: 'John',
//   age: 30,
//   city: 'Madrid',
// };

// for (let key in person) {
//   console.log(`Key: ${key}, value: ${person[key]}`);
// }

// console.log(person.hasOwnProperty('lastName'));

// const value = null;

// const result = value ?? 20;

// console.log(result);

// let animalPrototype = {
//   type: 'animal',
//   greet() {
//     console.log(`Hello, my name is ${this.name}`);
//   },
// };

// let cat = Object.create(animalPrototype);
// cat.name = 'Cat Meow';

// let dog = Object.create(animalPrototype);
// dog.name = 'Dog Rex';

// console.log(cat.type);
// cat.greet();
// dog.greet();
// console.log();

// const person = {
//   name: 'John',
//   age: 30,
//   address: null,
// };

// console.log(Object.keys(person));
// console.log(Object.values(person));
// Object.keys(person).forEach((key) => console.log(`Key is ${key}, value is ${person[key]}`));
// console.log(Object.entries(person));

// const users = [
//   { name: 'Alice', age: 30 },
//   { name: 'Bob', age: 50 },
//   { name: 'Charlie', age: 60 },
// ];

// users.push({ name: 'Greg', age: 13 });
// console.log(users);

// // for (const user of users) {
// //   console.log(user.name);
// // }

// const filteredUsers = users.filter((user) => user.age >= 50);
// console.log(filteredUsers);

// const user = {
//   name: 'John',
//   age: 30,
//   email: 'test@gmail.com',
//   country: 'USD',
// };

// // const { name: userName, age, email, country } = user;

// // console.log(userName);

// function printUserData({ name, age, email }) {
//   console.log(`Name: ${name}, Age: ${age}, email: ${email}`);
// }

// printUserData({ name: 'Test', age: 10, email: 'TestEmail' });

// const users = [
//   { name: 'Alice', age: 30, email: 'test1gmail.com' },
//   { name: 'Bob', age: 20, email: 'test2gmail.com' },
//   { name: 'Charlie', age: 50, email: 'test3gmail.com' },
// ];

// for (const { name, email } of users) {
//   console.log(name);
//   console.log(email);
// }

// const numbers = [10, 20, 30, 40];

// const [first, second, third, fourth] = numbers;

// console.log(first);

// const obj1 = {
//   a: '123',
//   b: '456',
// };

// const obj2 = structuredClone(obj1);

// obj1.b = '789';

// console.log(obj1);

// function greet(anotherPersonName, anotherPersonLastName) {
//   console.log(`Hello ${anotherPersonName} ${anotherPersonLastName}, my name is ${this.name}`);
// }

// const person1 = { name: 'Alice' };
// const person2 = { name: 'Bob' };

// // call
// // greet.call(person2);

// //apply
// greet.apply(person2, ['FirstName', 'LastName']);

// // bind
// const greetPerson1 = greet.bind(person1);

// greetPerson1('Test', 'Test2');

// const myMap = new Map();
// myMap.set('key1', 'value1');

// console.log(myMap.keys().next());

// shop
// methods: addItem, printItem, printItems

const shop = {
  itemsList: [],
  addItem(itemName, itemPrice, itemId) {
    this.itemsList.push({ itemName, itemPrice, itemId });
    console.log(`Product ${itemName} was added`);
  },
  printOneItem(id) {
    const foundItem = this.itemsList.find((item) => item.itemId === id);
    if (foundItem) {
      console.log(`Product with ID ${id}:`);
      console.log(foundItem);
    }
    console.log(`There is no product with id ${id}`);
  },
  printAllItems() {
    console.log('All Products:');
    console.log(this.itemsList);
  },
};
shop.addItem('Apple', 10, 1);
shop.addItem('Orange', 20, 2);
shop.addItem('Banana', 30, 3);
shop.printOneItem(3);
shop.printOneItem(2);
shop.printAllItems();
shop.printOneItem(5);
