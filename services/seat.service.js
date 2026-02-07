import { Seat } from "../models/Seat.js";

export const getSeatsService = async () => {
  // get all the seats that are avilable
  console.log("getseats service");

  const seats = await Seat.find({ status: "available" });
  return seats;
};
