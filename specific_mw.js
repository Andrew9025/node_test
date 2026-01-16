// log in debug request properties:
const specific_middleware = function (req, res, next) {
    console.log('Hey there! This is a specific middleware!');
    next()
}

module.exports = {specific_middleware};