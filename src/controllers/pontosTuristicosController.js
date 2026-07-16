const prisma = require("../database/prismaClient");

// POST /pontos-turisticos
const criarPontoTuristico = async (req, res) => {
  const { nome, cidade, endereco, bairro, categoria, descricao } = req.body;

  try {
    const ponto = await prisma.pontoTuristico.create({
      data: { nome, cidade, endereco, bairro, categoria, descricao },
    });

    return res.status(201).json({
      sucesso: true,
      mensagem: "Ponto turístico cadastrado com sucesso.",
      dados: ponto,
    });
  } catch (error) {
    return res.status(500).json({ sucesso: false, erro: "Erro ao cadastrar ponto turístico." });
  }
};

// GET /pontos-turisticos
const listarPontosTuristicos = async (req, res) => {
  try {
    const pontos = await prisma.pontoTuristico.findMany();
    return res.status(200).json({ sucesso: true, dados: pontos });
  } catch (error) {
    return res.status(500).json({ sucesso: false, erro: "Erro ao listar pontos turísticos." });
  }
};

// GET /pontos-turisticos/:id
const buscarPontoTuristico = async (req, res) => {
  const { id } = req.params;

  try {
    const ponto = await prisma.pontoTuristico.findUnique({
      where: { id: Number(id) },
    });

    if (!ponto) {
      return res.status(404).json({ sucesso: false, erro: "Ponto turístico não encontrado." });
    }

    return res.status(200).json({ sucesso: true, dados: ponto });
  } catch (error) {
    return res.status(500).json({ sucesso: false, erro: "Erro ao buscar ponto turístico." });
  }
};

// PUT /pontos-turisticos/:id
const atualizarPontoTuristico = async (req, res) => {
  const { id } = req.params;
  const { nome, cidade, endereco, bairro, categoria, descricao } = req.body;

  try {
    const ponto = await prisma.pontoTuristico.update({
      where: { id: Number(id) },
      data: { nome, cidade, endereco, bairro, categoria, descricao },
    });

    return res.status(200).json({
      sucesso: true,
      mensagem: "Ponto turístico atualizado com sucesso.",
      dados: ponto,
    });
  } catch (error) {
    return res.status(404).json({ sucesso: false, erro: "Ponto turístico não encontrado." });
  }
};

// DELETE /pontos-turisticos/:id
const deletarPontoTuristico = async (req, res) => {
  const { id } = req.params;

  try {
    await prisma.pontoTuristico.delete({ where: { id: Number(id) } });
    return res.status(200).json({ sucesso: true, mensagem: "Ponto turístico deletado com sucesso." });
  } catch (error) {
    return res.status(404).json({ sucesso: false, erro: "Ponto turístico não encontrado." });
  }
};

module.exports = {
  criarPontoTuristico,
  listarPontosTuristicos,
  buscarPontoTuristico,
  atualizarPontoTuristico,
  deletarPontoTuristico,
};
