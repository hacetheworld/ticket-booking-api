import {
  createTicketService,
  getTicketService,
  deleteTicketService,
} from "../services/ticket.service.js";

export const createTicket = async (req, res) => {
  const { seatId } = req.body;
  const userId = req.headers["userid"];

  const result = await createTicketService({
    seatId,
    userId,
    status: "active",
  });
  if (result.createdAt < result.updatedAt) {
    return res.json({ msg: "Seat is Booked" });
  }
  return res.json(result);
};

export const getTicket = async (req, res) => {
  const userId = req.headers["userid"];
  console.log(userId, "userId");
  const result = await getTicketService(userId);
  return res.json(result);
};

export const deleteTicket = async (req, res) => {
  const id = req.params["id"];
  const result = await deleteTicketService(id);

  return res.json(result);
};
