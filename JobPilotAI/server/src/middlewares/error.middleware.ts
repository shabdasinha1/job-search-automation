import ApiError from "../shared/core/ApiError";

const errorHandler = (err, req, res, next) => {
    // If it's not an ApiError, convert it
    if (!(err instanceof ApiError)) {
        err = new ApiError(
            500,
            err.message || "Internal Server Error"
        );
    }

    return res.status(err.statusCode).json({
        success: err.success,
        message: err.message,
    });
};

export default errorHandler;