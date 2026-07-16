const validarPontoTuristico = (req, res, next) => {
  const { nome, cidade, endereco, bairro, categoria, descricao } = req.body;

  if (!nome || nome.trim() === "") {
    return res.status(400).json({ sucesso: false, erro: "O campo 'nome' é obrigatório." });
  }
  if (!cidade || cidade.trim() === "") {
    return res.status(400).json({ sucesso: false, erro: "O campo 'cidade' é obrigatório." });
  }
  if (!endereco || endereco.trim() === "") {
    return res.status(400).json({ sucesso: false, erro: "O campo 'endereco' é obrigatório." });
  }
  if (!bairro || bairro.trim() === "") {
    return res.status(400).json({ sucesso: false, erro: "O campo 'bairro' é obrigatório." });
  }
  if (!categoria || categoria.trim() === "") {
    return res.status(400).json({ sucesso: false, erro: "O campo 'categoria' é obrigatório." });
  }
  if (!descricao || descricao.trim() === "") {
    return res.status(400).json({ sucesso: false, erro: "O campo 'descricao' é obrigatório." });
  }

  next();
};

module.exports = validarPontoTuristico;
