class User {
    email;
    name;
    city = 'Egypt';
    constructor(email, name) {
        this.email = email;
        this.name = name;
    }
}
const hitesh = new User('z@z', 'zeyad');
//console.log(hitesh.name); //error because name is private
//another easy way for declaring classes
class MyUser {
    email;
    name;
    userId;
    _courseCount = 1;
    city = 'Egypt';
    constructor(email, name, userId) {
        this.email = email;
        this.name = name;
        this.userId = userId;
    }
    deleteToken() {
        console.log('token deleted');
    }
    get getAppleEmail() {
        return `apple${this.email}`;
    }
    get courseCount() {
        return this._courseCount;
    }
    set courseCount(courseNum) {
        if (courseNum <= 1) {
            throw new Error('Cours count should be more than 1');
        }
        this._courseCount = courseNum;
    }
}
class SubUser extends MyUser {
    email;
    name;
    userId;
    isFamily = true;
    constructor(email, name, userId) {
        super(email, name, userId);
        this.email = email;
        this.name = name;
        this.userId = userId;
    }
    changeCourseCount(courseNum) {
        this._courseCount = courseNum;
    }
}
export {};
//# sourceMappingURL=myClasses.js.map