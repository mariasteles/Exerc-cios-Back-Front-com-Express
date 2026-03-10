const express = require('express');
const app = express();
app.use(express.json());

let usuarios = [
    { id: 1, nome: "Ana", idade: 22, email: "ana@email.com" },
    { id: 2, nome: "Beto", idade: 28, email: "beto@email.com" }
];
app.put('/usuarios/:id', (req, res) => {
    const { id } = req.params;
    const { nome, idade, email } = req.body;

    // Requisito: Validar dados (verifica se os campos foram enviados)
    if (!nome || !idade || !email) {
        return res.status(400).json({ erro: "Nome, idade e email são obrigatórios para a atualização" });
    }

    const usuario = usuarios.find(u => u.id === Number(id));

    // Requisito: Se usuário não existir -> 404
    if (!usuario) {
        return res.status(404).json({ erro: "Usuário não encontrado" });
    }

    // Atualização dos campos
    usuario.nome = nome;
    usuario.idade = idade;
    usuario.email = email;

    // Requisito: Retornar usuário atualizado
    return res.json(usuario);
});