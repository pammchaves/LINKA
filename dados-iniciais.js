// Dados de exemplo usados na primeira vez que o site abre.
// Depois disso, tudo vem do localStorage do navegador.
// É um arquivo .js, e não .json, porque abrindo o HTML direto do computador
// o navegador não deixa ler arquivos .json.

const CATEGORIAS = ["Mercearia", "Hortifrúti", "Laticínios", "Carnes", "Limpeza", "Higiene", "Outros"];

// Contas de demonstração (para o pitch). As senhas são guardadas com hash na primeira abertura.
// Ana Silva: ana@silva.com / 1234 (administradora da família)
// Bruno Silva: bruno@silva.com / 1234 (membro)
const USUARIOS_INICIAIS = [
  { id: 1, nome: "Ana Silva", email: "ana@silva.com", senha: "1234", idFamilia: 1 },
  { id: 2, nome: "Bruno Silva", email: "bruno@silva.com", senha: "1234", idFamilia: 1 },
];

const FAMILIAS_INICIAIS = [{ id: 1, nome: "Família Silva", idAdmin: 1, membros: [1, 2] }];

const PRODUTOS_INICIAIS = [
  // pendentes
  { id: 1, idFamilia: 1, nome: "Arroz", quantidade: 2, categoria: "Mercearia", observacao: "tipo 1, pacote de 5 kg", adicionadoPor: "Ana Silva", comprado: false },
  { id: 2, idFamilia: 1, nome: "Feijão", quantidade: 3, categoria: "Mercearia", observacao: "", adicionadoPor: "Bruno Silva", comprado: false },
  { id: 3, idFamilia: 1, nome: "Azeite", quantidade: 1, categoria: "Mercearia", observacao: "", adicionadoPor: "Ana Silva", comprado: false },

  // comprados em novembro de 2026
  { id: 4, idFamilia: 1, nome: "Leite", quantidade: 6, categoria: "Laticínios", observacao: "integral", adicionadoPor: "Ana Silva", comprado: true, preco: 32.94, quantidadeComprada: 6, dataCompra: "2026-11-05", compradoPor: "Bruno Silva", mercado: "Mercado do bairro" },
  { id: 5, idFamilia: 1, nome: "Feijão", quantidade: 2, categoria: "Mercearia", observacao: "", adicionadoPor: "Bruno Silva", comprado: true, preco: 17.8, quantidadeComprada: 2, dataCompra: "2026-11-10", compradoPor: "Ana Silva", mercado: "Atacado" },
  { id: 6, idFamilia: 1, nome: "Detergente", quantidade: 3, categoria: "Limpeza", observacao: "", adicionadoPor: "Ana Silva", comprado: true, preco: 8.97, quantidadeComprada: 3, dataCompra: "2026-11-15", compradoPor: "Bruno Silva", mercado: "" },
  { id: 7, idFamilia: 1, nome: "Café", quantidade: 1, categoria: "Mercearia", observacao: "500 g", adicionadoPor: "Bruno Silva", comprado: true, preco: 18.9, quantidadeComprada: 1, dataCompra: "2026-11-18", compradoPor: "Ana Silva", mercado: "Atacado" },
  { id: 8, idFamilia: 1, nome: "Leite", quantidade: 4, categoria: "Laticínios", observacao: "", adicionadoPor: "Ana Silva", comprado: true, preco: 21.96, quantidadeComprada: 4, dataCompra: "2026-11-20", compradoPor: "Ana Silva", mercado: "Mercado do bairro" },
  { id: 9, idFamilia: 1, nome: "Banana", quantidade: 12, categoria: "Hortifrúti", observacao: "", adicionadoPor: "Bruno Silva", comprado: true, preco: 9.5, quantidadeComprada: 12, dataCompra: "2026-11-22", compradoPor: "Bruno Silva", mercado: "Feira de domingo" },

  // comprados em outubro de 2026 (para comparar os meses)
  { id: 10, idFamilia: 1, nome: "Leite", quantidade: 6, categoria: "Laticínios", observacao: "", adicionadoPor: "Ana Silva", comprado: true, preco: 31.5, quantidadeComprada: 6, dataCompra: "2026-10-08", compradoPor: "Ana Silva", mercado: "Mercado do bairro" },
  { id: 11, idFamilia: 1, nome: "Arroz", quantidade: 1, categoria: "Mercearia", observacao: "", adicionadoPor: "Bruno Silva", comprado: true, preco: 27.9, quantidadeComprada: 1, dataCompra: "2026-10-12", compradoPor: "Bruno Silva", mercado: "Atacado" },
  { id: 12, idFamilia: 1, nome: "Frango", quantidade: 2, categoria: "Carnes", observacao: "", adicionadoPor: "Ana Silva", comprado: true, preco: 24.5, quantidadeComprada: 2, dataCompra: "2026-10-15", compradoPor: "Ana Silva", mercado: "Atacado" },
  { id: 13, idFamilia: 1, nome: "Banana", quantidade: 12, categoria: "Hortifrúti", observacao: "", adicionadoPor: "Bruno Silva", comprado: true, preco: 9.5, quantidadeComprada: 12, dataCompra: "2026-10-28", compradoPor: "Bruno Silva", mercado: "Feira de domingo" },
];
