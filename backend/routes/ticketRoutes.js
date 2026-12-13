const express = require("express");

const router = express.Router();

const ticketController = require("../controllers/ticketController");
const validateObjectId = require("../middleware/validateObjectId");
const validateTicket = require("../middleware/validateTicket");

router.get("/stats", ticketController.getTicketStats);

router.post("/", validateTicket,ticketController.createTicket);

router.get("/", ticketController.getAllTickets);


router.get("/:id", validateObjectId, ticketController.getTicketById);

router.put("/:id", validateObjectId, validateTicket, ticketController.updateTicket);

router.delete("/:id",validateObjectId, ticketController.deleteTicket);


module.exports = router;