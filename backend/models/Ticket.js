const mongoose = require("mongoose");

const ticketSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Ticket title is required"],
        trim: true,
        minlength: [3, "Title must conatin at least 3 charcters"],
        maxLength: [100, "Title cannot exceed 100 chaaracters"]
    },
    description: {
        type: String,
        required: [true, "Ticket description is required"],
        trim: true,
        minlength: [10, "Description must conatin at least 10 characters"]
    },

    priority:{
        type: String,
        enum: ["LOW", "MEDIUM", "HIGH"],
        default: "LOW"
    },
    status: {
        type: String,
        enum: ["OPEN", "IN_PROGRESS", "RESOLVED"],
        default: "OPEN"
    },

},
{
    timestamps: true
});

const Ticket = mongoose.model("Ticket", ticketSchema);

module.exports = Ticket;