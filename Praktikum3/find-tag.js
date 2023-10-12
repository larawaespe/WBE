const tagRegex = /<[\w/]+>/;
function findTag(inputString) {
    let match = tagRegex.exec(inputString);
    if (match) {
        return match[0].slice(1, -1);
    }

}

module.exports = { findTag }

console.log(findTag("<header>Text</header"))
console.log(findTag("blabla <br> blabla"))
console.log(findTag("123245 </header> bla"))
console.log(findTag("123245 <hea der> bla"))
console.log(findTag("123245 <hea<der> bla"))
console.log(findTag("123245 <hea<der bla"))