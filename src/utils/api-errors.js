class ApiError extends Error{
    constructor(
        statusCode,
        message = "Something went wrong",
        error = [],
        stack = "",
        isOperational = true
    ){
        super(message)
        this.statusCode = statusCode
        this.error = error
        this.stack = stack
        this.isOperational = isOperational
        this.data = null
        this.success = false

        if(stack) {
            this.stack = stack
        }else{
            Error.captureStackTrace(this, this.constructor)
        }
    }
}


export { ApiError };
export default ApiError;