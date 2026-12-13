import { Router } from "express";

export default function(CalendarController){
  const router = Router()

  router.post("/", CalendarController.getEvents);

  router.post("/create", CalendarController.createEvent)

  router.post("/update", CalendarController.updateEvent)

  router.post("/delete", CalendarController.deleteEvent)

  return router
}