const Ticket = require("../models/Ticket");

const createTicket = async (ticketData) =>{
    const ticket = await Ticket.create(ticketData);

    return ticket;
};

const getAllTickets = async (filters) => {
    const query = {};

    if(filters.search){
        const escapedSearch = filters.search.replace(
            /[.*+?^${}()[\]\\]/g,
            "\\$&"
        );

        query.title = {
            $regex: escapedSearch,
            $options: "i"
        };
    }
    if(filters.status){
        query.status = filters.status;
    }

    if(filters.priority){
        query.priority = filters.priority;
    }

    const tickets = await Ticket.find(query).sort({
        createdAt: -1
    });
    return tickets;
};

const getTicketById = async(ticketId) => {
    const ticket = await Ticket.findById(ticketId);

    return ticket;
}

const updateTicket = async (ticketId, updateData) => {
    const allowedFields = ["title", "description", "priority", "status"];

    const filteredData = {};

    allowedFields.forEach((field) => {
        if(updateData[field] !== undefined){
            filteredData[field] = updateData[field];
        }
    });

    const updatedTicket = await Ticket.findByIdAndUpdate(ticketId, filteredData, {new: true, runValidators: true});
    return updatedTicket;
}

const deleteTicket = async(ticketId) =>{
    const deletedTicket = await Ticket.findByIdAndDelete(ticketId);
    return deletedTicket;
};

const getTicketStats = async() => {
    const [
        totalTickets,
        openTickets, 
        inProgressTickets,
        resolvedTickets,
        lowPriorityTickets,
        mediumPriorityTickets,
        highPriorityTickets,
        recentTickets
    ] = await Promise.all([
        Ticket.countDocuments(),
        Ticket.countDocuments({ status: "OPEN" }),
        Ticket.countDocuments({ status: "IN_PROGRESS" }),
        Ticket.countDocuments({ status: "RESOLVED" }),

        Ticket.countDocuments({ priority: "LOW"}),
        Ticket.countDocuments({ priority: "MEDIUM"}),
        Ticket.countDocuments({ priority:  "HIGH" }),
        Ticket.find().sort({ createdAt: -1}).limit(5)
    ]);

    return {
        totalTickets,
        openTickets,
        inProgressTickets,
        resolvedTickets,
        lowPriorityTickets,
        mediumPriorityTickets,
        highPriorityTickets,
        recentTickets
    };
} 

module.exports = {
    createTicket,
    getAllTickets,
    getTicketById,
    updateTicket,
    deleteTicket,
    getTicketStats
};