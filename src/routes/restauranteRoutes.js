const express = require("express");
const router = express.Router();

const {
  criarRestaurante,
  listarRestaurantes,
  buscarRestaurante,
  atualizarRestaurante,
  deletarRestaurante,
} = require("../controllers/restauranteController");

const validarRestaurante = require("../middlewares/validarRestaurantes");

router.post("/restaurantes", validarRestaurante, criarRestaurante);
router.get("/restaurantes", listarRestaurantes);
router.get("/restaurantes/:id", buscarRestaurante);
router.put("/restaurantes/:id", validarRestaurante, atualizarRestaurante);
router.delete("/restaurantes/:id", deletarRestaurante);

module.exports = router;
