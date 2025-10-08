import express from "express";
import { createBooking, getBookings, getOccupiedSeats } from "../controller/bookingController.js";


const bookingRouter = express.Router();

bookingRouter.get("/", getBookings);
bookingRouter.post("/create", createBooking);
bookingRouter.get("/occupied/:showId", getOccupiedSeats);



export default bookingRouter;