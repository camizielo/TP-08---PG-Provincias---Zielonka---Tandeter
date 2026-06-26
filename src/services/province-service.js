import provinceRepository from "../repositories/province-repository.js";
import { StatusCodes } from "http-status-codes";

const validateProvincePayload = (data) => {
  const requiredFields = ["name", "full_name", "latitude", "longitude", "display_order", "capital", "region"];
  const missing = requiredFields.filter((field) => data[field] === undefined || data[field] === null || data[field] === "");
  if (missing.length > 0) {
    const error = new Error(`Faltan campos: ${missing.join(", ")}`);
    error.status = StatusCodes.BAD_REQUEST;
    throw error;
  }

  if (typeof data.name !== "string" || data.name.trim().length < 3) {
    const error = new Error("El nombre debe tener al menos 3 caracteres.");
    error.status = StatusCodes.BAD_REQUEST;
    throw error;
  }

  if (typeof data.full_name !== "string" || data.full_name.trim().length < 3) {
    const error = new Error("El nombre completo debe tener al menos 3 caracteres.");
    error.status = StatusCodes.BAD_REQUEST;
    throw error;
  }

  if (Number.isNaN(Number(data.latitude)) || Number.isNaN(Number(data.longitude))) {
    const error = new Error("Latitude y longitude deben ser valores numéricos.");
    error.status = StatusCodes.BAD_REQUEST;
    throw error;
  }

  if (!Number.isInteger(Number(data.display_order))) {
    const error = new Error("display_order debe ser un número entero.");
    error.status = StatusCodes.BAD_REQUEST;
    throw error;
  }

  return {
    name: data.name.trim(),
    full_name: data.full_name.trim(),
    capital: data.capital,
    region: data.region,
    latitude: Number(data.latitude),
    longitude: Number(data.longitude),
    display_order: Number(data.display_order)
  };
};

const listProvinces = () => provinceRepository.getAll();

const getProvinceById = (id) => provinceRepository.getById(id);

const createProvince = (data) => {
  const provincePayload = validateProvincePayload(data);
  return provinceRepository.create(provincePayload);
};

const updateProvince = (data) => {
  const id = Number(data.id);
  if (!Number.isInteger(id) || id <= 0) {
    const error = new Error("El id debe ser un número válido.");
    error.status = StatusCodes.BAD_REQUEST;
    throw error;
  }

  const existingProvince = provinceRepository.getById(id);
  if (!existingProvince) {
    const error = new Error("Provincia no encontrada");
    error.status = StatusCodes.NOT_FOUND;
    throw error;
  }

  const provincePayload = validateProvincePayload(data);
  return provinceRepository.update(id, provincePayload);
};

const deleteProvince = (id) => {
  const deleted = provinceRepository.remove(id);
  if (!deleted) {
    const error = new Error("Provincia no encontrada");
    error.status = StatusCodes.NOT_FOUND;
    throw error;
  }
  return deleted;
};

export default {
  listProvinces,
  getProvinceById,
  createProvince,
  updateProvince,
  deleteProvince
};
