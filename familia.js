// Tela Minha Família: criar a família (RF03) e o administrador adicionar membros (RF04)

// Aqui é a única tela que não exige família: é nela que a pessoa cria uma
const { usuario } = exigirLogin(false);
mostrarUsuarioNoTopo(usuario);

const blocoSemFamilia = document.querySelector("#sem-familia");
const blocoComFamilia = document.querySelector("#com-familia");
const formCriar = document.querySelector("#form-criar");
const formMembro = document.querySelector("#form-membro");
const listaMembros = document.querySelector("#membros");
const textoErro = document.querySelector("#erro-membro");

function desenharFamilia() {
  const familia = familiaDoUsuario(usuario);
  blocoSemFamilia.hidden = familia !== null;
  blocoComFamilia.hidden = familia === null;
  if (familia === null) return;

  document.querySelector("#nome-familia").textContent = familia.nome;

  const usuarios = carregarUsuarios();
  listaMembros.innerHTML = "";
  for (const idMembro of familia.membros) {
    const membro = usuarios.find((u) => u.id === idMembro);
    if (!membro) continue;
    const li = document.createElement("li");
    li.textContent = `${membro.nome} (${membro.email}) `;
    if (membro.id === familia.idAdmin) {
      const tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = "Administrador";
      li.append(tag);
    }
    listaMembros.appendChild(li);
  }

  // RF04: só o administrador da família pode adicionar membros
  formMembro.hidden = familia.idAdmin !== usuario.id;
}

// RF03: cria a família; quem cria vira o administrador
formCriar.addEventListener("submit", (e) => {
  e.preventDefault();
  const nome = document.querySelector("#campo-nome-familia").value.trim();
  if (nome === "") return;

  const familias = carregarFamilias();
  const nova = { id: novoId(), nome: nome, idAdmin: usuario.id, membros: [usuario.id] };
  familias.push(nova);
  salvarFamilias(familias);

  // liga o usuário à família nova
  const usuarios = carregarUsuarios();
  usuarios.find((u) => u.id === usuario.id).idFamilia = nova.id;
  salvarUsuarios(usuarios);
  usuario.idFamilia = nova.id;

  desenharFamilia();
});

// RF04: o administrador adiciona alguém pelo e-mail (a pessoa precisa ter conta)
formMembro.addEventListener("submit", (e) => {
  e.preventDefault();
  const campoEmail = document.querySelector("#campo-email-membro");
  const email = campoEmail.value.trim().toLowerCase();

  const usuarios = carregarUsuarios();
  const pessoa = usuarios.find((u) => u.email === email);

  let erro = "";
  if (!pessoa) erro = "Não existe conta com este e-mail. A pessoa precisa se cadastrar primeiro.";
  else if (pessoa.idFamilia === usuario.idFamilia) erro = "Essa pessoa já está na sua família.";
  else if (pessoa.idFamilia) erro = "Essa pessoa já faz parte de outra família.";

  textoErro.textContent = erro;
  textoErro.hidden = erro === "";
  if (erro) return;

  pessoa.idFamilia = usuario.idFamilia;
  salvarUsuarios(usuarios);
  const familias = carregarFamilias();
  familias.find((f) => f.id === usuario.idFamilia).membros.push(pessoa.id);
  salvarFamilias(familias);

  campoEmail.value = "";
  desenharFamilia();
});

desenharFamilia();
