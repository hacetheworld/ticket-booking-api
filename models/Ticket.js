import { Schema } from "mongoose";
import mongoose from "mongoose";

const ticketSchema = new mongoose.Schema(
  {
    userId: String,
    seatId: Schema.Types.ObjectId,
    status: {
      type: String,
      enum: ["active", "cancelled"],
      default: "available",
    },
  },
  { timestamps: true, collection: "Ticket" },
);

export const Ticket = mongoose.model("Ticket", ticketSchema);
