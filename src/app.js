import express from 'express';
import cookieParser from 'cookie-parser';
import { errorHandler } from './middlewares/error.middleware.js';

const app = express();
app.use(cookieParser());

//converts raw data into readable js object
app.use(express.json({limit: "16kb"}))
app.use(express.urlencoded({extended: true, limit: "16kb"}))
app.use(express.static("public"))

//import routes
import eventRouter from './routes/event.route.js';
import seatRouter from './routes/seat.route.js';
import userRouter from "./routes/user.route.js";

app.use("/api/v1/events", eventRouter);
app.use("/api/v1/seats", seatRouter)
app.use("/api/v1/users", userRouter);
app.use(errorHandler);

export { app };