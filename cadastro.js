// RF01: cadastro de usuário (nome, e-mail e senha)

const formCadastro = document.querySelector("#form-cadastro");
const textoErro = document.querySelector("#erro");

garantirDadosIniciais();

function mostrarErro(mensagem) {
  textoErro.textContent = mensagem;
  textoErro.hidden = false;
}

formCadastro.addEventListener("submit", async (e) => {
  e.preventDefault();
  const nome = document.querySelector("#nome").value.trim();
  const email = document.querySelector("#email").value.trim().toLowerCase();
  const senha = document.querySelector("#senha").value;
  const confirmacao = document.querySelector("#confirmacao").value;

  if (nome === "") return mostrarErro("Digite o seu nome.");
  if (senha.length < 4) return mostrarErro("A senha precisa ter pelo menos 4 caracteres.");
  if (senha !== confirmacao) return mostrarErro("As duas senhas não são iguais.");

  await garantirDadosIniciais();
  const usuarios = carregarUsuarios();
  // não deixa duas contas com o mesmo e-mail
  if (usuarios.some((u) => u.email === email)) return mostrarErro("Já existe uma conta com este e-mail.");

  const novo = {
    id: novoId(),
    nome: nome,
    email: email,
    senhaHash: await gerarHash(senha, email), // guarda o hash, nunca a senha (RNF04)
    idFamilia: null, // ainda sem família
  };
  usuarios.push(novo);
  salvarUsuarios(usuarios);

  // já entra logado e vai criar (ou esperar) a família
  iniciarSessao(novo.id);
  window.location.href = "familia.html";
});
