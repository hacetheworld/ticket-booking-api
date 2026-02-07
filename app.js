import {} from "dotenv/config";

import express from "express";
import TicketRoute from "./routes/ticket.route.js";
import SeatRoute from "./routes/seat.route.js";
import "./db/db.js";

const app = express();

app.use(express.json());

app.use("/health", (req, res) => {
  return res.json({ Health: "Ok" });
});

app.use("/api/tickets", TicketRoute);
app.use("/api/seats", SeatRoute);

app.listen(5000, () => {
  console.log("Applicayion is running on the 5000");
});
