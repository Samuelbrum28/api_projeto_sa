import prisma from "../database/prismaClient.js";

// Listar eventos
export async function listarEventos(req, res) {

  try {
    const eventos = await prisma.evento.findMany();

    return res.status(200).json({
      sucesso: true,
      dados: eventos
    });
  } catch (error) {
    return res.status(500).json({
      sucesso: false,
      erro: "Erro ao listar os eventos."
    });
  }
}

// Cadastrar evento
export async function criarEvento(req, res) {
  try {
    const { nome, descricao, data, local, vagas } = req.body || {};

    const novoEvento = await prisma.evento.create({
      data: {
        nome,
        descricao, 
        data,
        local,
        vagas
      }
    });
    return res.status(201).json({
      sucesso: true,
      mensagem: "Evento cadastrado com sucesso.",
      dados: novoEvento
    });
  } catch (error) {
    console.error('Erro ao criar evento:', error);
    return res.status(500).json({
      sucesso: false,
      erro: "Erro ao cadastrar o evento."
    });
  }
}

// Atualizar evento
export async function atualizarEvento(req, res) {
  try {
    const { id } = req.params;
    const { nome, descricao, data, local, vagas } = req.body || {};

    const evento = await prisma.evento.findUnique({
      where: {
        id: Number(id)
      }
    });

    if (!evento) {
      return res.status(404).json({
        sucesso: false,
        erro: "Evento não encontrado."
      });
    }

    const eventoAtualizado = await prisma.evento.update({
      where: { id: Number(id) },
      data: {
        nome, descricao, data, local, vagas
      }
    });
    return res.status(200).json({
      sucesso: true,
      mensagem: "Evento atualizado com sucesso.",
      dados: eventoAtualizado
    });
  } catch (error) {
    console.error('Erro ao atualizar evento:', error);
    return res.status(500).json({
      sucesso: false,
      erro: "Erro ao atualizar o evento."
    });
  }
}

// Remover evento
export async function deletarEvento(req, res) {
  try {
    const { id } = req.params;

    const evento = await prisma.evento.findUnique({
      where: {
        id: Number(id)
      }
    });
    if (!evento) {
      return res.status(404).json({
        sucesso: false,
        erro: "Evento não encontrado."
      });
    }

    await prisma.evento.delete({
      where: { id: Number(id) }
    });

    return res.status(200).json({
      sucesso: true,
      mensagem: "Evento removido com sucesso."
    });
  } catch (error) {
    console.error('Erro ao remover evento:', error);
    return res.status(500).json({
      sucesso: false,
      erro: "Erro ao remover o evento."
    });
  }
}