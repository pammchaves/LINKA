// Dashboard (documento do grupo): RF13 total do mês, RF14 gasto por categoria,
// RF15 produtos mais comprados e RF16 comparação entre meses

const { usuario, familia } = exigirLogin();
mostrarUsuarioNoTopo(usuario);

// RN07: só os produtos da família de quem está logado
const produtos = carregarProdutos().filter((p) => p.idFamilia === familia.id);

const campoMes = document.querySelector("#campo-mes");
const textoTotal = document.querySelector("#total");
const textoQuantidade = document.querySelector("#quantidade-itens");
const textoPendentes = document.querySelector("#quantidade-pendentes");
const textoComparacao = document.querySelector("#comparacao");
const listaMeses = document.querySelector("#meses");
const listaCategorias = document.querySelector("#por-categoria");
const avisoVazio = document.querySelector("#aviso-vazio");
const listaMaisComprados = document.querySelector("#mais-comprados");
const avisoMais = document.querySelector("#aviso-mais");

// Começa mostrando o mês atual
campoMes.value = mesAtual();

// Cria um <li> com um texto à esquerda e outro à direita, como numa nota fiscal
function criarLinha(esquerda, direita) {
  const li = document.createElement("li");
  const a = document.createElement("span");
  a.textContent = esquerda;
  const b = document.createElement("span");
  b.textContent = direita;
  li.append(a, b);
  return li;
}

// Os cálculos ficam em calculos.js; aqui a tela só mostra os resultados
function desenharDashboard() {
  const mes = campoMes.value;
  if (!mes) return; // campo de mês apagado

  // RF13: resumo do mês (RN10: só as compras feitas no mês)
  const compras = comprasDoMes(produtos, mes);
  const total = totalGasto(compras);
  textoTotal.textContent = formatarReais(total);
  textoQuantidade.textContent = compras.length;
  textoPendentes.textContent = produtos.filter((p) => !p.comprado).length;

  // RF14: gasto por categoria
  listaCategorias.innerHTML = "";
  // Object.entries transforma { Limpeza: 8.97 } em [["Limpeza", 8.97]] para poder percorrer;
  // o sort coloca a categoria de maior gasto primeiro
  const categorias = Object.entries(gastoPorCategoria(compras)).sort((a, b) => b[1] - a[1]);
  for (const [categoria, valor] of categorias) {
    listaCategorias.appendChild(criarLinha(categoria, formatarReais(valor)));
  }
  avisoVazio.hidden = compras.length > 0;

  desenharComparacao(mes, total);
  desenharMeses(mes);
}

// RF16: compara o total do mês escolhido com o mês anterior
function desenharComparacao(mes, total) {
  const anterior = mesAnterior(mes);
  const totalAnterior = totalGasto(comprasDoMes(produtos, anterior));

  if (totalAnterior === 0) {
    textoComparacao.textContent = `Não há compras em ${nomeDoMes(anterior)} para comparar.`;
    return;
  }
  const diferenca = total - totalAnterior;
  const porcentagem = Math.abs((diferenca / totalAnterior) * 100).toFixed(1).replace(".", ",");
  if (Math.abs(diferenca) < 0.01) {
    textoComparacao.textContent = `Mesmo gasto de ${nomeDoMes(anterior)} (${formatarReais(totalAnterior)}).`;
  } else if (diferenca > 0) {
    textoComparacao.textContent = `Gastou ${formatarReais(diferenca)} a mais que em ${nomeDoMes(anterior)} (${formatarReais(totalAnterior)}): aumento de ${porcentagem}%.`;
  } else {
    textoComparacao.textContent = `Gastou ${formatarReais(-diferenca)} a menos que em ${nomeDoMes(anterior)} (${formatarReais(totalAnterior)}): economia de ${porcentagem}%.`;
  }
}

// RF16: total de cada um dos últimos 6 meses, com uma barra proporcional ao maior
function desenharMeses(mes) {
  const meses = ultimosMeses(mes, 6);
  const totais = meses.map((m) => totalGasto(comprasDoMes(produtos, m)));
  const maior = Math.max(...totais);

  listaMeses.innerHTML = "";
  meses.forEach((m, i) => {
    const li = document.createElement("li");
    const nome = document.createElement("span");
    nome.textContent = `${m.slice(5)}/${m.slice(0, 4)}`; // "2026-11" -> "11/2026"
    const fundo = document.createElement("span");
    fundo.className = "barra-fundo";
    const barra = document.createElement("span");
    barra.className = "barra";
    barra.style.width = maior > 0 ? `${(totais[i] / maior) * 100}%` : "0%";
    fundo.appendChild(barra);
    const valor = document.createElement("span");
    valor.textContent = formatarReais(totais[i]);
    li.append(nome, fundo, valor);
    if (m === mes) li.className = "mes-escolhido";
    listaMeses.appendChild(li);
  });
}

// RF15: os 5 produtos mais comprados desde o início (não muda com o mês)
function desenharMaisComprados() {
  const ranking = maisComprados(produtos.filter((p) => p.comprado), 5);
  listaMaisComprados.innerHTML = "";
  ranking.forEach((item, i) => {
    listaMaisComprados.appendChild(criarLinha(`${i + 1}. ${item.nome}`, `${item.quantidade} un.`));
  });
  avisoMais.hidden = ranking.length > 0;
}

// Quando a pessoa troca o mês, recalcula
campoMes.addEventListener("change", desenharDashboard);

desenharDashboard();
desenharMaisComprados();
