import { Seat } from "../models/Seat.js";
import { Ticket } from "../models/Ticket.js";

export const createTicketService = async (ticket) => {
  // create the ticket in db
  const result = await Ticket.findOneAndUpdate(
    { seatId: ticket.seatId },
    { $set: ticket },
    { upsert: true, new: true },
  );

  await Seat.findByIdAndUpdate(ticket.seatId, { status: "booked" });

  return result;
};

export const getTicketService = async (userId) => {
  // get the ticket from db for this particular userid

  return await Ticket.find({ userId });
};

export const deleteTicketService = async (ticketid) => {
  // mark the ticket cancelled and make the seat avialable
  const updatedTicket = await Ticket.findByIdAndUpdate(
    ticketid,
    {
      status: "cancelled",
    },
    { new: true },
  );
  console.log("====================================");
  console.log(updatedTicket);
  console.log("====================================");
  await Seat.findByIdAndUpdate(updatedTicket.seatId, { status: "available" });
  return true;
};
