import { StatusCodes } from "http-status-codes";

export const successResponse = (res, data, status = StatusCodes.OK) =>
  res.status(status).json({ success: true, data });

export const errorResponse = (res, message, status = StatusCodes.INTERNAL_SERVER_ERROR) =>
  res.status(status).json({ success: false, message });
