 import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { dbConnection } from "./database/dbConnection.js";

import reservationRouter from './routes/reservationRouter.js';




const app = express();

app.use(express.json()); // convert string to json
app.use(express.urlencoded({extended:true})); // convert multipart form data to json and use to fatch data from frontend

dotenv.config({path: "./config/config.env"});

app.use(cors());

app.use("/api/v1/reservation", reservationRouter);





dbConnection();



// app.use(errorMiddleware)
export default app;