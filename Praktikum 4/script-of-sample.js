
function scriptOfSample(zeichen, scripts) {
    let unicode = zeichen.charCodeAt(0)
    for (let script of scripts) {
        for (let range of script.ranges) {
            if (unicode >= range[0] && unicode <= range[1]) {
                return script.name
            }
        }
    }
    return "unknown"
}

module.exports = { scriptOfSample }
