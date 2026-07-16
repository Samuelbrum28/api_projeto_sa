const prisma = require("../database/prismaClient");

// POST /restaurantes
const criarRestaurante = async (req, res) => {
  const { nome, cidade, endereco, bairro, categoria, descricao } = req.body;

  try {
    const restaurante = await prisma.restaurante.create({
      data: { nome, cidade, endereco, bairro, categoria, descricao },
    });

    return res.status(201).json({
      sucesso: true,
      mensagem: "Restaurante cadastrado com sucesso.",
      dados: restaurante,
    });
  } catch (error) {
    return res.status(500).json({ sucesso: false, erro: "Erro ao cadastrar restaurante." });
  }
};

// GET /restaurantes
const listarRestaurantes = async (req, res) => {
  try {
    const restaurantes = await prisma.restaurante.findMany();
    return res.status(200).json({ sucesso: true, dados: restaurantes });
  } catch (error) {
    return res.status(500).json({ sucesso: false, erro: "Erro ao listar restaurantes." });
  }
};

// GET /restaurantes/:id
const buscarRestaurante = async (req, res) => {
  const { id } = req.params;

  try {
    const restaurante = await prisma.restaurante.findUnique({
      where: { id: Number(id) },
    });

    if (!restaurante) {
      return res.status(404).json({ sucesso: false, erro: "Restaurante não encontrado." });
    }

    return res.status(200).json({ sucesso: true, dados: restaurante });
  } catch (error) {
    return res.status(500).json({ sucesso: false, erro: "Erro ao buscar restaurante." });
  }
};

// PUT /restaurantes/:id
const atualizarRestaurante = async (req, res) => {
  const { id } = req.params;
  const { nome, cidade, endereco, bairro, categoria, descricao } = req.body;

  try {
    const restaurante = await prisma.restaurante.update({
      where: { id: Number(id) },
      data: { nome, cidade, endereco, bairro, categoria, descricao },
    });

    return res.status(200).json({
      sucesso: true,
      mensagem: "Restaurante atualizado com sucesso.",
      dados: restaurante,
    });
  } catch (error) {
    return res.status(404).json({ sucesso: false, erro: "Restaurante não encontrado." });
  }
};

// DELETE /restaurantes/:id
const deletarRestaurante = async (req, res) => {
  const { id } = req.params;

  try {
    await prisma.restaurante.delete({ where: { id: Number(id) } });
    return res.status(200).json({ sucesso: true, mensagem: "Restaurante deletado com sucesso." });
  } catch (error) {
    return res.status(404).json({ sucesso: false, erro: "Restaurante não encontrado." });
  }
};

module.exports = {
  criarRestaurante,
  listarRestaurantes,
  buscarRestaurante,
  atualizarRestaurante,
  deletarRestaurante,
};
