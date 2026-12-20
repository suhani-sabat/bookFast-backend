import {Router} from 'express';
import { bookSeat,lockSeat } from '../controllers/seat.controller.js';

const router = Router();

router.route("/:seatId/lock").post(lockSeat);
router.route('/:seatId/book').post(bookSeat)

export default router