import { getSeatsService } from "../services/seat.service.js";

export const getSeats = async (req, res) => {
  console.log("getsets controller");
  const result = await getSeatsService();
  return res.json(result);
};
