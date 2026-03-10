document.getElementById("formCadastro").addEventListener("submit", async function(e) {
    e.preventDefault();
  
    const nome = document.getElementById("nome").value;
    const idade = document.getElementById("idade").value;
    const email = document.getElementById("email").value;
  
    const mensagem = document.getElementById("mensagem");
  
    try {
      const resposta = await fetch("/usuarios", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          nome,
          idade,
          email
        })
      });
  
      const dados = await resposta.json();
  
      if (!resposta.ok) {
        mensagem.textContent = dados.erro;
        mensagem.className = "erro";
        return;
      }
  
      mensagem.textContent = "Usuário cadastrado com sucesso!";
      mensagem.className = "sucesso";
  
    } catch (erro) {
      mensagem.textContent = "Erro ao cadastrar usuário";
      mensagem.className = "erro";
    }
  });