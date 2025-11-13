import express from 'express'
import dotenv  from "dotenv"
import mongoose from 'mongoose';
import userRouter from './Router/userRoutes.js';
import cors from 'cors'
dotenv.config();
const app = express()

// middle ware
app.use(express.json()); 
app.use(cors())

// Routing
app.use('/user',  userRouter)

// Mongodb connection
mongoose.connect(process.env.MONGODB_URL, 
    { useNewUrlParser: true ,
         useUnifiedTopology: true
        })
.then(() => {
    console.log("Mongodb is connected")
}).catch((error) => {
    console.log("Mongodb is not connected" , error)
})

// App listening 
app.listen('4001', () => {
    console.log("Server is running on this port no 4001")
})