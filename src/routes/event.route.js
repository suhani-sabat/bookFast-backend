import { Router } from "express";
import {
  createEvent,
  getAllEvents,
  getEventSeats,
  deleteEvent,
} from "../controllers/event.controller.js";
import { verifyJWT, verifyRole } from "../middlewares/auth.middleware.js";

const router = Router();

router
  .route("/")
  .post(verifyJWT, verifyRole("ADMIN"), createEvent)
  .get(getAllEvents);

router.route("/:eventId/seats").get(getEventSeats);
router.route("/:eventId").delete(verifyJWT, verifyRole("ADMIN"), deleteEvent);

export default router;