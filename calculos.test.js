// Testes das funções de calculos.js, sem instalar nada:
// cada teste compara o resultado da função com o valor esperado.

const resultados = document.querySelector("#resultados");

function teste(descricao, obtido, esperado) {
  const passou = JSON.stringify(obtido) === JSON.stringify(esperado);
  const li = document.createElement("li");
  li.textContent = passou
    ? `✔ ${descricao}`
    : `✘ ${descricao} (esperado ${JSON.stringify(esperado)}, veio ${JSON.stringify(obtido)})`;
  li.style.color = passou ? "green" : "red";
  resultados.appendChild(li);
}

const exemplo = [
  { id: 1, nome: "Arroz", quantidade: 1, categoria: "Mercearia", comprado: false },
  { id: 2, nome: "Feijão", quantidade: 2, categoria: "Mercearia", comprado: true, preco: 10, quantidadeComprada: 3, dataCompra: "2026-11-10" },
  { id: 3, nome: "Sabão", quantidade: 1, categoria: "Limpeza", comprado: true, preco: 5.5, dataCompra: "2026-11-20" },
  { id: 4, nome: "Banana", quantidade: 6, categoria: "Hortifrúti", comprado: true, preco: 8, quantidadeComprada: 6, dataCompra: "2026-10-28" },
  { id: 5, nome: "feijão ", quantidade: 1, categoria: "Mercearia", comprado: true, preco: 4, quantidadeComprada: 1, dataCompra: "2026-10-02" },
];
const novembro = comprasDoMes(exemplo, "2026-11");
const comprados = exemplo.filter((p) => p.comprado);

// RF13 e RN10
teste("pega só as compras do mês escolhido", novembro.map((p) => p.nome), ["Feijão", "Sabão"]);
teste("ignora itens que ainda não foram comprados", novembro.some((p) => p.nome === "Arroz"), false);
teste("soma o total gasto", totalGasto(novembro), 15.5);
teste("mês sem compras dá total zero", totalGasto(comprasDoMes(exemplo, "2026-01")), 0);
// RF14
teste("agrupa o gasto por categoria", gastoPorCategoria(novembro), { Mercearia: 10, Limpeza: 5.5 });
// RF10
teste("usa a quantidade comprada quando existe", quantidadeComprada(exemplo[1]), 3);
teste("sem quantidade comprada, usa a da lista", quantidadeComprada(exemplo[2]), 1);
// RF15
teste(
  "mais comprados: soma as quantidades e junta nomes iguais",
  maisComprados(comprados),
  [{ nome: "Banana", quantidade: 6 }, { nome: "Feijão", quantidade: 4 }, { nome: "Sabão", quantidade: 1 }],
);
teste("mais comprados respeita o limite", maisComprados(comprados, 1).length, 1);
// RF16
teste("mês anterior no meio do ano", mesAnterior("2026-11"), "2026-10");
teste("mês anterior em janeiro volta para dezembro do ano anterior", mesAnterior("2026-01"), "2025-12");
teste("últimos 3 meses, do mais antigo para o mais novo", ultimosMeses("2026-02", 3), ["2025-12", "2026-01", "2026-02"]);
// formatação
teste("formata a data no padrão brasileiro", formatarData("2026-11-10"), "10/11/2026");
teste("escreve o nome do mês", nomeDoMes("2026-11"), "novembro de 2026");
