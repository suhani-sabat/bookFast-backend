import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { Seat } from "../models/seat.model.js";

const bookSeat = asyncHandler(async (req, res) => {
  // 1. Unpack userId and seatId
  const { userId } = req.body;
  const { seatId } = req.params;
  
  //Atomically confirm booking only for the unexpired lock owner
  const updatedSeat = await Seat.findOneAndUpdate(
    {
      _id: seatId,
      status: "LOCKED",
      bookedBy: userId, 
      lockedUntil: { $gt: new Date() }
    },
    {
      $set: {
        status: "BOOKED",
        lockedUntil: null
      },
    },
    {
      returnDocument: "after", // Return the updated document instead of the old one
    },
  );

  if(!updatedSeat) throw new ApiError(409, "Seat lock expired, does not belong to you, or seat is already booked!")

  // 5. Reply
  return res
    .status(200)
    .json(new ApiResponse(200, updatedSeat, "Seat booked successfully!"));
});

const lockSeat = asyncHandler(async (req, res) => {
  const { userId } = req.body;
  const { seatId } = req.params;

  const lockDuration = 5 * 60 * 1000; // 5 minutes in milliseconds
  const lockedUntil = new Date(Date.now() + lockDuration);

  const lockedSeat = await Seat.findOneAndUpdate(
    {
      _id: seatId,
      $or: [
        { status: "AVAILABLE" },
        { status: "LOCKED", lockedUntil: { $lt: new Date() } },
      ],
    },
    {
      $set: {
        status: "LOCKED",
        bookedBy: userId,
        lockedUntil,
      },
    },
    {
      returnDocument: "after",
    }
  );

  if (!lockedSeat) {
    throw new ApiError(409, "Seat is currently locked or already booked!");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, lockedSeat, "Seat locked for 5 minutes!"));
});

export { bookSeat, lockSeat};
