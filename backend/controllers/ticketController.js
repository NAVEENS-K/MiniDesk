const ticketService = require("../services/ticketService");
const ApiError = require("../utils/ApiError")
const mongoose = require("mongoose");

const createTicket = async (req, res, next) => {
    try {
        const ticket = await ticketService.createTicket(req.body);

        res.status(201).json({
            success: true,
            message: "Ticket created successfully",
            data: ticket,
            errors: null
        });

    }catch(error){
        next(error);
    }
};

const getAllTickets = async (req, res, next) =>{
    try{
        const tickets = await ticketService.getAllTickets(req.query);

        res.status(200).json({
            success: true,
            message: "Tickets retrived successfully",
            data: tickets,
            errors: null
        })
    } catch(error){
        next(error);
    }
};

const getTicketById = async (req, res, next)=> {
    try {
        const { id } = req.params;

        if(!mongoose.isValidObjectId(id)){
            throw new ApiError(400, "Invalid ticket ID...!!!");
        };

        const ticket = await ticketService.getTicketById(id);

        if(!ticket){
            throw new ApiError(404, "ticket Not found...???");
        }
            res.status(200).json({
            success: true,
            message: "Ticket retrived successfully",
            data: ticket,
            errors: null
        })
    } catch(error){
        next(error);
    }
};

const updateTicket = async (req, res, next) =>{
    try{
        const { id } = req.params;

        if(!mongoose.isValidObjectId(id)){
            throw new ApiError(400, "Invalid ticket ID...!!!");
        };

        const updatedTicket = await ticketService.updateTicket(id, req.body);

        if(!updatedTicket){
            throw new ApiError(404, "ticket Not found...???");
        }

        res.status(200).json({
            success: true,
            message: "ticket is updated successfully",
            data: updatedTicket,
            errors: null
        });
}catch(error){
    next(error);
}
};

const deleteTicket = async (req, res, next) =>{
    try{
        const { id } = req.params;

        if(!mongoose.isValidObjectId(id)){
            throw new ApiError(400, "Invalid ticket ID...!!!");
        };
    
        const deletedTicket = await ticketService.deleteTicket(id);

            if(!deletedTicket){
                throw new ApiError(404, "ticket Not found...???");
        }
            res.status(200).json({
            success: true,
            message: "ticket is deleted successfully",
            data: deletedTicket,
            errors: null
        });
    } catch(error){
        next(error);
    }
}

const getTicketStats = async (req, res, next) => {
    try {
        const stats = await ticketService.getTicketStats();

        res.status(200).json({
            success: true,
            message: "Ticket statistics retrivied successfully",
            data: stats,
            errors: null
        });

    }catch(error){
        next(error);
    }
};

module.exports = {
    createTicket,
    getAllTickets,
    getTicketById,
    updateTicket,
    deleteTicket,
    getTicketStats
};