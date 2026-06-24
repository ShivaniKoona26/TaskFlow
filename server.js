require("dotenv").config();

const express = require("express");

const connectDB = require("./config/db");

const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(express.json());

const startServer = async () => {

    await connectDB();

    app.use("/api/users", userRoutes);

    app.listen(process.env.PORT, () => {

        console.log("Server Started");

    });

};

startServer();