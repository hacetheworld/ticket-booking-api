import mongoose from "mongoose";

const seatSchema = new mongoose.Schema(
  {
    seatNumber: Number,
    status: {
      type: String,
      enum: ["available", "booked"],
      default: "available",
    },
  },
  { timestamps: true, collection: "Seat" },
);

export const Seat = mongoose.model("Seat", seatSchema);
