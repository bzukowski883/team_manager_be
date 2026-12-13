import { Router } from "express";

export default function(AuthController){
  const router = Router()

  // GET /api/calendar/example
  router.post("/signup", AuthController.signup);

  router.post("/login", AuthController.login);

  router.post("/refresh", AuthController.refresh);

  return router
}