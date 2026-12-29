import { ApiError } from "../utils/ApiError.js";
import { Event } from "../models/event.model.js";
import { User } from "../models/user.model.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import {Seat} from "../models/seat.model.js"

const createEvent = asyncHandler(async (req, res) => {
  //get information
  const { title, description, venue, date, time, ticketPrice, totalSeats } = req.body;

  //validate
  if ([title, description, venue, date, time].some((field) => !field || String(field).trim() === "")) {
  throw new ApiError(400, "All text fields are required");
  }

  if (ticketPrice === undefined || totalSeats === undefined || ticketPrice < 0 || totalSeats <= 0) {
    throw new ApiError(400, "ticketPrice must be >= 0 and totalSeats must be > 0");
  }

  //create event
  const event = await Event.create({
    title,
    description,
    date,
    time,
    venue,
    ticketPrice,
    totalSeats,
  });

  //create seats
  const seats = [];
  for (let i = 1; i <= totalSeats; i++) {
    seats.push({
      event: event._id,
      seatNumber: `A${i}`,
      category: "silver",
    });
  }
  await Seat.insertMany(seats);

  //send response
  return res
    .status(201)
    .json(
      new ApiResponse(
        201,
        { event, seatsCreated: seats.length },
        "Event created successfully"
      )
    );
});


const getAllEvents = asyncHandler(async (req, res) => {
  const events = await Event.find({})

  return res
  .status(200)
  .json(
    new ApiResponse(200, events, "Events listed successfully!")
  )
}) 

const getEventSeats = asyncHandler(async (req, res) => {
  // 1. Grab the dynamic :eventId from the URL
  const { eventId } = req.params;

  // 2. Guard: make sure this event actually exists
  const event = await Event.findById(eventId);
  if (!event) {
    throw new ApiError(404, "Event not found");
  }

  // 3. Fetch all seats linked to this event
  const seats = await Seat.find({ event: eventId });

  // 4. Send the seats back
  return res
    .status(200)
    .json(
      new ApiResponse(200, seats, "Event seats fetched successfully!")
    );
})

const deleteEvent = asyncHandler(async (req, res) => {
  const { eventId } = req.params;

  const event = await Event.findByIdAndDelete(eventId);
  if (!event) {
    throw new ApiError(404, "Event not found");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, {}, "Event deleted successfully!"));
});




export { createEvent, getAllEvents, getEventSeats, deleteEvent };