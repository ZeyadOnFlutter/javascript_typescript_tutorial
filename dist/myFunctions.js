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
export {};
//# sourceMappingURL=myFunctions.js.map