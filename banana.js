// Funções auxiliares
const buscarUsuarioPorId = (id) => {
    // Convertemos para Number para garantir a comparação correta
    return usuarios.find(u => u.id === Number(id));
};

// --- Aplicação no GET ---
app.get('/usuarios/:id', (req, res) => {
    const usuario = buscarUsuarioPorId(req.params.id);

    if (!usuario) {
        return res.status(404).json({ erro: "Usuário não encontrado" });
    }
    return res.json(usuario);
});

// --- Aplicação no DELETE ---
app.delete('/usuarios/:id', (req, res) => {
    const usuario = buscarUsuarioPorId(req.params.id);

    if (!usuario) {
        return res.status(404).json({ erro: "Usuário não encontrado" });
    }

    const index = usuarios.indexOf(usuario);
    usuarios.splice(index, 1);
    return res.status(204).send();
});

// --- Aplicação no PUT ---
app.put('/usuarios/:id', (req, res) => {
    const usuario = buscarUsuarioPorId(req.params.id);

    if (!usuario) {
        return res.status(404).json({ erro: "Usuário não encontrado" });
    }

    const { nome, idade, email } = req.body;
    // Lógica de atualização...
    usuario.nome = nome || usuario.nome;
    return res.json(usuario);
});