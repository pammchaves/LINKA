// RF12 (documento do grupo): histórico de tudo que a família já comprou, do mais recente para o mais antigo

const { usuario, familia } = exigirLogin();
mostrarUsuarioNoTopo(usuario);

let todos = carregarProdutos();

const corpoTabela = document.querySelector("#tabela-historico");
const avisoVazio = document.querySelector("#aviso-vazio");

function desenharHistorico() {
  const comprados = todos
    .filter((p) => p.idFamilia === familia.id && p.comprado) // RN07: só a família de quem está logado
    .sort((a, b) => b.dataCompra.localeCompare(a.dataCompra));

  corpoTabela.innerHTML = "";
  for (const p of comprados) {
    const linha = document.createElement("tr");
    const valores = [
      formatarData(p.dataCompra),
      p.nome,
      quantidadeComprada(p),
      p.categoria,
      formatarReais(p.preco),
      p.mercado || "—",
      p.compradoPor || "—",
    ];
    // cada valor vira uma célula <td>
    for (const valor of valores) {
      const celula = document.createElement("td");
      celula.textContent = valor;
      linha.appendChild(celula);
    }
    // ícone antes do nome do produto (2ª célula)
    linha.children[1].prepend(criarIcone(p));
    const celulaBotao = document.createElement("td");
    const botao = document.createElement("button");
    botao.textContent = "Comprar de novo";
    botao.addEventListener("click", () => comprarDeNovo(p));
    celulaBotao.appendChild(botao);
    linha.appendChild(celulaBotao);
    corpoTabela.appendChild(linha);
  }
  avisoVazio.hidden = comprados.length > 0;
}

// Devolve uma cópia do item para a lista, para comprar de novo
function comprarDeNovo(p) {
  todos.push({
    id: novoId(),
    idFamilia: familia.id,
    nome: p.nome,
    quantidade: quantidadeComprada(p),
    categoria: p.categoria,
    observacao: p.observacao || "",
    adicionadoPor: usuario.nome,
    comprado: false,
  });
  salvarProdutos(todos);
  alert(`${p.nome} voltou para a lista`);
}

desenharHistorico();
