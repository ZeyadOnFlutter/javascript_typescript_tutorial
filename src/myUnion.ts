let score: number | string = 33;

score = '55';

type LoggedUser = {
  name: string;
  id: number;
};
type Admin = {
  username: string;
  id: number;
};
let zeyad: LoggedUser | Admin = { name: 'zeyad', id: 334 };

zeyad = { username: 'z', id: 334 };

function getDbId(id: number | string) {
  console.log(`Db id is: ${id}`);
  if (typeof id === 'string') id.toLowerCase();
  else id.toFixed();
}

const data: (number | string)[] = [1, 2, 3, '4'];

let pi: 3.14 = 3.14;

let seatAllotment: 'aisle' | 'middle' | 'window';
