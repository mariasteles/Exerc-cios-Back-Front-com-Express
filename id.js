const express = require('express');
const app = express();
app.use(express.json());

let usuarios = [
    { id: 1, nome: "Ana", idade: 22, email: "ana@email.com" },
    { id: 2, nome: "Beto", idade: 28, email: "beto@email.com" }
];
app.delete('/usuarios/:id', (req, res) => {
    const { id } = req.params;
    const index = usuarios.findIndex(u => u.id === Number(id));

    // Requisito: Se não existir -> 404
    if (index === -1) {
        return res.status(404).json({ erro: "Usuário não encontrado" });
    }

    // Requisito: Se existir -> remover do array
    usuarios.splice(index, 1);

    // Requisito: Retornar status 204 (No Content) ou mensagem de sucesso
    return res.status(204).send(); 
});