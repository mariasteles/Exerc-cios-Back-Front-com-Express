function criarUsuario(req, res) {
    const { nome, idade } = req.body;
  
    // Nome vazio
    if (!nome || nome.trim() === "") {
      return res.status(400).json({ erro: "Nome inválido" });
    }
  
    // Nome com menos de 3 caracteres
    if (nome.length < 3) {
      return res.status(400).json({ erro: "Nome deve ter no mínimo 3 caracteres" });
    }
  
    // Idade negativa
    if (idade < 0) {
      return res.status(400).json({ erro: "Idade inválida" });
    }
  
    // Idade maior que 120
    if (idade > 120) {
      return res.status(400).json({ erro: "Idade inválida" });
    }
  
    // Caso esteja tudo válido
    return res.status(201).json({
      mensagem: "Usuário criado com sucesso",
      usuario: { nome, idade }
    });
  }