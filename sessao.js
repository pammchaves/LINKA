// Login simulado no navegador: quem está logado, proteção das telas e hash da senha.
// (RF02, RNF04, RNF05, RN01, RN07 do documento do grupo)

const CHAVE_SESSAO = "compra-facil:sessao";

// Transforma a senha num código (hash SHA-256) antes de guardar.
// Assim a senha não fica escrita no localStorage. O e-mail entra junto para
// duas pessoas com a mesma senha terem códigos diferentes.
// Atenção: isso é uma simulação. Segurança de verdade só com servidor (fase de back-end).
async function gerarHash(senha, email) {
  const texto = `${email.trim().toLowerCase()}:${senha}`;
  if (window.crypto && crypto.subtle) {
    const bytes = new TextEncoder().encode(texto);
    const resultado = await crypto.subtle.digest("SHA-256", bytes);
    return [...new Uint8Array(resultado)].map((b) => b.toString(16).padStart(2, "0")).join("");
  }
  // reserva para navegadores sem crypto.subtle: um hash simples (não seguro)
  let h = 0;
  for (const letra of texto) h = (h * 31 + letra.charCodeAt(0)) >>> 0;
  return "simples-" + h.toString(16);
}

function iniciarSessao(idUsuario) {
  localStorage.setItem(CHAVE_SESSAO, String(idUsuario));
}

function encerrarSessao() {
  localStorage.removeItem(CHAVE_SESSAO);
}

// Devolve o usuário logado, ou null se ninguém estiver logado
function usuarioLogado() {
  const id = Number(localStorage.getItem(CHAVE_SESSAO));
  return carregarUsuarios().find((u) => u.id === id) || null;
}

// Devolve a família do usuário, ou null se ele ainda não tiver família
function familiaDoUsuario(usuario) {
  return carregarFamilias().find((f) => f.id === usuario.idFamilia) || null;
}

// Usada no começo de cada tela pós-login.
// Sem login: volta para a tela de login. Sem família: vai para Minha Família.
// O "throw" interrompe o resto do script da tela enquanto o navegador troca de página.
function exigirLogin(precisaFamilia = true) {
  const usuario = usuarioLogado();
  if (!usuario) {
    location.replace("../../index.html");
    throw new Error("Ninguém logado: voltando para a tela de login.");
  }
  const familia = familiaDoUsuario(usuario);
  if (precisaFamilia && !familia) {
    location.replace("familia.html");
    throw new Error("Usuário sem família: indo para Minha Família.");
  }
  return { usuario, familia };
}

// Mostra o nome no topo da tela e liga o link Sair
function mostrarUsuarioNoTopo(usuario) {
  document.querySelector("#usuario-logado").textContent = usuario.nome;
  document.querySelector("#sair").addEventListener("click", (e) => {
    e.preventDefault();
    encerrarSessao();
    location.href = "../../index.html";
  });
}
