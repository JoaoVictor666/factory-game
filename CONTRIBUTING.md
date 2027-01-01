# Como trabalhar neste projeto

Toda mudança segue o mesmo caminho, inclusive as do dono do repositório:

```text
issue → branch → commits → pull request → verificações → merge na dev
```

## Branches

| Branch | Para que serve | Como recebe mudanças |
|---|---|---|
| `main` | Versão pública, sempre funcionando | Pull request da `dev`, ao fim de cada entrega |
| `dev` | Próxima versão, em teste | Pull request de uma branch de trabalho |
| `feat/...`, `fix/...`, `docs/...` | Uma issue | Seus commits |

A `dev` é a branch padrão. Ninguém envia commits direto para `dev` ou `main`.

## 1. Escolha uma issue

Trabalhe em uma issue por vez. No [quadro do projeto](https://github.com/users/JoaoVictor666/projects/1), ela passa por estas colunas:

| Coluna | Significado |
|---|---|
| Backlog | Ainda falta prioridade ou critério de aceite |
| Ready | Tem critério de aceite e pode começar |
| In progress | Em andamento, no máximo uma |
| In review | Tem pull request aberto |
| Done | Está na `dev` |

O campo **Priority** vai de P0, que bloqueia outras tarefas, a P2, que pode esperar. O campo **Size** indica o tamanho: tarefas L ou XL devem ser divididas antes de começar.

Cada sprint do [roadmap](docs/05-roadmap.md) é uma milestone.

## 2. Crie uma branch

```bash
git switch dev
git pull
git switch -c feat/12-grade-isometrica
```

O nome tem o tipo, o número da issue e um resumo curto.

## 3. Faça commits pequenos

Cada commit deve conter uma única mudança que faça sentido sozinha.

| Tipo | Quando usar | Exemplo |
|---|---|---|
| `feat` | Algo novo para o jogador | `feat: adiciona bloco de soma` |
| `fix` | Correção de defeito | `fix: impede blocos sobrepostos` |
| `test` | Somente testes | `test: cobre divisão por zero` |
| `docs` | Somente documentação | `docs: explica regra das esteiras` |
| `refactor` | Muda o código, não o comportamento | `refactor: separa cálculo da validação` |
| `infra` | Terraform e AWS | `infra: cria bucket do site` |
| `ci` | GitHub Actions | `ci: executa testes no pull request` |
| `chore` | Manutenção | `chore: atualiza dependências` |

## 4. Abra o pull request

```bash
git push -u origin feat/12-grade-isometrica
gh pr create --base dev --web
```

Escreva `Closes #12` na descrição para fechar a issue junto com o merge. Leia o próprio diff antes de pedir revisão.

Um pull request pequeno é mais fácil de revisar. Se ele resolve dois problemas, divida em dois.

## 5. Faça o merge na `dev`

O merge só acontece com as verificações verdes. Use **Squash and merge**, que junta os commits da branch em um só, e apague a branch depois.

## 6. Publique na `main`

Quando a `dev` tiver uma entrega completa e testada, abra um pull request dela para a `main`:

```bash
gh pr create --base main --head dev --web
```

Aqui, use **Create a merge commit**, nunca squash. O squash criaria um commit que a `dev` não conhece e causaria conflitos na próxima publicação. Não apague a `dev`.

## Quando algo está pronto

- O critério de aceite da issue foi demonstrado.
- Regra nova tem teste.
- As verificações passam.
- A documentação mudou junto, se o comportamento mudou.
- Decisões importantes foram registradas em [Decisões](docs/06-decisoes.md).

## Segurança

Nunca envie senhas, chaves da AWS, arquivos `.env` ou arquivos `terraform.tfstate`. Se uma chave for enviada por engano, desative-a na AWS imediatamente: apagar o commit não basta.
