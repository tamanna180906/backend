require("node:dns").setServers(["1.1.1.1", "8.8.8.8"])
const express = require("express")
const mongoose = require("mongoose")
require('dotenv').config()
const dbConnection = require("./config/dbConnection")
const authRoute = require("./routes/authRoute")
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");
const { rateLimit } = require('express-rate-limit')
const limiter = require("./utils/allLimiter")
const app = express()
app.use(express.json())


dbConnection()

app.use("/swaggerRoute", 
    swaggerUi.serve, 
    swaggerUi.setup(swaggerSpec)
);

app.use(limiter)



app.use("/api/v1/auth", authRoute)



app.listen(8080, () => {
    console.log("server is runing");
})





// mongodb+srv://backend2601:projecttow@cluster0.2fdaen9.mongodb.net/backend2601?appName=Cluster0


