class TakePhoto {
    camerMode;
    filter;
    constructor(camerMode, filter) {
        this.camerMode = camerMode;
        this.filter = filter;
    }
    getReelTime() {
        //some complex calculation
        return 8;
    }
}
class Instagram extends TakePhoto {
    cameraMode;
    filter;
    burst;
    constructor(cameraMode, filter, burst) {
        super(cameraMode, filter);
        this.cameraMode = cameraMode;
        this.filter = filter;
        this.burst = burst;
    }
    getSepia() {
        console.log('Get Sepia');
    }
}
const hc = new Instagram('test', 'test', 5);
hc.getReelTime();
export {};
//# sourceMappingURL=myAbstract.js.map