import express from "express";
import {
  createTicket,
  getTicket,
  deleteTicket,
} from "../controllers/ticket.controller.js";

const router = express.Router();

router.post("", createTicket);
router.get("", getTicket);
router.delete("/:id", deleteTicket);

export default router;
