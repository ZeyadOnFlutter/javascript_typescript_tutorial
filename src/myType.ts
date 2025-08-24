const User = {
  name: 'zeyad',
  email: 'zeyad@gmail.com',
  isActive: true,
};
type cuUser = {
  registredUser: {
    name: string;
    isActive: boolean;
  };
};
function createUser(user: { name: string; isActive: boolean }): void {}
function createUser2({ name, isActive }: { name: string; isActive: boolean }): void {}
function createUser3({ registredUser }: cuUser): void {}
createUser2(User);
createUser(User);

function createCourse(): { name: string; price: number } {
  return {
    name: 'zeyad',
    price: 180,
  };
}
createCourse();

type User = {
  name: string;
  email: string;
  isActive: boolean;
};

function createTypeUser(user: User): User {
  return user;
}
let currentUser = { name: '', email: '', isActive: true, isPaid: false };
createTypeUser({ name: '', email: '', isActive: true });
//createTypeUser({ name: '', email: '', isActive: true, isPaid: false }); //❌ erro
createTypeUser(currentUser);

class MyUser {
  name: string;
  email: string;
  constructor(name: string, email: string) {
    this.name = name;
    this.email = email;
  }
}

function createMyUser(myuser: MyUser): MyUser {
  return new MyUser('zeyad', 'z@gmail.com');
}

type CustomUser = {
  readonly _id: string; //like final in dart is immutable
  name: string;
  email: string;
  isActive: boolean;
  creditCardDetials?: number; //optional
};

let myUser: CustomUser = {
  _id: '1234',
  name: 'z',
  email: 'z@z.com',
  isActive: false,
};
//myUser._id = '333'; //error because _id is readonly

console.log(myUser);

type CardNumber = {
  cardnumber: string;
};
type CardDate = {
  cardDate: string;
};
type carDetails = CardNumber &
  CardDate & {
    cvv: string;
  };
