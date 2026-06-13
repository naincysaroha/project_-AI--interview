//safety net for the program, if any error occurs in the program, 
// it will be caught by this middleware and sent to the client as a response
const notFound = (req, res, next) => {
    const error = new Error(`Not Found - ${req.originalUrl}`);
    res.status(404);
    next(error);
}


//2nd middleware to handle errors, it will be called by the first middleware if any error occurs in the program,
//  it will send the error message and stack trace to the client as a response
const errorHandler = (err, req, res, next) => {
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    res.status(statusCode);
    res.json({
        message: err.message,
        stack: process.env.NODE_ENV === 'production' ? null : err.stack,//error stack will only be sent in development mode, in production mode it will be null for security reasons
    });
}
export { notFound, errorHandler };