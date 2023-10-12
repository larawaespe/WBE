function factorial(n) {
    let result = 1;
    let i = 2;
    if (typeof n === "bigint") {
        result = BigInt(result)
        i = BigInt(i)
    }

    for (i; i <= n; i++) {
        result *= i;
    }

    return result;
}

module.exports = { factorial }

console.log(factorial(10))
console.log(factorial(50n))