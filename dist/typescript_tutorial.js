//variable declaration
let user = {
    name: 'zeyad',
    age: 10,
};
console.log(user);
let greetings = 'Hello World';
let mynum = 6;
console.log(greetings);
//number
let userId = 334455.3;
userId.toFixed();
//better practice
let userId2 = 334455.3;
userId2.toFixed();
//boolean
let isLoggedIn = false;
console.log(isLoggedIn);
//any
let hero;
function getHero() {
    return 'thor';
}
hero = getHero();
//functions
function addTwo(num) {
    return num + 2;
}
function getUpper(val) {
    return val.toUpperCase();
}
function signup(name, email, isPaid) { }
let loginUser = (name, email, isPaid = true) => true;
addTwo(5);
getUpper('zeyad');
signup('zeyad', 'zeyad', true);
loginUser('h', 'h@h.com');
function getValue(myVal) {
    if (myVal > 5) {
        return true;
    }
    return '200 Ok';
}
const heros = ['thor', 'ironman', 'spiderman'];
console.log(heros.map((hero) => `hero is ${hero}`).join('\n'));
function consoleError(errmesg) {
    console.log(errmesg);
}
function handleError(errmesg) {
    throw new Error(errmesg);
}
const User = {
    name: 'zeyad',
    email: 'zeyad@gmail.com',
    isActive: true,
};
function createUser(user) { }
function createUser2({ name, isActive }) { }
function createUser3({ registredUser }) { }
createUser2(User);
createUser(User);
function createCourse() {
    return {
        name: 'zeyad',
        price: 180,
    };
}
createCourse();
function createTypeUser(user) {
    return user;
}
let currentUser = { name: '', email: '', isActive: true, isPaid: false };
createTypeUser({ name: '', email: '', isActive: true });
//createTypeUser({ name: '', email: '', isActive: true, isPaid: false }); //❌ erro
createTypeUser(currentUser);
class MyUser {
    name;
    email;
    constructor(name, email) {
        this.name = name;
        this.email = email;
    }
}
function createMyUser(myuser) {
    return new MyUser('zeyad', 'z@gmail.com');
}
let myUser = {
    _id: '1234',
    name: 'z',
    email: 'z@z.com',
    isActive: false,
};
//myUser._id = '333'; //error because _id is readonly
console.log(myUser);
const superHeros = [];
//or
const mysuperHeros = [];
const MLModels = [];
let score = 33;
score = '55';
let zeyad = { name: 'zeyad', id: 334 };
zeyad = { username: 'z', id: 334 };
function getDbId(id) {
    console.log(`Db id is: ${id}`);
    if (typeof id === 'string')
        id.toLowerCase();
    else
        id.toFixed();
}
const data = [1, 2, 3, '4'];
let pi = 3.14;
let seatAllotment;
//tuples
//const user: (string | number)[] = ['hc'];
let tuser;
tuser = ['hc', 131, true];
let rgb = [255, 123, 112];
const newUser = [112, 'z@z'];
newUser[1] = 'hc.com';
export {};
//# sourceMappingURL=typescript_tutorial.js.map