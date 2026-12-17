const asyncHandler = (myController) => {
    return (req, res, next) => {
        Promise.resolve(myController(req, res, next))
        .catch((err) => next(err))
    }
}

export {asyncHandler}