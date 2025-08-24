function addTwo(num: number): number {
  return num + 2;
}

function getUpper(val: string): string {
  return val.toUpperCase();
}

function signup(name: string, email: string, isPaid: boolean) {}

let loginUser = (name: string, email: string, isPaid: boolean = true): boolean => true;
addTwo(5);
getUpper('zeyad');
signup('zeyad', 'zeyad', true);
loginUser('h', 'h@h.com');

function getValue(myVal: number): boolean | string {
  if (myVal > 5) {
    return true;
  }
  return '200 Ok';
}

const heros: string[] = ['thor', 'ironman', 'spiderman'];

console.log(heros.map((hero): string => `hero is ${hero}`).join('\n'));

function consoleError(errmesg: string): void {
  console.log(errmesg);
}

function handleError(errmesg: string): never {
  throw new Error(errmesg);
}
