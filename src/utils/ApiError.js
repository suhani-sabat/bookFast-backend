class ApiError extends Error{
    constructor(
        statusCode,
        message= "Something went wrong",
        errors = [],
        stack = ""
    ){
        super(message) // calls the parent Error class constructor to set the message property
        this.statusCode = statusCode
        this.data = null
        this.message = message
        this.success = false
        this.errors = errors

        if(stack){
            this.stack = stack
        }else{
            Error.captureStackTrace(this, this.constructor)
        }
    }
}

export {ApiError}


/*
  ApiError Notes (Standardized Error Blueprint)
  ---------------------------------------------
  - Purpose: Keeps all API errors in one uniform JSON shape for the frontend.
  - extends Error: Initially we have a builtin Error class which only contains a message and stack trace.
  - super(message): calls the parent Error class constructor to set the message property
  - statusCode: HTTP status to return (e.g., 400, 404, 500).
  - data = null: No valid payload exists when a request fails.
  - success = false: Consistent flag so frontend always knows the request failed.
  - errors = []: Holds multiple specific error details (e.g., validation errors, password failed).
  - Error.captureStackTrace(this, this.constructor): Tracks the exact line where
    the error was thrown while hiding this constructor's internal lines.
*/