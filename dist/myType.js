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
export {};
//# sourceMappingURL=myType.js.map