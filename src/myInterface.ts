'use strict';
interface Customer {
  readonly dbId: number;
  email: string;
  customerId: number;
  googleId?: string;
  //startTrial: () => string;
  startTrial(): string;
  getCoupon(couponname: string): string;
}

interface Customer {
  githubToken?: string;
}

interface MyAdmin extends Customer {
  role: 'admin' | 'user' | 'learner';
}
const hitesh: MyAdmin = {
  dbId: 22,
  email: 'z@z.com',
  customerId: 344,
  githubToken: '121213',
  role: 'learner',
  startTrial: () => {
    return 'trail started';
  },
  getCoupon: (name: string) => {
    return name;
  },
};
console.log(hitesh.getCoupon('zeyad'));

interface TakePhoto {
  cameraMode: string;
  filter: string;
  burst: number;
}
interface Story {
  createStory(): void;
}
class Instagram implements TakePhoto {
  constructor(
    public cameraMode: string,
    public filter: string,
    public burst: number,
  ) {}
}
class Youtube implements TakePhoto, Story {
  constructor(
    public cameraMode: string,
    public filter: string,
    public burst: number,
    public short: string,
  ) {}
  createStory(): void {
    console.log('Story Was Created');
  }
}
