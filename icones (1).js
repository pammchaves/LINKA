// Escolhe o ícone de um produto: primeiro pelo nome, depois pela categoria.

// "Feijão Preto" -> "feijao preto" (tira acentos e deixa em minúsculas)
function normalizar(texto) {
  return texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
}

function icone(produto) {
  const nome = normalizar(produto.nome);
  if (ICONES_PRODUTOS[nome]) return ICONES_PRODUTOS[nome];

  // procura palavra por palavra: "Arroz integral" acha o ícone de "arroz"
  for (const palavra of nome.split(" ")) {
    if (ICONES_PRODUTOS[palavra]) return ICONES_PRODUTOS[palavra];
  }

  return ICONES_CATEGORIAS[produto.categoria] || "shopping_cart";
}

// Cria o desenho <svg> do ícone (os desenhos estão em data/desenhos-icones.js)
function criarIcone(produto) {
  const desenho = DESENHOS_ICONES[icone(produto)] || DESENHOS_ICONES.shopping_cart;
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", desenho.viewBox);
  svg.setAttribute("class", "icone");
  svg.setAttribute("aria-hidden", "true"); // leitores de tela ignoram o ícone
  const caminho = document.createElementNS("http://www.w3.org/2000/svg", "path");
  caminho.setAttribute("d", desenho.d);
  svg.appendChild(caminho);
  return svg;
}
