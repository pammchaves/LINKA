# Compra Fácil

MVP front-end do grupo LINKA (UNIFESO, Análise e Desenvolvimento de Sistemas, 2026/2).
Lista de compras da família: cada pessoa marca o que comprou, quanto pagou e onde, e o dashboard mostra os gastos do mês.

## Como abrir

Dê dois cliques em `index.html`. Não precisa instalar nada.

Contas de demonstração (criadas na primeira abertura):

| E-mail | Senha | Papel |
|---|---|---|
| `ana@silva.com` | `1234` | administradora da Família Silva |
| `bruno@silva.com` | `1234` | membro da Família Silva |

Também dá para criar uma conta nova em **Cadastre-se**.

Testes: abra `test/testes.html` no navegador.

## Pastas

- `data/`: dados de exemplo e ícones
- `src/`: telas (HTML), comportamento (JavaScript), estilo (CSS) e imagens
- `test/`: testes das funções de cálculo

## Tecnologias

HTML, CSS e JavaScript, sem bibliotecas. Os dados ficam no `localStorage` do navegador.
Ícones: Google Material Symbols (licença Apache 2.0). Fontes: Google Fonts.

## Limitações do MVP

Sem servidor, os dados ficam só no navegador de cada aparelho: a lista não é compartilhada entre celulares diferentes e não há recuperação de senha. Isso fica para a fase de back-end.
