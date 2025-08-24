//const user: (string | number)[] = ['hc'];
let tuser: [string, number, boolean];
tuser = ['hc', 131, true];

let rgb: [number, number, number] = [255, 123, 112];

type Muser = [number, string];

const newUser: Muser = [112, 'z@z'];

newUser[1] = 'hc.com'; //no error
//newUser.push(true); //error
