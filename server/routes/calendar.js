import { Router } from "express";

export default function(CalendarController){
  const router = Router()

  // GET /api/calendar/example
  router.get("/example", CalendarController.getExampleTwo);

  router.get("/", CalendarController.getEvents);

  router.get("/:id", CalendarController.getEventById);

  router.post("/create", CalendarController.createEvent)

  router.post("/update", CalendarController.updateEvent)

  router.post("/delete", CalendarController.deleteEvent)

  return router
}