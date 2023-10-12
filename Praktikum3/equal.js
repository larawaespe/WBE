function equal(object1, object2) {
    if (object1 === object2) {
        return true;
    }
    if (object1 == null || typeof object1 !== 'object' || object2 == null || typeof object2 !== 'object') {
        return false;
    }
    let keys1 = Object.keys(object1);
    let keys2 = Object.keys(object2);
    if (keys1.length !== keys2.length) {
        return false;
    }
    for (let key of keys1) {
        if (!keys2.includes(key) || object1[key] !== object2[key]) {
            return false;
        }
    }
    return true
}

module.exports = { equal }

console.log(equal(16, 16))
console.log(equal({ a: 1, b: 2 }, { c: 3, b: 2, a: 1 }))
console.log(equal("hi", "hi"))
console.log(equal({ a: {} }, { a: {} }))
console.log(equal({}, {}))
let emptyObj = {}
console.log(equal({ a: 1, b: 2 }, { b: 2, a: 1 }))
console.log(equal({ a: emptyObj }, { a: emptyObj }))
