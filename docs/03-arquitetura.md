# Arquitetura

## Regra principal

As regras do jogo não conhecem a tela. O cálculo, a validação e o código Python partem do mesmo modelo, então não podem discordar entre si.

```text
React (painéis) ──┐
                  ├──► Zustand (estado) ──► Regras do jogo
Phaser (sala) ────┘                         modelo, validação, cálculo, Python
```

As setas mostram quem conhece quem. As regras não importam nada de React, Phaser ou Zustand.

## Responsabilidade de cada parte

| Parte | Faz | Não faz |
|---|---|---|
| Next.js | Página e exportação estática | Regras do jogo |
| React | Missão, blocos disponíveis, código, mensagens | Desenhar a sala |
| Phaser | Grade, câmera, blocos, esteiras, animação | Decidir se uma ligação é válida |
| Zustand | Guardar a montagem e a seleção atual | Calcular resultados |
| Regras | Validar, calcular e gerar Python | Acessar tela ou navegador |
| Zod | Conferir os dados salvos antes de usá-los | Validar a montagem do jogador |

## Pastas planejadas

```text
src/
├── app/          página do Next.js
├── components/   painéis em React
├── game/         sala em Phaser
├── store/        estado com Zustand
├── core/         modelo, validação, cálculo e geração de Python
├── quests/       missões, descritas como dados
└── storage/      progresso salvo
tests/
├── unit/         regras do jogo
└── e2e/          partidas no navegador
infra/
├── bootstrap/    base do Terraform e acesso do GitHub
└── site/         hospedagem do jogo
```

## Modelo da montagem

Uma sala é um grafo: blocos são os pontos e esteiras são as ligações.

| Item | Dados |
|---|---|
| Sala | Nome da função, parâmetros, blocos e esteiras |
| Bloco | Identificador, tipo, posição na grade e configuração |
| Esteira | Identificador, bloco de origem, bloco de destino e entrada usada |

A posição existe só para o desenho. O cálculo usa apenas os blocos e as ligações.

## Do clique ao resultado

1. O jogador muda a montagem pela sala ou pelos painéis.
2. A validação procura entradas vazias, tipos errados e ciclos.
3. O cálculo executa todos os casos da missão.
4. O cálculo devolve o resultado e a lista de passos.
5. O Phaser anima os passos, sem recalcular nada.

## Cuidados conhecidos

- O Phaser só funciona no navegador. Ele deve ser carregado depois que a página abrir, nunca durante o build.
- O site é exportado como arquivos estáticos, então recursos do Next.js que exigem servidor não estão disponíveis.
- Números do JavaScript e do Python diferem em casos extremos. O jogo limita os valores aceitos, e os testes comparam os dois.

## Dados salvos

O progresso e as montagens ficam no `localStorage` do navegador, com um número de versão. Dados inválidos não derrubam o jogo: ele avisa e oferece recomeçar.

## Testes

| Tipo | Ferramenta | O que protege |
|---|---|---|
| Unidade | Vitest | Cálculo, validação, geração de código e missões |
| Comparação | Vitest e Python | Mesmo resultado no jogo e no Python real |
| Navegador | Playwright | Uma missão completa, do início ao fim |
