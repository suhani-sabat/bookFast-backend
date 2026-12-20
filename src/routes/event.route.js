import {Router} from 'express';
import {createEvent, getAllEvents, getEventSeats} from '../controllers/event.controller.js'

const router = Router();

router.route('/').post(createEvent).get(getAllEvents);
router.route('/:eventId/seats').get(getEventSeats)

export default router;