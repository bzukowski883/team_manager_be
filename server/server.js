import calendarRouter from "./routes/calendar.js";
import messageBrdRouter from "./routes/messageBrd.js"
import authRouter from "./routes/auth.js"
import * as Controllers from "./controllers/index.js"
import * as Services from "./services/index.js"
import * as Repositories from "./repositories/index.js"
import express from "express";
import http from "http"
import WebSocketService from "./services/WebSocketService.js"
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import { AuthMiddleware } from "./middleware/auth.js";

dotenv.config();

const app = express();
const server = http.createServer(app);
const WSService = new WebSocketService(server);

// Connect to MongoDB
await mongoose
  .connect("mongodb://root:password@mongo:27017/team_manager?authSource=admin")
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));

const db = mongoose.connection.db

// Define a schema and model
const User = mongoose.model(
  "User",
  new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true }
  })
);

//repositories
const CalendarRepo = new Repositories.CalendarRepository(db)
const AuthRepo = new Repositories.AuthRepository(db)
const MessageBrdRepo = new Repositories.MessagesRepository(db)
const ChannelsRepo = new Repositories.ChannelsRepository(db)

//services
const MessageBrdServ = new Services.MessagesService(MessageBrdRepo, ChannelsRepo, WSService)
const CalendarServ = new Services.CalendarService(CalendarRepo, MessageBrdServ, WSService)
const AuthServ = new Services.AuthService(AuthRepo)

//Controllers
const CalendarCont = new Controllers.CalendarController(CalendarServ)
const MessageBrdCont = new Controllers.MessagesController(MessageBrdServ)
const AuthCont = new Controllers.AuthController(AuthServ)

// Middleware
app.use(cors());
app.use(express.json());
const AuthMiddle = new AuthMiddleware(AuthServ)

//Insecure Routes
app.use("/auth", authRouter(AuthCont))

//security middleware
app.use(AuthMiddle.authenticate.bind(AuthMiddle))

//Secure Routes
app.use("/calendar", calendarRouter(CalendarCont));
app.use("/messages", messageBrdRouter(MessageBrdCont));

// Start the server
const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});