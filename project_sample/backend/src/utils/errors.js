class BadRequestError extends Error{
    constructor (message){
        this.status = 400;
        this.name = "Bad Request Error"
    }
}

class UnauthorizedError extends Error{
    constructor (message){
        this.status = 401;
        this.name = "Unauthorized Error"
    }
}

class ForbiddenError extends Error{
    constructor (message){
        this.status = 403;
        this.name = "Forbidden Error"
    }
}

class NotFoundError extends Error{
    constructor (message){
        this.status = 404;
        this.name = "Not Found Error"
    }
}

class InternalServerError extends Error{
    constructor (message){
        this.status = 500;
        this.name = "Internal Server Error"
    }
}

export {
    BadRequestError, UnauthorizedError, ForbiddenError, NotFoundError, InternalServerError
}