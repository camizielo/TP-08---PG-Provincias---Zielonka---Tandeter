import Province from "../entities/province.js";

let provinces = [
  new Province({
    id: 1,
    name: "Buenos Aires",
    full_name: "Provincia de Buenos Aires",
    capital: "La Plata",
    region: "Pampeana",
    latitude: -34.92145,
    longitude: -57.95453,
    display_order: 1
  }),
  new Province({
    id: 2,
    name: "Córdoba",
    full_name: "Provincia de Córdoba",
    capital: "Córdoba",
    region: "Cuyo",
    latitude: -31.41669,
    longitude: -64.18333,
    display_order: 2
  }),
  new Province({
    id: 3,
    name: "Santa Fe",
    full_name: "Provincia de Santa Fe",
    capital: "Santa Fe",
    region: "Litoral",
    latitude: -31.63333,
    longitude: -60.7,
    display_order: 3
  })
];

const getAll = () => provinces;

const getById = (id) => provinces.find((province) => province.id === id);

const create = ({ name, full_name, capital, region, latitude, longitude, display_order }) => {
  const nextId = provinces.length > 0 ? Math.max(...provinces.map((province) => province.id)) + 1 : 1;
  const province = new Province({
    id: nextId,
    name,
    full_name,
    capital,
    region,
    latitude,
    longitude,
    display_order
  });
  provinces = [...provinces, province];
  return province;
};

const update = (id, { name, full_name, capital, region, latitude, longitude, display_order }) => {
  const index = provinces.findIndex((province) => province.id === id);
  if (index === -1) {
    return null;
  }
  const existing = provinces[index];
  const updated = new Province({
    id: existing.id,
    name: name ?? existing.name,
    full_name: full_name ?? existing.full_name,
    capital: capital ?? existing.capital,
    region: region ?? existing.region,
    latitude: latitude ?? existing.latitude,
    longitude: longitude ?? existing.longitude,
    display_order: display_order ?? existing.display_order
  });
  provinces[index] = updated;
  return updated;
};

const remove = (id) => {
  const existing = getById(id);
  if (!existing) {
    return false;
  }
  provinces = provinces.filter((province) => province.id !== id);
  return true;
};

export default {
  getAll,
  getById,
  create,
  update,
  remove
};
