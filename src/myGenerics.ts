const score: Array<number> = [];

const names: Array<string> = [];

function identityOne(val: boolean | number): boolean | number {
  return val;
}

function identityTwo(val: any): any {
  return val;
}

function identityThree<Type>(val: Type): Type {
  return val;
}

//identityThree(true);

function identityFour<T>(val: T): T {
  return val;
}

interface Bottle {
  brand: string;
  type: number;
}

identityFour<Bottle>({ brand: 'aqua', type: 3 });

function getSearchProducts<T>(products: T[], defaultValue: T): T {
  return products[3] ?? defaultValue;
}
getSearchProducts([5], 5);
const getMoreSearchProducts = <T>(products: T[], defaultValue: T): T => products[3] ?? defaultValue;

interface DataBase {
  connection: string;
  username: string;
  password: string;
}

function anotherFunction<T, K extends keyof T>(valOne: T, valTwo: K): T[K] {
  return valOne[valTwo];
}
let database = { connection: 'strong', password: '*****', username: 'zeyad' };

anotherFunction(database, 'connection');

interface Quiz {
  name: string;
  type: string;
}
interface Course {
  name: string;
  author: string;
  subject: string;
}
class Sellable<T> {
  public cart: T[] = [];

  addToCart(product: T) {
    this.cart.push(product);
  }
}
