// log in debug request properties:
const generic_middleware = function (req, res, next) {
    console.log('Hey there! This is a generic middleware logging the request method and path.');
    console.log(`Method: ${req.method}, Path: ${req.path}`);
    next()
}

module.exports = {generic_middleware};