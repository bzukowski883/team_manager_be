import calendarRouter from "./routes/calendar.js";
import * as Controllers from "./controllers/index.js"
import * as Services from "./services/index.js"
import * as Repositories from "./repositories/index.js"
import express from "express";
import http from "http"
import WebSocketService from "./services/WebSocketService.js"
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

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

//services
const CalendarServ = new Services.CalendarService(CalendarRepo, WSService)

//Controllers
const CalendarCont = new Controllers.CalendarController(CalendarServ)

// Middleware
app.use(cors());
app.use(express.json());

//Routes
app.use("/calendar", calendarRouter(CalendarCont));

// Start the server
const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});