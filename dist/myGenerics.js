const score = [];
const names = [];
function identityOne(val) {
    return val;
}
function identityTwo(val) {
    return val;
}
function identityThree(val) {
    return val;
}
//identityThree(true);
function identityFour(val) {
    return val;
}
identityFour({ brand: 'aqua', type: 3 });
function getSearchProducts(products, defaultValue) {
    return products[3] ?? defaultValue;
}
const getMoreSearchProducts = (products, defaultValue) => products[3] ?? defaultValue;
function anotherFunction(valOne, valTwo) {
    return {
        valOne,
        valTwo,
    };
}
const database = { connection: 'strong', password: '*****', username: 'zeyad' };
anotherFunction(database, '');
export {};
//# sourceMappingURL=myGenerics.js.map