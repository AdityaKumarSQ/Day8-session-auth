const express = require("express");
const sessionConfig=require("./config/session.config");
const router= require("./routes/index");
const errorHandler =require("./middleware/error.middleware");
const app = express();

// Body parsing middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(sessionConfig);//session config
// Health check route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Server is Running Good"
    });
});

app.use("/api",router);

app.use(errorHandler);

// 404 middleware
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

module.exports = app;