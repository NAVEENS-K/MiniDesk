const mongoose = require("mongoose");
const ApiError = require("../utils/ApiError");

const validateObjectId = (req, res, next) =>{
    const { id } = req.params;
    
    if(!mongoose.isValidObjectId(id)){
        return next(new ApiError(400, "invalid ticket ID...!!!"));
    }

    next();
};

module.exports = validateObjectId;