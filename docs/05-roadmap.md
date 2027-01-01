# Roadmap

As sprints terminam por resultado, não por data. O site vai ao ar na sprint 2. Cada merge na `dev` atualiza o ambiente de teste, e cada publicação na `main` atualiza o site público.

## v1.0

| Sprint | Entrega | Aprendizado | Pronto quando |
|---|---|---|---|
| 0. Organização | Repositório, quadro e documentação | Git, branch e pull request | A documentação entra na `main` por um pull request |
| 1. Base | Next.js, lint, testes e CI | TypeScript e GitHub Actions | Um pull request com erro é bloqueado |
| 2. No ar | AWS, Terraform e deploy | Infraestrutura como código | Um merge na `dev` atualiza o site de teste e um na `main` atualiza o público |
| 3. Cérebro | Blocos, esteiras e cálculo, sem tela | Tipos, grafos, recursão e testes | `(a + b) / 2` dá o resultado certo nos testes |
| 4. Sala | Grade, câmera; colocar, mover e remover blocos | Phaser e coordenadas isométricas | Blocos não se sobrepõem nem saem da sala |
| 5. Esteiras | Ligações, tipos e aviso de ciclo | Eventos e validação | Uma ligação inválida explica o motivo |
| 6. Produção | Pacotes animados e código Python | Animação e geração de código | O jogo e o Python real dão o mesmo resultado |
| 7. Decisões | COMPARAR e IF | Booleanos e caminhos | A função "maior de dois" funciona |
| 8. Missões | Oito missões e progresso salvo | Dados, Zod e armazenamento | Recarregar a página não perde nada |
| 9. Visual | Arte, som e tutorial | Assets e desempenho | Os blocos são reconhecíveis sem ler o nome |
| 10. Lançamento | Teste com pessoas, correções e `v1.0.0` | Release e apresentação | Alguém joga pelo link sem ajuda |

## Tarefas da sprint 0

- [x] Tornar o repositório público.
- [x] Levar esta documentação à `main` por um pull request.
- [ ] Criar a `dev` e torná-la a branch padrão.
- [ ] Proteger a `main` e a `dev`.
- [ ] Criar o quadro e as milestones das sprints.
- [ ] Criar as issues da sprint 1.

## Tarefas da sprint 1

| Issue | Critério de aceite |
|---|---|
| Criar a aplicação Next.js | A página inicial mostra o nome do jogo e o build gera arquivos estáticos |
| Configurar lint e formatação | Um comando aponta problemas e outro formata os arquivos |
| Configurar testes de unidade | Um teste simples passa e falha quando o valor é alterado |
| Configurar teste no navegador | O Playwright abre a página e encontra o nome do jogo |
| Criar o CI | Todas as verificações rodam em cada pull request |
| Exigir o CI na `dev` e na `main` | Um pull request com erro proposital não pode ser unido |
| Ativar Dependabot e CodeQL | Os dois aparecem ativos no repositório |

As próximas sprints viram issues quando a anterior terminar.

## Depois da v1

| Versão | Conteúdo |
|---|---|
| v1.1 | FOR e WHILE |
| v1.2 | Mapa da fábrica e uma sala que chama a função de outra |
| v2.0 | Contas e progresso na nuvem, com FastAPI, PostgreSQL e Docker |
