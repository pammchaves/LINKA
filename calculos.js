// Funções de cálculo usadas na Lista, no Histórico e no Dashboard.
// Ficam separadas das telas para poderem ser testadas (pasta test/).

// Data de hoje no formato "2026-11-23", no fuso do computador
function hoje() {
  return new Date().toLocaleDateString("sv-SE");
}

// Mês atual no formato "2026-11"
function mesAtual() {
  return hoje().slice(0, 7);
}

// Número único para identificar um item novo (o horário em milissegundos)
function novoId() {
  return Date.now();
}

// Quantidade que de fato foi comprada (RF10). Produtos antigos podem não ter esse campo.
function quantidadeComprada(p) {
  return p.quantidadeComprada ?? p.quantidade;
}

// Só os itens comprados no mês escolhido ("2026-11") (RN10)
function comprasDoMes(produtos, mes) {
  return produtos.filter((p) => p.comprado && p.dataCompra.startsWith(mes));
}

// Soma dos preços pagos
function totalGasto(compras) {
  return compras.reduce((soma, p) => soma + p.preco, 0);
}

// Quanto foi gasto em cada categoria: { Mercearia: 17.8, Limpeza: 8.97 } (RF14)
function gastoPorCategoria(compras) {
  const totais = {};
  for (const p of compras) {
    totais[p.categoria] = (totais[p.categoria] || 0) + p.preco;
  }
  return totais;
}

// Produtos mais comprados, somando as quantidades (RF15).
// Devolve [{ nome: "Leite", quantidade: 10 }, ...] do maior para o menor.
function maisComprados(compras, limite = 5) {
  const totais = {};
  for (const p of compras) {
    const chave = p.nome.trim().toLowerCase(); // "Leite" e "leite" contam juntos
    if (!totais[chave]) totais[chave] = { nome: p.nome.trim(), quantidade: 0 };
    totais[chave].quantidade += quantidadeComprada(p);
  }
  return Object.values(totais)
    .sort((a, b) => b.quantidade - a.quantidade)
    .slice(0, limite);
}

// Mês anterior: "2026-11" -> "2026-10" e "2026-01" -> "2025-12"
function mesAnterior(mes) {
  let [ano, numero] = mes.split("-").map(Number);
  numero -= 1;
  if (numero === 0) {
    numero = 12;
    ano -= 1;
  }
  return `${ano}-${String(numero).padStart(2, "0")}`;
}

// Os últimos "quantos" meses até o mês escolhido, do mais antigo para o mais novo (RF16)
function ultimosMeses(mes, quantos) {
  const meses = [mes];
  while (meses.length < quantos) meses.unshift(mesAnterior(meses[0]));
  return meses;
}

// "2026-11" -> "novembro de 2026"
function nomeDoMes(mes) {
  const [ano, numero] = mes.split("-").map(Number);
  return new Date(ano, numero - 1, 1).toLocaleDateString("pt-BR", { month: "long", year: "numeric" });
}

// 17.8 -> "R$ 17,80"
function formatarReais(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

// "2026-11-10" -> "10/11/2026"
function formatarData(data) {
  const [ano, mes, dia] = data.split("-");
  return `${dia}/${mes}/${ano}`;
}
