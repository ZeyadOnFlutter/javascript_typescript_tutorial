'use strict';
const hitesh = {
    dbId: 22,
    email: 'z@z.com',
    customerId: 344,
    githubToken: '121213',
    role: 'learner',
    startTrial: () => {
        return 'trail started';
    },
    getCoupon: (name) => {
        return name;
    },
};
console.log(hitesh.getCoupon('zeyad'));
class Instagram {
    cameraMode;
    filter;
    burst;
    constructor(cameraMode, filter, burst) {
        this.cameraMode = cameraMode;
        this.filter = filter;
        this.burst = burst;
    }
}
class Youtube {
    cameraMode;
    filter;
    burst;
    short;
    constructor(cameraMode, filter, burst, short) {
        this.cameraMode = cameraMode;
        this.filter = filter;
        this.burst = burst;
        this.short = short;
    }
    createStory() {
        console.log('Story Was Created');
    }
}
export {};
//# sourceMappingURL=myInterface.js.map