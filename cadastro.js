document.getElementById("formCadastro").addEventListener("submit", async function(e) {
    e.preventDefault();
  
    const nome = document.getElementById("nome").value;
    const idade = document.getElementById("idade").value;
    const email = document.getElementById("email").value;
  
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
    console.log(dados);
  });