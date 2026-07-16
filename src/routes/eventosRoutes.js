import { Router } from "express";

import {
  listarEventos,
  criarEvento,
  atualizarEvento,
  deletarEvento
} from "../controllers/eventosController.js";

import { validarEvento } from "../middlewares/validarEvento.js";

const router = Router();

router.get("/eventos", listarEventos);
router.post("/eventos", validarEvento, criarEvento);
router.put("/eventos/:id", validarEvento, atualizarEvento);
router.delete("/eventos/:id", deletarEvento);

export default router;