let usuarios = [];
let id = 1;

function criarUsuario(req, res) {
  const { nome, idade, email } = req.body;

  // validar nome
  if (!nome || nome.trim() === "" || nome.length < 3) {
    return res.status(400).json({ erro: "Nome inválido" });
  }

  // validar idade
  if (idade < 0 || idade > 120) {
    return res.status(400).json({ erro: "Idade inválida" });
  }

  // validar email
  if (!email || email.trim() === "") {
    return res.status(400).json({ erro: "Email obrigatório" });
  }

  if (!email.includes("@")) {
    return res.status(400).json({ erro: "Email inválido" });
  }

  const usuario = {
    id: id++,
    nome,
    idade,
    email
  };

  usuarios.push(usuario);

  return res.status(201).json(usuario);
}