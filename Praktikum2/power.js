function power(base, exponent) {
    assert(Number.isInteger(base), "Invalid Input for base")
    assert(Number.isInteger(exponent), "Invalid Input for exponent")
    assert(base >= 0, "Base must be positive number")
    assert(exponent >= 0, "Exponent must be positive number")
    if (exponent === 0) {
        return 1
    }
    if (exponent % 2 === 0) {
        return power(base, exponent / 2) ** 2
    } else {
        return base * power(base, exponent - 1)
    }
}

function assert(condition, message) {
    if (!condition) throw new Error(message || "Assertion failed")
}

module.exports = { power }