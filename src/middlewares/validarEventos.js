export function validarEvento(req, res, next) {
    const { nome, descricao, data, local, vagas } = req.body;

    //  verificar se foi preenchido

    if (typeof nome !== "string" || nome.trim() === "") {
        return res.status(400).json({
            sucesso: false,
            mensagem: "O campo 'nome' é obrigatorio e deve ser um texto"
        });
    }

    if (nome.trim().length < 3) {
        return res.status(400).json({
            sucesso: false,
            mensagem: "O campo nome deve ter pelomenos 3 caracteres"
        });
    }

    if (descricao && typeof descricao !== "string") {
        return res.status(400).json({
            sucesso: false,
            mensagem: "O campo 'descrição' deve ser um texto "
        });
    }

    //Verificar se data nao for uma data valida
    if (typeof data !== "string" || data.trim() === "") {
        return res.status(400).json({
            sucesso: false,
            mensagem: "O campo 'data' é obrigatório e deve ser uma data válida."
        });
    }

    //verificar o local
    if (typeof local !== "string" || local.trim() === "") {
        return res.status(400).json({
            sucesso: false,
            mensagem: "O campo 'local' é obrigatório e deve ser um texto."
        });
    }

    if (local.trim().length < 3) {
        return res.status(400).json({
            sucesso: false,
            mensagem: "O campo nome deve ter pelomenos 3 caracteres"
        });
    }


    //verificar se vagas nao for um número inteiro positivo
    if (typeof vagas !== "number" || !Number.isInteger(vagas) || vagas <= 0) {
        return res.status(400).json({
            sucesso: false,
            mensagem: "O campo 'vagas' é obrigatório e deve ser maior que zero."
        });
    }

    next();






}


export function validarEvento(req, res, next) {
    console.log("=== MIDDLEWARE VALIDAR EVENTO ACIONADO ===");
    console.log("Body completo:", req.body);
    
    // Se não houver body (req.body undefined), falhar rápido com 400
    if (!req.body || typeof req.body !== 'object') {
        console.log("Validação falhou: body ausente ou inválido");
        return res.status(400).json({
            sucesso: false,
            mensagem: "Requisição sem corpo (body). Envie JSON com os campos do evento."
        });
    }

    const { nome, descricao, data, local, vagas } = req.body;

    // permitir que 'vagas' venha como string numérica (ex: de formulários)
    const vagasNumber = typeof vagas === "string" && vagas.trim() !== "" ? Number(vagas) : vagas;
    if (typeof vagasNumber === 'number') req.body.vagas = vagasNumber;

    console.log("Dados desestruturados:", { nome, descricao, data, local, vagas: req.body.vagas });
    console.log("Tipos:", { 
        nome: typeof nome, 
        descricao: typeof descricao, 
        data: typeof data, 
        local: typeof local, 
        vagas: typeof req.body.vagas 
    });

    //verificar se nome nao for string ou esta vazio
    if (typeof nome !== "string" || nome.trim() === "") {
        console.log("Validação falhou: nome inválido");
        return res.status(400).json({
            sucesso: false,
            mensagem: "O campo 'nome' é obrigatório e deve ser um texto."
        });
    }

    //verificar se o nome tem pelo menos 3 caracteres
    if (nome.trim().length < 3) {
        return res.status(400).json({
            sucesso: false,
            mensagem: "O campo 'nome' deve ter pelo menos 3 caracteres."
        });
    }
    //verificar se descricao nao for string
    if (typeof descricao !== "string") {
        return res.status(400).json({
            sucesso: false,
            mensagem: "O campo 'descricao' deve ser um texto."
        });
    }
    //verificar se data nao for uma data válida
    if (typeof data !== "string" || data.trim() === "") {
        return res.status(400).json({
            sucesso: false,
            mensagem: "O campo 'data' é obrigatório e deve ser uma data válida."
        });
    }
    
    //verificar o local 
    if (typeof local !== "string" || local.trim() === "") {
        return res.status(400).json({
            sucesso: false,
            mensagem: "O campo 'local' é obrigatório e deve ser um texto."
        });
    }
    if (local.trim().length < 3) {
        return res.status(400).json({
            sucesso: false,
            mensagem: "O campo 'local' deve ter pelo menos 3 caracteres."
        });
    }

    //verificar se vagas nao for um número inteiro positivo
    if (typeof req.body.vagas !== "number" || !Number.isInteger(req.body.vagas) || req.body.vagas < 0) {
        return res.status(400).json({
            sucesso: false,
            mensagem: "O campo 'vagas' é obrigatório e deve ser zero ou mais."
        });
    }

    next();
}
