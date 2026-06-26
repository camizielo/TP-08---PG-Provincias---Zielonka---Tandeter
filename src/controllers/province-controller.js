import { Router } from "express";
import { StatusCodes } from "http-status-codes";
import provinceService from "../services/province-service.js";
import LogHelper from "../helpers/log-helper.js";
import { successResponse, errorResponse } from "../helpers/api-response.js";

const router = Router();

router.get("/", (req, res) => {
  const provinces = provinceService.listProvinces();
  successResponse(res, provinces);
});

router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  const province = provinceService.getProvinceById(id);
  if (!province) {
    return errorResponse(res, "Provincia no encontrada", StatusCodes.NOT_FOUND);
  }
  successResponse(res, province);
});

router.post("/", (req, res) => {
  try {
    const province = provinceService.createProvince(req.body);
    successResponse(res, province, StatusCodes.CREATED);
  } catch (error) {
    LogHelper.logError(error);
    errorResponse(res, error.message, error.status || StatusCodes.BAD_REQUEST);
  }
});

router.put("/", (req, res) => {
  try {
    const province = provinceService.updateProvince(req.body);
    successResponse(res, province, StatusCodes.CREATED);
  } catch (error) {
    LogHelper.logError(error);
    errorResponse(res, error.message, error.status || StatusCodes.BAD_REQUEST);
  }
});

router.delete("/:id", (req, res) => {
  try {
    const id = Number(req.params.id);
    provinceService.deleteProvince(id);
    successResponse(res, { message: "Provincia eliminada" });
  } catch (error) {
    LogHelper.logError(error);
    errorResponse(res, error.message, error.status || StatusCodes.BAD_REQUEST);
  }
});

export default router;
