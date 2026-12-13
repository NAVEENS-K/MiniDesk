const errorHandler = (err, req, res, next) => {
    let statusCode = err.statusCode || 500;
    let message = err.message || "Internal server error..??";
    let errors= err.errors || null;
    if(err instanceof SyntaxError && err.status === 400 && "body" in err){
        statusCode = 400;
        message = "Invalid JSON request";
    }
    else if(err.name === "ValidationError"){

        statusCode = 400;
        message = "Validation failed";

        errors = Object.values(err.errors).map(
            (error) => error.message          
        );
    }

    else if(err.name === "CastError"){
        statusCode = 400;
        message = "Invalid resource ID";
    }

    else if(err.code === 11000){
        statusCode = 409;
        message = "Duplicate value already exists";
    }

   else if(statusCode === 500 && process.env.NODE_ENV === "production"){
        message = "Internal server error";
    }

    console.error(err);

    res.status(statusCode).json({
        success: false,
        message,
        data: null,
        errors
    });
};

module.exports = errorHandler;