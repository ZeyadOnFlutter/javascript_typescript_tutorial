// use stric for catching common coding mistakes
'use strict';
// console print
console.log('Hello World');

//variable declaration
function variableDeclaration() {
  var a = 9;
  var xName = 'Zeyad';

  let b = 9;
  let yName = 'Zeyad';

  const z = 9;
  const zName = 'Zeyad';
}

//double quotes
console.log('Hello World "double quotes"');

//single quotes
console.log(`'Hello World "double quotes"'`);

//single quotes and double quotes with backtick
console.log(`'Hello World "double quotes"'`);
/******
   \' single quote
  \" double quote
  \\ backslash
  \n newline
  \t tab
  \r carrige return
  \b backspace feed
  \f form feed
  ******/

// add to array
var myArray = ['Hello', 'World'];

myArray.push(['Welcome', 'Home']);
myArray.concat();
console.log(myArray);

// join two arrays
var secondArray = ['Welcome', 'Home'];
myArray.concat(secondArray);
console.log(myArray);

//remove last from array
myArray.pop();
console.log(myArray);

// remove first from array
myArray.shift();
console.log(myArray);

// add beginig of array
myArray.unshift();
console.log(myArray);

// typeof tells you data type
console.log(typeof myArray);

//global and not global
function myglobal() {
  myglobal = 5;
}
function myNotGlobal() {
  var mynotglobal = 5;
}

// change array into string
console.log(JSON.stringify(myArray));
console.log(typeof JSON.stringify(myArray));

/*
 stric equality operator 
 3 === 3 true 
 3 === '3' false
 3 =='3' true 
 stric inequality operator
  3 !== 3
  3 != 3
 */

//object (map)
var myMap = {
  12: 'Ali',
  16: 'Ahmed',
  14: 'Mohamed',
  Zeyad: 23,
};
var playerNumber = 16;
var myvalue = myMap[playerNumber];
console.log(myvalue);
console.log(myMap.Zeyad);
myMap.abed = '30';
myMap['adel'] = '40';
console.log(myMap.adel);
delete myMap['adel'];
console.log(myMap.abed);
console.log(myMap.hasOwnProperty('Zeyad'));
console.log(myMap[20] || 'there is no such thing');

  //deep copy to object
  var copiedObject = JSON.parse(JSON.stringify(myMap));
  console.log(copiedObject);
  //random decimal
  function randomDecimal(){
    return Math.random();
  }
  console.log(randomDecimal());

  //random whole
async  function randomWhole(){
    return Math.floor(Math.random()*20);
  }
   console.log(randomWhole());

   //convert string to int
   function convertStringToInt(str){
      return parseInt(str);
   }
   console.log(convertStringToInt("56"));

   // convert binary string to int
   function convertBinaryStringToInt(str){
      return parseInt(str,2);
   }
   console.log(convertStringToInt("10011"));
   // const
   const  Math_Constants = {
    pi:3.14
   };
   //can be updated without freeze
  // Object.freeze(Math_Constants);
   Math_Constants.pi = 99;
   console.log(Math_Constants.pi);
   //error because object is freezed and cant be updated

   // arrow function
   const myFunc = (arr1,arr2) => arr1.concat(arr2);
   console.log(myFunc([1,5],[2,7,4]));
   //or
   const mySecFunc = (arr1,arr2)=> {
    return arr1.concat(arr2);
   };
   mySecFunc([1,5],[2,7,4]);
   console.log(mySecFunc([1,5],[2,7,4]));
   //or
   const myThirdFunc = function(arr1,arr2){
    return arr1.concat(arr2);
   };

   //higher arrow functions
   const realNumberArray = [4, 5.6, -9.8, 3.14, 42, 6, 8.34, -2];

  const squareList = (arr) => {
    const squaredIntegers = arr.filter(num => Number.isInteger(num) && num > 0).map(x => x * x);
    return squaredIntegers;
  };

  const squaredIntegers = squareList(realNumberArray);
  console.log(squaredIntegers);
  //function expression and deafult parameters
    const increment = (function() {
      return function increment(number, value = 1) {
        return number + value;
    };
  })();

console.log(increment(5, 2));
console.log(increment(5));
//rest operater
const sum = (function() {
  return function sum(...args) {
    return args.reduce((a, b) => a + b, 0);
  };
})();

console.log(sum(1, 2, 3, 4)); // 10
//spread operator
const arr1 = ['JAN', 'FEB', 'MAR', 'APR', 'MAY'];
let arr2;
(function() {
  arr2 = [...arr1]; // change this line
  arr1[0] = 'potato';
})();
console.log(arr2);
//destructing assigment
var voxel = {x: 3.6, y: 7.4, z: 6.54};

var x = voxel.x;   // x = 3.6
var y = voxel.y;   // y = 7.4
var z = voxel.z;   // z = 6.54

const { x: a, y: b, z: c } = voxel; // a = 3.6, b = 7.4, c = 6.54
let mylist = [1,2,3];
let [h,j] = mylist;
console.log(h);
const AVG_TEMPERATURES = {
  today: 77.5,
  tomorrow: 79
};

function getTempOfTmrw(avgTemperatures) {
  "use strict";
  // change code below this line
  const { tomorrow: tempOfTomorrow } = avgTemperatures;
  // change code above this line
  return tempOfTomorrow;
}

console.log(getTempOfTmrw(AVG_TEMPERATURES));
//destructing nested
const LOCAL_FORECAST = {
  today: { min: 72, max: 83 },
  tomorrow: { min: 73.3, max: 84.6 }
};

function getMaxOfTmrw(forecast) {
  "use strict";
  const { tomorrow : { max : maxOfTomorrow }} = forecast;
  return maxOfTomorrow;
}

console.log(getMaxOfTmrw(LOCAL_FORECAST));

//destructing in function
const stats = {
  max: 56.78,
  standard_deviation: 4.34,
  median: 34.54,
  mode: 23.87,
  min: -0.75,
  average: 35.85
};

const half = (function() {

  return function half({ max, min }) {
    return (max + min) / 2.0;
  };

})();

console.log(stats);
console.log(half(stats));

const person = {
  name: "Zodiac Hasbro",
  age: 56
};

// Template literal with multi-line and string interpolation
const greeting = `Hello, my name is ${person.name}!
I am ${person.age} years old.`;

console.log(greeting);

const createPerson = (name,age,gender) =>{
  return {
    name : name,
    age : age,
    gender : gender,
  };
};

console.log(createPerson("Zeyad",23,"male"));
//do this instead
const createSecondPerson = (name,age,gender) => ({name,age,gender});

console.log(createPerson("Zeyad",23,"male"));

const bicycle = {
 gear: 2,
 setGear(newGear) {
   "use strict";
   this.gear = newGear;
 }
};

bicycle.setGear(3);
console.log(bicycle.gear);

 function makeClass()  {
  class Vegetable {
    constructor(name) {
      this._name = name;
    }
    get myvegetable(){
      return this._name;
    }
    set myvegetable(newVegetable){
      this._name = newVegetable;
    }
  }
  return Vegetable;
}

const Vegetable = makeClass();
const carrot = new Vegetable('carrot');
console.log(carrot._name);

// main.js
import { add, subtract } from './utils.js';

console.log(add(5, 3));       // 8
console.log(subtract(5, 3));  // 2

export default function greet(name) {
  return `Hello, ${name}!`;
}
js
Copy
Edit
// main.js
import greet from './greet.js';

console.log(greet('Zeyad')); // Hello, Zeyad!

export default function multiply(a, b) {
  return a * b;
}

export const divide = (a, b) => a / b;
js
Copy
Edit
// main.js
import multiply, { divide } from './math.js';

console.log(multiply(4, 2)); // 8
console.log(divide(6, 2));   // 3

export const sayHi = () => "Hi!";
export const sayBye = () => "Bye!";

// index.js
export * from './helpers.js';

// main.js
import { sayHi, sayBye } from './index.js';

console.log(sayHi());  // Hi!
console.log(sayBye()); // Bye!

export const z = 1;
export const x = 2;
js
Copy
Edit
// main.js
import * as utils from './utils.js';

console.log(utils.a); // 1
console.log(utils.b); // 2

const getRaise = new Promise((resolve, reject) => {
  const gotRaise = true;

  if (gotRaise) {
    resolve("I got the raise");
  } else {
    reject("I didn't get the raise");
  }
});

getRaise
  .then(wasResolved => console.log(wasResolved))
  .catch(wasRejected => console.log(wasRejected));
