# Decisões

Registro das escolhas que afetam o projeto. Uma decisão antiga não é apagada: ela recebe o estado "Substituída por" e o número da nova.

| ID | Decisão | Motivo | Consequência |
|---|---|---|---|
| D-001 | Projeto de portfólio, com v1 pequena e publicada | Um jogo completo mostra mais do que um grande inacabado | A campanha longa imaginada antes sai do escopo |
| D-002 | Cada sala é um arquivo, com uma função na v1 | É simples de explicar | Várias funções e salas ficam para a v1.2 |
| D-003 | Grade livre com esteiras ligando blocos | Une construção e automação | A montagem é um grafo, não uma lista de comandos |
| D-004 | v1 com contas, COMPARAR e IF; sem FOR e WHILE | Repetição exige ciclos, que são difíceis de validar e animar | Ciclos são proibidos na v1 |
| D-005 | O IF recebe a condição e dois valores e entrega um | Mantém a montagem sem caminhos que precisem se juntar | O lado não escolhido não é executado |
| D-006 | O cálculo começa no RETORNAR | Executa apenas o necessário | Blocos soltos geram aviso, não erro |
| D-007 | Python é o código mostrado ao jogador | É uma linguagem legível para iniciantes | Os testes comparam o jogo com o Python real |
| D-008 | Next.js com exportação estática | Tem valor no portfólio e pode ser hospedado sem servidor | Recursos de servidor do Next.js não são usados |
| D-009 | Phaser desenha a sala; React desenha os painéis | Cada ferramenta faz o que faz melhor | O Phaser é carregado só no navegador |
| D-010 | AWS com S3 e CloudFront, criada por Terraform | Ensina infraestrutura real em um projeto pequeno | Exige conta, controle de gastos e cuidado com acessos |
| D-011 | GitHub acessa a AWS por OIDC | Evita guardar chaves permanentes | Precisa de uma configuração inicial |
| D-012 | Sem backend e sem contas na v1 | Menos custo e menos pontos de falha | O progresso fica só no navegador |
| D-013 | Uma ferramenta só entra se resolver um problema e for verificada no CI | Permite usar várias ferramentas sem perder estabilidade | As versões ficam travadas e são atualizadas por pull request |
| D-014 | Branch `dev` para integrar e `main` só para publicar | Permite testar antes que o público veja | Há um pull request a mais por entrega e dois ambientes para manter |

D-001 a D-013 foram aceitas em 27/12/2026. D-014 foi aceita em 28/12/2026.

## Em aberto

| Questão | Decidir até |
|---|---|
| Limite dos números aceitos no jogo | Sprint 3 |
| Região da AWS e limite do alerta de gastos | Sprint 2 |
| Usar domínio próprio | Sprint 10 |

## Como registrar uma nova

Adicione uma linha com o próximo número, o motivo e a consequência, no mesmo pull request da mudança. Para substituir uma decisão, anote isso nas duas linhas.
