const ApiError = require("../utils/ApiError");

const validateTicket = (req, res, next) => {
    const { title, description, priority, status} = req.body || {};

    const errors = [];

    if(!title || typeof title !== "string" || title.trim().length < 3){
        errors.push("Title must contain at least 3 characters");
    }

    if(!description || typeof description !== "string" || description.trim().length < 10){
        errors.push("description must contain at least 10 characters");
    }

    if(priority !== undefined && !["LOW", "MEDIUM", "HIGH"].includes(priority)){
        errors.push("Priority must be in LOW, MEDIUM or HIGH");
    }

    if(status !== undefined && !["OPEN", "IN_PROGRESS", "RESOLVED"].includes(status)){
        errors.push("Status must be OPEN, IN_PROGRESS or RESOLVED");
    }

    if(errors.length >0){
        throw new ApiError(400, "Ticket validation failed", errors);
    }
    next();
};

module.exports = validateTicket;