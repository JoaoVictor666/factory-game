# Software Factory

Jogo web em que você aprende a programar construindo uma fábrica. Posicione blocos numa sala isométrica, ligue tudo com esteiras e veja a sua montagem virar uma função em Python.

**Status:** em planejamento. O jogo ainda não está no ar.

## A ideia

Cada sala da fábrica é um arquivo. Os blocos são operações, as esteiras levam os valores de um bloco a outro e o bloco RETORNAR entrega o resultado.

```text
[preco]------\
              [ × ]----[RETORNAR]
[quantidade]-/
```

```python
def calcular_total(preco, quantidade):
    return preco * quantidade
```

A inspiração vem de três lugares: os blocos coloridos do Scratch, as esteiras do Factorio e a construção em grade isométrica do Clash of Clans.

## Tecnologias planejadas

| Área | Ferramentas |
|---|---|
| Jogo | Next.js, React, TypeScript, Phaser, Tailwind CSS, Zustand, Zod |
| Qualidade | ESLint, Prettier, Vitest, Playwright |
| Entrega | GitHub Actions, Dependabot, CodeQL |
| Infraestrutura | Terraform, AWS S3, CloudFront, IAM com OIDC, AWS Budgets |

O motivo de cada escolha está em [Decisões](docs/06-decisoes.md).

## Documentação

| Documento | Conteúdo |
|---|---|
| [Visão](docs/01-visao.md) | Para quem é o jogo e o que entra na v1 |
| [Game design](docs/02-game-design.md) | Regras, blocos, esteiras e missões |
| [Arquitetura](docs/03-arquitetura.md) | Como o código é dividido |
| [Infraestrutura](docs/04-infraestrutura.md) | AWS, Terraform e deploy |
| [Roadmap](docs/05-roadmap.md) | Sprints e versões futuras |
| [Decisões](docs/06-decisoes.md) | O que foi decidido e por quê |
| [Prompts de arte](docs/arte/prompts-flow.md) | Prompts das imagens de referência |

Para trabalhar no projeto, leia [como contribuir](CONTRIBUTING.md).

## Licença

[MIT](LICENSE)
