// Salva e carrega os dados no localStorage do navegador
// (os dados não somem ao recarregar a página nem ao trocar de tela).
// São três listas: usuários, famílias e produtos. Cada uma fica numa chave.

const CHAVE_USUARIOS = "compra-facil:usuarios";
const CHAVE_FAMILIAS = "compra-facil:familias";
const CHAVE_PRODUTOS = "compra-facil:produtos";

// Lê uma lista salva. Se não existir (ou estiver corrompida), devolve uma lista vazia.
function ler(chave) {
  try {
    const salvo = localStorage.getItem(chave);
    if (salvo) return JSON.parse(salvo);
  } catch {
    // conteúdo corrompido: segue com a lista vazia
  }
  return [];
}

// O localStorage só guarda texto, por isso a lista vira texto com JSON.stringify
function gravar(chave, lista) {
  localStorage.setItem(chave, JSON.stringify(lista));
}

function carregarUsuarios() {
  return ler(CHAVE_USUARIOS);
}
function salvarUsuarios(usuarios) {
  gravar(CHAVE_USUARIOS, usuarios);
}

function carregarFamilias() {
  return ler(CHAVE_FAMILIAS);
}
function salvarFamilias(familias) {
  gravar(CHAVE_FAMILIAS, familias);
}

// Produtos de TODAS as famílias ficam na mesma lista; cada produto tem o idFamilia.
function carregarProdutos() {
  return ler(CHAVE_PRODUTOS);
}
function salvarProdutos(produtos) {
  gravar(CHAVE_PRODUTOS, produtos);
}

// Na primeira vez que o site abre, grava os dados de exemplo da pasta data/.
// É "async" porque o hash da senha (gerarHash, em sessao.js) leva um instante para ficar pronto.
async function garantirDadosIniciais() {
  if (localStorage.getItem(CHAVE_USUARIOS)) return; // já existem dados: não mexe

  const usuarios = [];
  for (const u of USUARIOS_INICIAIS) {
    usuarios.push({
      id: u.id,
      nome: u.nome,
      email: u.email,
      senhaHash: await gerarHash(u.senha, u.email), // a senha nunca é guardada como texto
      idFamilia: u.idFamilia,
    });
  }
  salvarUsuarios(usuarios);
  salvarFamilias(FAMILIAS_INICIAIS.map((f) => ({ ...f, membros: [...f.membros] })));
  salvarProdutos(PRODUTOS_INICIAIS.map((p) => ({ ...p })));
}
