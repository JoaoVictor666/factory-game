# Infraestrutura e deploy

Este documento descreve o desenho planejado. Ele será construído na sprint 2.

## Visão geral

```text
Jogador ──► CloudFront (HTTPS) ──► S3 privado (arquivos do jogo)
                                        ▲
GitHub Actions ──► acesso temporário (OIDC) ──► envia a nova versão
```

- **S3** guarda os arquivos. O bucket é privado e só o CloudFront consegue ler.
- **CloudFront** entrega o site com HTTPS e cache.
- **OIDC** permite que o GitHub prove sua identidade à AWS e receba um acesso temporário. Nenhuma chave permanente fica guardada no GitHub.
- **AWS Budgets** avisa por e-mail quando o gasto passa do limite definido.

## Terraform

| Pasta | Cria | Quando roda |
|---|---|---|
| `infra/bootstrap/` | Bucket do estado, OIDC e papéis usados pelo GitHub | Uma vez, do computador do dono |
| `infra/site/` | Bucket do site, CloudFront e alerta de gastos | Pelo GitHub Actions, com aprovação |

O **estado** é o registro do Terraform sobre o que ele criou. Ele fica em um bucket privado, com versões e bloqueio para impedir duas alterações ao mesmo tempo. O arquivo de estado pode conter dados sensíveis e nunca entra no Git. Já o `.terraform.lock.hcl` deve entrar, porque trava as versões usadas.

## Automação

| Quando | O que acontece |
|---|---|
| Pull request | Lint, tipos, testes, build e teste no navegador |
| Pull request que muda `infra/` | Também mostra o `terraform plan` |
| Merge na `main` | Gera o site, envia ao S3 e atualiza o CloudFront |
| Merge que muda `infra/` | Espera aprovação manual e executa `terraform apply` |

O papel usado para publicar o site não pode alterar a infraestrutura. Cada automação recebe apenas o acesso de que precisa.

## Voltar uma versão

Execute manualmente o workflow de deploy escolhendo uma tag anterior, como `v1.0.0`. Isso troca os arquivos do site, mas não desfaz mudanças de infraestrutura.

## Custos e segurança

- O custo deve ser baixo com poucos acessos, mas não há garantia de que seja zero. Confira os preços oficiais antes de criar os recursos.
- O alerta de orçamento apenas avisa. Ele não bloqueia cobranças.
- Ative a verificação em duas etapas na conta principal da AWS e não a use no dia a dia.
- O endereço inicial será o fornecido pelo CloudFront. Domínio próprio é opcional e pago.
- Para encerrar tudo, use `terraform destroy` em `site` e depois em `bootstrap`. Confira o painel da AWS no final.
