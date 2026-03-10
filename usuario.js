const express = require('express');
const app = express();
app.use(express.json());

// --- Banco de Dados (Simulado) ---
let usuarios = [
    { id: 1, nome: "Ana", idade: 22, email: "ana@email.com" },
    { id: 2, nome: "Beto", idade: 28, email: "beto@email.com" }
];

// ==========================================
// 1. FUNÇÕES AUXILIARES
// ==========================================
const buscarUsuarioPorId = (id) => usuarios.find(u => u.id === Number(id));

const validarDadosUsuario = (dados) => {
    const { nome, idade, email } = dados;
    return nome && idade && email; // Retorna true se todos existirem
};

// ==========================================
// 2. FUNÇÕES DE LÓGICA (Controllers)
// ==========================================
const atualizarUsuario = (usuarioOriginal, novosDados) => {
    usuarioOriginal.nome = novosDados.nome;
    usuarioOriginal.idade = novosDados.idade;
    usuarioOriginal.email = novosDados.email;
    return usuarioOriginal;
};

// ==========================================
// 3. ROTAS
// ==========================================

// Rota: Buscar por ID
app.get('/usuarios/:id', (req, res) => {
    const usuario = buscarUsuarioPorId(req.params.id);
    usuario ? res.json(usuario) : res.status(404).json({ erro: "Não encontrado" });
});

// Rota: Remover
app.delete('/usuarios/:id', (req, res) => {
    const usuario = buscarUsuarioPorId(req.params.id);
    if (!usuario) return res.status(404).json({ erro: "Não encontrado" });

    usuarios = usuarios.filter(u => u.id !== usuario.id);
    res.status(204).send();
});

// Rota: Atualizar
app.put('/usuarios/:id', (req, res) => {
    const usuario = buscarUsuarioPorId(req.params.id);
    if (!usuario) return res.status(404).json({ erro: "Não encontrado" });

    if (!validarDadosUsuario(req.body)) {
        return res.status(400).json({ erro: "Dados incompletos" });
    }

    const atualizado = atualizarUsuario(usuario, req.body);
    res.json(atualizado);
});

// Inicialização
app.listen(3000, () => console.log("Servidor organizado rodando na porta 3000"));