import { Router } from "express";

export default function(MessageBrdController){
  const router = Router()

  router.post("/", MessageBrdController.getMessages);

  router.post("/read", MessageBrdController.getMessages);

  router.post("/channels", MessageBrdController.getChannels);

  router.post("/create", MessageBrdController.createMessage);

  router.post("/delete", MessageBrdController.deleteMessage);

  return router
}