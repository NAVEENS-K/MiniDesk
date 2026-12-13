const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());



const ticketRoutes = require("./routes/ticketRoutes");
// const errorHandler = require("./middleware/errorMiddleware");

app.use("/api/tickets", ticketRoutes);


app.get("/api/health", (req, res)=> {
    res.status(200).json({
        success: true,
        message: "Minidesk API is working",
        data: null,
        errors: null
    });
});

// app.use(errorHandler);

module.exports = app;