// Tela central: lista de compras da família (RF05 a RF11 do documento do grupo)

// Só entra quem está logado e tem família (RN01). Se não, o sessao.js redireciona.
const { usuario, familia } = exigirLogin();
mostrarUsuarioNoTopo(usuario);

// "todos" tem os produtos de todas as famílias (é o que fica salvo).
// A tela só mostra os da família de quem está logado (RN07).
let todos = carregarProdutos();
function produtosDaFamilia() {
  return todos.filter((p) => p.idFamilia === familia.id);
}

// Pega os elementos do HTML pelo id
const formulario = document.querySelector("#form-produto");
const campoNome = document.querySelector("#campo-nome");
const campoQuantidade = document.querySelector("#campo-quantidade");
const campoCategoria = document.querySelector("#campo-categoria");
const campoObservacao = document.querySelector("#campo-observacao");
const listaHtml = document.querySelector("#lista");
const avisoVazio = document.querySelector("#aviso-vazio");
const listaComprados = document.querySelector("#lista-comprados");
const avisoComprados = document.querySelector("#aviso-comprados");

document.querySelector("#nome-familia").textContent = familia.nome;

// Preenche os dois <select> (novo produto e editar) com as categorias da pasta data/
for (const select of [campoCategoria, document.querySelector("#editar-categoria")]) {
  for (const c of CATEGORIAS) {
    const opcao = document.createElement("option");
    opcao.textContent = c;
    select.appendChild(opcao);
  }
}

// Salva no navegador e redesenha. Toda alteração termina chamando esta função.
function atualizar() {
  salvarProdutos(todos);
  desenharLista();
}

// Apaga as duas listas e cria de novo um <li> para cada produto
function desenharLista() {
  const produtos = produtosDaFamilia();

  const pendentes = produtos.filter((p) => !p.comprado);
  listaHtml.innerHTML = "";
  for (const produto of pendentes) listaHtml.appendChild(criarItemPendente(produto));
  avisoVazio.hidden = pendentes.length > 0;

  // comprados no mês atual, do mais recente para o mais antigo
  const comprados = comprasDoMes(produtos, mesAtual()).sort((a, b) => b.dataCompra.localeCompare(a.dataCompra));
  listaComprados.innerHTML = "";
  for (const produto of comprados) listaComprados.appendChild(criarItemComprado(produto));
  avisoComprados.hidden = comprados.length > 0;
}

// Cria um elemento com classe e texto, para não repetir 3 linhas toda hora
function criarElemento(tag, classe, texto) {
  const elemento = document.createElement(tag);
  elemento.className = classe;
  elemento.textContent = texto;
  return elemento;
}

// Produto pendente: nome, quantidade, categoria, status, observação e os 3 botões
function criarItemPendente(produto) {
  const li = document.createElement("li");
  const info = criarElemento("div", "info", "");
  info.append(
    criarElemento("strong", "", produto.nome),
    ` · ${produto.quantidade} un. · ${produto.categoria} `,
    criarElemento("span", "tag", "Pendente"), // RF05: status
  );
  if (produto.observacao) info.append(criarElemento("p", "obs", produto.observacao)); // RF06
  if (produto.adicionadoPor) info.append(criarElemento("p", "meta", `adicionado por ${produto.adicionadoPor}`));

  // o " " entre os botões é só um espaço para eles não ficarem grudados
  li.append(
    criarIcone(produto), info,
    criarBotao("Comprei", () => abrirCompra(produto.id)), " ",
    criarBotao("Editar", () => abrirEdicao(produto.id)), " ",
    criarBotao("Remover", () => removerProduto(produto.id)),
  );
  return li;
}

// Produto comprado (RF11): "Leite — R$ 32,94 / Comprado por: Bruno / Data". Sem botões (RN03).
function criarItemComprado(produto) {
  const li = document.createElement("li");
  const info = criarElemento("div", "info", "");
  info.append(
    criarElemento("strong", "", produto.nome),
    " — ",
    criarElemento("span", "preco", formatarReais(produto.preco)),
    " ",
    criarElemento("span", "tag tag-comprado", "Comprado"),
  );
  let detalhes = `Comprado por: ${produto.compradoPor || "não informado"} · ${formatarData(produto.dataCompra)} · ${quantidadeComprada(produto)} un.`;
  if (produto.mercado) detalhes += ` · ${produto.mercado}`;
  info.append(criarElemento("p", "meta", detalhes));
  li.append(criarIcone(produto), info);
  return li;
}

// Cria um botão que roda a função "acao" quando é clicado
function criarBotao(texto, acao) {
  const botao = document.createElement("button");
  botao.textContent = texto;
  botao.addEventListener("click", acao);
  return botao;
}

// RF06: adiciona um produto na lista (RN02: precisa ter nome)
formulario.addEventListener("submit", (e) => {
  e.preventDefault(); // impede a página de recarregar
  const nome = campoNome.value.trim();
  if (nome === "") return; // não deixa adicionar produto sem nome
  todos.push({
    id: novoId(),
    idFamilia: familia.id,
    nome: nome,
    quantidade: Number(campoQuantidade.value),
    categoria: campoCategoria.value,
    observacao: campoObservacao.value.trim(),
    adicionadoPor: usuario.nome,
    comprado: false,
  });
  formulario.reset(); // limpa os campos
  atualizar();
});

// ---------- RF09, RF10 e RF11: registrar a compra ----------
const dialogoCompra = document.querySelector("#dialogo-compra");
const formCompra = document.querySelector("#form-compra");
const compraPreco = document.querySelector("#compra-preco");
const compraQuantidade = document.querySelector("#compra-quantidade");
const compraData = document.querySelector("#compra-data");
const compraMercado = document.querySelector("#compra-mercado");
let idEmCompra = null; // qual produto está com a janela aberta

function abrirCompra(id) {
  const produto = todos.find((p) => p.id === id);
  idEmCompra = id;
  formCompra.reset();
  document.querySelector("#compra-produto").textContent = produto.nome;
  document.querySelector("#compra-responsavel").textContent = usuario.nome;
  compraQuantidade.value = produto.quantidade; // começa com a quantidade da lista
  compraData.value = hoje();
  compraData.max = hoje(); // não deixa registrar compra no futuro
  dialogoCompra.showModal(); // abre a janela por cima da tela
}

formCompra.addEventListener("submit", (e) => {
  e.preventDefault();
  const preco = Number(compraPreco.value);
  if (isNaN(preco) || preco < 0) return; // RN05 e RN06: valor válido e não negativo
  const produto = todos.find((p) => p.id === idEmCompra);
  produto.comprado = true;
  produto.preco = preco;
  produto.quantidadeComprada = Number(compraQuantidade.value);
  produto.dataCompra = compraData.value;
  produto.mercado = compraMercado.value.trim();
  produto.compradoPor = usuario.nome; // RN04: todo item comprado tem um responsável
  dialogoCompra.close();
  atualizar();
});

document.querySelector("#cancelar-compra").addEventListener("click", () => dialogoCompra.close());

// ---------- RF07: editar um produto pendente (RN03) ----------
const dialogoEditar = document.querySelector("#dialogo-editar");
const formEditar = document.querySelector("#form-editar");
const editarNome = document.querySelector("#editar-nome");
const editarQuantidade = document.querySelector("#editar-quantidade");
const editarCategoria = document.querySelector("#editar-categoria");
const editarObservacao = document.querySelector("#editar-observacao");
let idEmEdicao = null;

function abrirEdicao(id) {
  const produto = todos.find((p) => p.id === id);
  idEmEdicao = id;
  // a janela abre já preenchida com os dados atuais
  editarNome.value = produto.nome;
  editarQuantidade.value = produto.quantidade;
  editarCategoria.value = produto.categoria;
  editarObservacao.value = produto.observacao || "";
  dialogoEditar.showModal();
}

formEditar.addEventListener("submit", (e) => {
  e.preventDefault();
  const nome = editarNome.value.trim();
  if (nome === "") return; // RN02
  const produto = todos.find((p) => p.id === idEmEdicao);
  produto.nome = nome;
  produto.quantidade = Number(editarQuantidade.value);
  produto.categoria = editarCategoria.value;
  produto.observacao = editarObservacao.value.trim();
  dialogoEditar.close();
  atualizar();
});

document.querySelector("#cancelar-edicao").addEventListener("click", () => dialogoEditar.close());

// RF08: remove o item da lista
function removerProduto(id) {
  if (!confirm("Remover este item?")) return;
  todos = todos.filter((p) => p.id !== id);
  atualizar();
}

// Desenha a lista assim que a página abre
desenharLista();
