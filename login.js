// RF02: login com e-mail e senha (RN01: só entra quem tem conta cadastrada)

const formLogin = document.querySelector("#form-login");
const campoEmail = document.querySelector("#email");
const campoSenha = document.querySelector("#senha");
const textoErro = document.querySelector("#erro");

// Na primeira abertura do site, grava as contas e a lista de exemplo
garantirDadosIniciais();

formLogin.addEventListener("submit", async (e) => {
  e.preventDefault(); // impede a página de recarregar (e a senha de aparecer no endereço)
  await garantirDadosIniciais(); // espera os dados de exemplo ficarem prontos

  const email = campoEmail.value.trim().toLowerCase();
  // a senha digitada vira hash e é comparada com o hash guardado no cadastro
  const hash = await gerarHash(campoSenha.value, email);
  const usuario = carregarUsuarios().find((u) => u.email === email && u.senhaHash === hash);

  if (!usuario) {
    textoErro.textContent = "E-mail ou senha incorretos.";
    textoErro.hidden = false;
    return;
  }
  iniciarSessao(usuario.id);
  window.location.href = "src/pages/lista.html";
});

// Recuperar senha precisa mandar e-mail, e isso só dá para fazer com servidor
document.querySelector("#esqueci").addEventListener("click", (e) => {
  e.preventDefault();
  alert("Recuperação de senha: fica para a fase com servidor. Peça ajuda ao administrador da família.");
});
