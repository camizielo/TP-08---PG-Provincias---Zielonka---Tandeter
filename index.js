import express from "express";
import cors from "cors";
import config from "./src/configs/index.js";
import ProvinceRouter from "./src/controllers/province-controller.js";

const app = express();
const port = config.port;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    message: "API de Provincias activa",
    endpoints: [
      "/api/province",
      "/api/province/:id"
    ]
  })
});

app.use("/api/province", ProvinceRouter);

app.listen(port, () => {
  console.log(`Servidor escuchando en http://localhost:${port}`);
});
