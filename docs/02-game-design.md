# Game design da v1

## Ciclo do jogo

1. Ler a missão e os exemplos de resultado.
2. Colocar blocos na grade.
3. Ligar os blocos com esteiras.
4. Executar e observar os pacotes.
5. Corrigir, se necessário, e concluir a missão.

## Sala

- Tem uma grade isométrica de 10 por 10.
- Cada bloco ocupa um espaço. Blocos não se sobrepõem nem saem da sala.
- A posição é livre e não muda o resultado: só as ligações importam.
- O jogador pode aproximar e mover a câmera.

## Blocos

| Bloco | Cor | Entradas | Saída |
|---|---|---|---|
| ENTRADA | Azul | Nenhuma | Um parâmetro da função |
| NÚMERO | Verde-água | Nenhuma | O número escolhido |
| SOMAR, SUBTRAIR, MULTIPLICAR, DIVIDIR | Laranja | A e B, números | Número |
| COMPARAR | Roxo | A e B, números | Verdadeiro ou falso |
| IF | Amarelo | Condição, valor se verdadeiro, valor se falso | O valor escolhido |
| RETORNAR | Verde | Um valor | Nenhuma: encerra a função |

- A missão define os blocos ENTRADA e um bloco RETORNAR. Eles já começam na sala e podem ser movidos, mas não removidos.
- COMPARAR oferece `==`, `!=`, `<`, `<=`, `>` e `>=`.
- As duas opções do IF devem ter o mesmo tipo.
- Além da cor, cada bloco tem formato e símbolo próprios, para não depender só da cor.

## Esteiras

- O jogador puxa a esteira de uma saída até uma entrada, e o jogo desenha o caminho.
- Uma entrada aceita só uma esteira. Uma saída pode alimentar várias.
- As esteiras podem se cruzar no desenho. O cruzamento não mistura valores.
- A ordem importa em subtração, divisão e comparação, por isso as entradas A e B são identificadas.
- Um bloco não pode depender do próprio resultado, direta ou indiretamente.

## Execução

O cálculo começa no RETORNAR e pede os valores de que precisa, bloco por bloco. Consequências:

- Blocos que não chegam ao RETORNAR não são executados. O jogo mostra um aviso.
- O IF calcula a condição e depois só o lado escolhido. O outro lado não é executado.

A animação mostra o caminho no sentido natural, das entradas até o RETORNAR.

## Código Python

O código é gerado da montagem e não pode ser editado.

```python
def maior(a, b):
    if a > b:
        return a
    else:
        return b
```

Quando o IF alimenta outra operação, o código usa a forma de uma linha:

```python
return (10 if total < 100 else 0) + total
```

## Mensagens de erro

| Situação | Exemplo |
|---|---|
| Entrada vazia | "O bloco SOMAR precisa de um valor na entrada B." |
| Tipo errado | "SOMAR recebe números, mas a esteira traz verdadeiro ou falso." |
| Ciclo | "Esta ligação faria o bloco depender dele mesmo." |
| Divisão por zero | "Não é possível dividir por zero. Confira a entrada B." |
| Resultado errado | "Com a = 4 e b = 6, o esperado era 5 e o resultado foi 10." |

## Missões

| # | Missão | Parâmetros | Resultado esperado | Novidade |
|---|---|---|---|---|
| 1 | Dobrar | `n` | `n` vezes 2 | ENTRADA, NÚMERO, RETORNAR |
| 2 | Somar | `a`, `b` | A soma | Dois parâmetros |
| 3 | Preço total | `preco`, `quantidade` | O valor da compra | Função com significado |
| 4 | Média | `a`, `b` | A média dos dois | Combinar operações |
| 5 | Desconto | `preco`, `desconto` | O preço após retirar a porcentagem de desconto | Ordem das operações |
| 6 | Maior de idade | `idade` | Verdadeiro a partir de 18 | COMPARAR |
| 7 | Maior de dois | `a`, `b` | O maior número | IF |
| 8 | Frete grátis | `total` | `total` a partir de 100; abaixo disso, `total` mais 10 | Tudo junto |

Cada missão tem vários casos de teste, incluindo limites como 17, 18 e 100. Uma resposta fixa não pode passar.

## Visual

Cartoon industrial em visão isométrica, com máquinas arredondadas, cores fortes e um robô instrutor. A arte é original: jogos existentes servem de inspiração, sem copiar personagens, marcas ou peças. Os prompts estão em [Prompts de arte](arte/prompts-flow.md).
