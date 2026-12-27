# Prompts de arte para o Google Flow

Prompts para gerar as imagens de referência do jogo.

## Como usar

1. Gere a imagem 1 até gostar do estilo. Use-a como **imagem de referência** em todas as outras.
2. Cole o bloco ESTILO no fim de cada prompt. Estão em inglês porque costuma funcionar melhor.
3. Salve o prompt junto da imagem escolhida. Elas são referência: a arte final ainda precisa de recorte e tamanho padronizado.
4. Símbolos e textos podem sair errados. No jogo, eles serão desenhados pelo código.

## ESTILO (cole no fim de todos)

```text
Style: original stylized 3D cartoon mobile strategy game art, isometric view from a fixed 30-degree angle, chunky rounded shapes, thick bevels, slightly exaggerated proportions, hand-painted textures, saturated colors, soft light from the top left, short soft shadow, clean readable silhouette. Friendly industrial robot factory theme. No text, no letters, no logos, no watermark.
```

## 1. Imagem principal (16:9)

```text
A single square factory room seen from above in isometric view, open roof, low metal walls, floor made of a clear square tile grid. On the floor, a few colorful cube-shaped machines are connected by conveyor belts. Small glowing crates travel on the belts from blue machines on the left to one large green machine on the right. A small friendly robot engineer watches the production. Plain dark blue-gray background.
```

## 2. Sala vazia (1:1)

```text
An empty square factory room in isometric view, open roof, low riveted metal walls on the two back sides only, front sides open. Floor with an evenly spaced 10 by 10 square tile grid in muted blue-gray, subtle wear. No machines, no characters, no objects on the floor. Centered, entire room visible, plain light gray background.
```

## 3. Família de blocos (16:9)

```text
A game asset sheet with six different cube-shaped factory machines in one row, evenly spaced, same size, same angle, each on a one-tile square base. From left to right: a blue machine with an open intake hatch; a teal machine with a round dial; an orange machine with two big gears; a purple machine shaped like a balance scale; a yellow machine with a railway switch lever and two gates; a large green machine with a shipping door. Each has small input sockets on the left and an output socket on the right. Plain light gray background.
```

## 4. Um bloco por vez (1:1)

```text
One single game asset, centered, full object visible: [DESCRIÇÃO]. It stands on a one-tile square metal base, with input sockets on the left side and one output socket on the right side, except where the description says there are none. Plain light gray background, nothing else in the image.
```

Troque `[DESCRIÇÃO]` por:

| Bloco | Descrição |
|---|---|
| ENTRADA | `a blue cube-shaped machine with an open intake hatch and no input sockets, glowing crates coming out` |
| NÚMERO | `a teal cube-shaped machine with a large round dial and no input sockets` |
| Soma | `an orange cube-shaped machine where two pipes merge into one, with a big plus-shaped gear on top` |
| Subtração | `an orange cube-shaped machine with a mechanical saw cutting a piece off a crate` |
| Multiplicação | `an orange cube-shaped machine with a stamping press producing several identical crates` |
| Divisão | `an orange cube-shaped machine with a blade splitting one crate into equal parts` |
| COMPARAR | `a purple cube-shaped machine with a balance scale on top and one green and one red lamp` |
| IF | `a yellow cube-shaped machine with a railway switch lever on top and two gates, one open and one closed` |
| RETORNAR | `a large green cube-shaped machine with a wide shipping door and a light beacon on top, no output socket` |

## 5. Esteiras (16:9)

```text
A game asset sheet of modular conveyor belt pieces, each fitting exactly one square tile, evenly spaced and separated: one straight piece, one 90-degree corner, one T-shaped splitter, one end piece. Dark rubber belt, yellow metal side rails, small arrow-shaped grooves showing direction. Same scale and angle for all pieces. Plain light gray background.
```

## 6. Pacotes (16:9)

```text
A game asset sheet with three small factory crates, evenly spaced, same size: an orange crate with a blank round label for numbers; a green glowing capsule meaning true; a red dim capsule meaning false. The two capsules must have clearly different shapes. Plain light gray background.
```

## 7. Robô instrutor (16:9)

```text
Character sheet of one original friendly robot engineer: short rounded body, big expressive screen eyes, orange safety helmet, small tool belt, white and orange metal. The same robot in four poses side by side: standing idle, pointing to the side, celebrating with arms up, confused scratching its helmet. Full body, consistent design and proportions. Plain light gray background.
```

## 8. Tela do jogo (16:9)

```text
Desktop game user interface mockup. In the center, an isometric factory room with colorful cube-shaped machines connected by conveyor belts. At the bottom, a horizontal bar with machine cards to choose from. On the left, a mission panel with blank lines. On the right, a dark code panel with blank colored lines. At the top right, one large green play button. Chunky rounded panels, clear hierarchy, lots of space around the room.
```
