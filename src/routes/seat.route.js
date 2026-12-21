import {Router} from 'express';
import { bookSeat,lockSeat } from '../controllers/seat.controller.js';
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router();

router.route("/:seatId/lock").post(verifyJWT, lockSeat);
router.route('/:seatId/book').post(verifyJWT, bookSeat)

export default router