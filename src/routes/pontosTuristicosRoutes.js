const express = require("express");
const router = express.Router();

const {
  criarPontoTuristico,
  listarPontosTuristicos,
  buscarPontoTuristico,
  atualizarPontoTuristico,
  deletarPontoTuristico,
} = require("../controllers/pontosTuristicosController");

const validarPontoTuristico = require("../middlewares/validarPontosTuristicos");

router.post("/pontos-turisticos", validarPontoTuristico, criarPontoTuristico);
router.get("/pontos-turisticos", listarPontosTuristicos);
router.get("/pontos-turisticos/:id", buscarPontoTuristico);
router.put("/pontos-turisticos/:id", validarPontoTuristico, atualizarPontoTuristico);
router.delete("/pontos-turisticos/:id", deletarPontoTuristico);

module.exports = router;
