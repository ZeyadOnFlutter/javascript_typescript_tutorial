'use strict';
let user = {
  name: 'zeyad',
  age: 10,
};

console.log(user);

let greetings: string = 'Hello World';
let mynum = 6;
console.log(greetings);

//number
let userId: number = 334455.3;
userId.toFixed();

//better practice
let userId2 = 334455.3;
userId2.toFixed();

//boolean
let isLoggedIn: boolean = false;
console.log(isLoggedIn);

//any
let hero: string;
function getHero() {
  return 'thor';
}
hero = getHero();
