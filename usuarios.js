const express = require('express');
const app = express();
app.use(express.json());

let usuarios = [
    { id: 1, nome: "Ana", idade: 22, email: "ana@email.com" },
    { id: 2, nome: "Beto", idade: 28, email: "beto@email.com" }
];
app.get('/usuarios/:id', (req, res) => {
    const { id } = req.params;
    const usuario = usuarios.find(u => u.id === Number(id));

    // Requisito: Se não existir -> status 404 + JSON com erro
    if (!usuario) {
        return res.status(404).json({ erro: "Usuário não encontrado" });
    }

    // Requisito: Se existir -> retornar usuário
    return res.json(usuario);
});