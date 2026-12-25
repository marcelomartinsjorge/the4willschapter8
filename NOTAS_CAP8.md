# Capítulo VIII · Laura, a Lâmina · notas de entrega (v1)

*12/11/2026 · primeira versão completa: texto (PT e EN), seis momentos de jogo, codex, tela final. Imagens, sprites da Laura aos 36, o Maior e as vozes ainda são provisórios (ver MIDIAS_CAP8.md).*

---

## 1. O que o capítulo é

Laura, 36 anos, General-Rainha (o povo diz Lâmina), leva dois mil dos melhores de Redom à Boca Seca, uns três meses depois da morte do Simon nas Goelas. Seis partes, 54 páginas (as rotas escondem algumas), cerca de 25 a 35 minutos de leitura e jogo.

| Parte | Cartão | O que acontece | Jogo |
|---|---|---|---|
| I · O Prato Cheio | “Redom enterra os seus onde caem.” | O prato que volta cheio, Justine (rota), Dolores e a 21ª saída, Aubert (a Nymae sumiu), Markus fica, o templo, a laje com cal nova, o portão sul | — |
| II · A Estrada | “Exército conta lança. Deserto conta água.” | Laura come da panela dos soldados; Joseph quer a última campanha; a Nymae (rota do Cap. VII); água para onze dias | — |
| III · A Areia | “No deserto, quem carrega a água carrega o exército.” | Três noites de sabotagem, três suspeitos, a Lei da Lâmina; Laura começa a desconfiar da Madrinha | **Ler o corpo** (3×) |
| IV · As Goelas | “O posto das Goelas não tem muralha.” | Ansel mostra onde o Simon caiu, a roda, o túmulo (dois dedos no peito), Joseph pede para ficar, o Último Gole | **Girar a roda** |
| V · O Último Gole | “Quem chega chama de primeiro gole…” | 34 fogos; o chão bate em três; Varr e o Merrow; a tigela; a fila do amanhecer | **Ouvir o chão** |
| VI · O Dia Comido | “Dia ser comido, Maior nascer.” | A onda, o bronze, Varr mata a Nymae, o duelo, o eclipse, o Maior, os vivos | **O duelo**, **Erguer a espada**, **Ficar de pé**, **Contar os vivos** |

## 2. Decisões que vieram de você (todas aplicadas)

- Laura só sabe que a Nymae fugiu; a desconfiança nasce na marcha. Por isso o Markus fica, com a Capital e com a costa (a04).
- A sabotagem é real e lenta: cochos secos, barril salgado, odres dos feridos **secos por dentro e sem furo**, tinas da forja. A pista de que “não é gente” é essa.
- A desconfiança da Madrinha começa na Parte III (noite 2: “Penso nisso pela primeira vez aqui, com areia nos dentes”; noite 3: o livro de lendas, “nunca tem o mesmo rosto duas vezes”).
- Nas Goelas: o Ansel em pessoa (ou um soldado do posto, se a Laura mandou executar o Ansel na segunda noite da caça; no Cap. VII ele não morre) e o túmulo no alto do muro velho dos Grakh, de onde se vê a roda. O gesto dos dois dedos é no túmulo, não contra o Kronk.
- Desmascarou cedo → a água e o bronze chegam cedo, e os Grakh atacam com o grande na frente (rota A). Não desmascarou → Redom carrega, a onda pega a carga no meio do vale, o bronze chega depois (rota B).
- Kronk apanha muito; o corte final é atrás da coxa; nada de “manco” fora do duelo. O eclipse interrompe; aparece o Maior.
- Laura não estava na morte do pai: as últimas palavras dele chegaram “pelos que voltaram… Eu estava atrás da porta” (d01). Joseph não estava lá.
- General-Rainha é o título oficial (Aubert, o padre, o Markus fora da rota de consorte); “Lâmina” é como a tropa a chama.
- O último poço: **Último Gole** nos mapas de Redom, **Primeiro Gole** para quem chega de fora.
- Queimados é um povo: nenhum guia. Redom conhece o caminho das campanhas.
- O cavalo não morre. Laura tem voz nova (mais madura).

## 3. Os sistemas

### 3.1 O coração de pedra
- O pulso da Laura fica perto de **52** (`st.base`). Abaixo de 64 o ícone fica cinza e a tela não aperta; abaixo de 68 a batida não se ouve.
- Três disparos, por página: **Dolores** (108), **o túmulo** (116), **o Maior** (166). Sobe rápido, desce devagar.
- Depois do sangue no duelo, a base vira **78**; depois do Maior, **70**. O capítulo seguinte lê isso em `aqv_estado.cap8`.
- No duelo, o pulso estreita as janelas do anel (como nos Caps. II e IV). Perto de 52 elas são largas: é a vantagem da Lâmina.

### 3.2 A caça (Parte III)
- O rosto que ela usa vem do Cap. VII (`cap7.disfarce`: estrebaria → Wil, forja → Bram, Ilse, Nell). As três noites são o lugar dela mais dois sorteados, em ordem sorteada.
- Cada noite: dois ou três suspeitos (quem dorme no lugar, mais um engano: Tasso, que vende água de verdade, ou Ansel, ou a Nymae do Cap. VII). O jogador lê **um** suspeito, com **quatro olhares** em seis lugares do corpo (testa, orelhas, boca, pescoço, mãos, pulso).
- Gente mostra gente (suor, orelha que esquenta, pulso de medo). Ela mostra o que não é de gente: **testa seca, sal na boca, escama no pescoço, pulso rachado**. Duas dessas pistas = “Sei onde olhar” na fila.
- A Nymae do Cap. VII é um engano honesto: mostra escama e nadadeira de verdade, porque é Nymae.
- **Executar** quem é ela → ela sai da corrente deixando a roupa com sal, e volta de dentro de um poço seco no amanhecer (rota A). Executar inocente → a tropa fica fria; a moral cai e menos gente volta.

### 3.3 Quantos voltam
~~`38 + 31 (rota A) + {12, 6, 0} (moral) + 8 (vigia dobrada) + 8 (água guardada na noite certa)`. Vai de 38 a 97.~~ **Substituída na v3:** `26 + 14 + {8, 4, 0} + 6 + 6`, de 26 a 60 (ver a seção v3). O número aparece por extenso na contagem final e define as rajadas do Maior (3, 4 ou 5).

### 3.4 Os jogos
| Jogo | Página | Mecânica | O que o texto lê depois |
|---|---|---|---|
| Ler o corpo | c0, c1, c2 | Escolher um suspeito; 4 olhares em 6 lugares | `st.leituras`, `st.lidoNoite`; “o que vi não é de gente” |
| Girar a roda | d04 | Segurar para girar; o rangido a cada meia volta; 12 voltas enchem o balde | 1–3, 4–11 ou 12 voltas |
| Ouvir o chão | e02 | Três batidas e um silêncio, no meio do vento; o primeiro ciclo só se ouve | 6+ acertos = o presságio volta em f03 |
| O duelo | f06 | Motor dos Caps. II/IV: menu (estocada, corte, finta, respirar, rodear), anel, ↑ escudo / ↓ passo lateral. Três fases; a fúria faz a Laura sangrar (“Assobio! Assobio sangrar!”); o fim é sempre passo lateral + corte na coxa | pontos; base 78 |
| Erguer a espada | f07 | Segurar: a espada sobe, mas o sol é comido antes de ela chegar lá | — |
| Ficar de pé | f09 | Sobreviver ao Maior e chamar as rajadas. Pulso ≥130: a ordem sai tremida (“Sol… soltem!”) e atrasa. A mão no ombro (Cap. III, 3+ correções) e a coragem do templo baixam o pulso uma vez cada | deslizes na tela final |
| Contar os vivos | f11 | Segurar para andar; Ansel, Varr e o intendente passam; contar duas vezes | o número por extenso |

## 4. Rotas e estado

- **Lê dos capítulos anteriores:** Cap. II (promessa), III (correções), IV (mãe/cinco mentiras, Varr e o Merrow, consorte), VI (o rangido, quem estava ao lado do Kronk: Ikk, Dorgh), VII (consorte, fuga, chefes da trégua, disfarce, rosto da coluna, Nymae, intendente, alarme, confissão, semente).
- **Escreve em `aqv_estado.cap8`:** mãe, prece, espada, Nymae, noites, leituras, mortos e inocentes, moral, fuga, desmascarou, rota, Joseph (ficou/morreu), Ansel, presságio, vigia, roda, duelo, Maior, sobreviventes, base do pulso, pontos.
- Testado de ponta a ponta em três rotas (headless, sem erro de JavaScript):
  - **A:** Laura executa a pessoa certa na noite 3 → fuga → onda na crista → 97 voltam (números da v1; na fórmula atual: A 60, B 42, C 56).
  - **B:** guarda tudo e não aponta ninguém → onda no meio da carga → 60 voltam.
  - **C (EN):** guarda tudo e aponta a pessoa certa na fila → o rosto escorrega → 91 voltam.

## 5. Geografia (nota)
O codex do Cap. V diz que a Boca Seca é o deserto **do sul**; o Cap. VII manda o Pira **para o norte**. O texto do VIII não usa bússola para o Último Gole: só “dois dias além das Goelas”, “antes de o deserto acabar”, e o bronze vem **do poente**. Quando a geografia for fechada, nenhuma frase precisa mudar.

## 6. Prompt Mestre (Etapas 0 a 6c)

### 6.1 Etapa 0 · checagem antes → depois
| | Antes | Depois |
|---|---|---|
| Muletas acima de 10 | 0 | 0 |
| Pior muleta | ninguém 5 | ninguém 4 |
| Grupos de molde ACIMA | 17 | **2** (ver D1 e D2) |

O relatório final está em `checagem_cap8.md`. O que foi cortado ou reescrito nesta passada (resumo): “o Grakh grande” de 12 para 4 linhas; “a Boca Seca” no texto de 9 para 3 (e os verbetes de Queimados e Tacets saíram do codex, porque nenhuma palavra do capítulo leva a eles); “os dois mil”, “cela da Ala Funda”, “diante da coluna”, “porta da cerca”, “desde a notícia”, “homens/soldado da Terceira”, “moça da cozinha”, “tenda dos feridos”, “o pulso desce” abaixo do limite; as três falas do Varr com a mesma abertura viraram uma linha fixa + a variante; “Aos dezesseis você” não aparece mais duas vezes na mesma tela; “as orelhas não mudam” virou cinco jeitos diferentes; a epígrafe da Parte VI deixou de antecipar a fala da Nymae (“…e a Boca Seca bebe todos” só aparece na boca dela).

### 6.2 Decisões para você (D)
- **D1 · “da Boca Seca”.** Nome próprio do lugar. No texto do capítulo sobraram 3 linhas (o cartão da Parte III virou “A Areia”), abaixo do limite. O grupo que ainda trava está **só nos verbetes de codex herdados dos Caps. V a VII** (Goelas, Boca Seca, Grakh), sem mudança. Proposta: declarar no bloco `motivos cap08` → `Boca Seca | nome do lugar; a fala da Nymae (f01a) e o eco “A Boca Seca bebeu a dela também” (f05)`.
- **D2 · “o Grakh grande”.** É o nome que a Laura dá ao Kronk (ela não sabe o nome dele). Ficaram 4 linhas: a opção do templo, o reconhecimento na carga (rota B) ou na subida da duna (rota A), que nunca aparecem juntos, e o fecho “Derrubei o Grakh grande. Ou derrubei um grande, e o grande era o outro.”, que precisa da repetição. Proposta: declarar como motivo.

### 6.3 Blocos propostos para o Anexo A (só regras de escrita)
```motivos cap08
Boca Seca | D1 · nome do lugar; a fala da Nymae e o eco dela
o Grakh grande | D2 · o nome que a Laura dá ao Kronk; fecho em f10
Firmes! É só o escuro! Segurem a linha! | as últimas palavras do pai (d01), gritadas pela Laura no eclipse (f07b)
Aos dezesseis | a Laura de 16 nos Caps. II e IV (Dolores, o templo, a espada que pesa)
conto | a Laura conta: dias, pulso, companhias, fogos, vivos (verbo literal, nunca figurado)
```
```gestos cap08
nomes: Markus, Joseph, Simon, Justine, Dolores, Varr, Ansel, Aubert, Nell, Wil, Bram, Ilse, Tasso
pelo nariz | Markus
dois dedos no peito | Simon, Laura
pena entre os dentes | Justine
polegar pelos calos | Justine, Dolores
gira o anel no dedo | Joseph
gira o odre | Joseph
conta as velas | Aubert
bate no meu ombro com o punho | Varr
```
Ligação declarada: os **dois dedos no peito** são do Simon (Ansel conta, d03) e a Laura completa o gesto no túmulo (d05). É o ponto da cena.

**Travas do capítulo:** “Lâmina” só na boca da tropa e no texto da Laura sobre si; “General-Rainha” na boca de quem é formal (Aubert, o padre, o Markus fora da rota de consorte). A Laura nunca diz “Kronk”, “Tacets” nem “Madrinha” como nome de quem está na frente dela: são “o Grakh grande”, “homens de bronze”, “a Nymae”. A Madrinha aparece só no livro de lendas lido aos catorze anos.

### 6.4 Etapa 6c (jogar como jogador)
Leitura corrida da rota B em `leitura_rota_B.md` (todo texto, na ordem, com as opções). O que a leitura achou e já foi corrigido:
- Markus: a fala “Você ainda não escolheu o dia” parecia da Laura e contradizia “o dia era meu”. Agora é dele, com gesto.
- “Joseph… abri a linha dos Grakh **nesta areia**” no primeiro dia de estrada, longe da areia → “no deserto”.
- c9: “Levanta **sozinho**” depois de “Uma moça da cozinha” → frase sem gênero.
- Decisão da noite: “Esta noite, li Wil” (a leitura é de manhã) → “O nome que eu tenho é Wil.”; “Pôr dois guardas **em a** estrebaria” → “na estrebaria”; “ao lado **de a**” → “da”.
- “Ele ri sozinho” no Varr: o gesto é do Joseph → “Ele bate no meu ombro com o punho”.
- d01: “Meu irmão morreu aqui faz noventa e dois dias” não fechava com os 81 dias desde a notícia → “A notícia levou oito dias até a Capital. Eu levei onze.”
- Dolores: “acende a vela… **até ao** meio-dia” (forma de Portugal) → “deixa uma vela acesa ao lado dela, de dia também”.

## 7. Pendências
- **Imagens** de todas as páginas, **retratos** dos suspeitos, **sprites da Laura aos 36** (hoje o duelo usa as poses do Laus como provisório) e **o Maior** (hoje é o Kronk em cinza, ampliado): ver MIDIAS_CAP8.md.
- **Vozes:** L01 a L07b (ver MIDIAS). Sem arquivo, o texto segue sem som.
- **Sons novos:** o riso do Maior; a água subindo de um poço (a onda); o resto já existe na pasta.
- **Cap. IX:** o botão do fim aponta para “Capítulo IX · Aheryn” sem link (`proximo.url` vazio).

---

## v2 · 12/11/2026 · o feedback das Partes I a III

**Aplicado do seu texto (com ajuste de português):** epígrafe da Parte I (“os seus guerreiros”); a01 sem a contagem dupla (a sede de vingança, a Capital Branca vista da cadeira); a mãe com a fala nova e três respostas da Laura (eu volto / pelo Simon / o Torneio), a resposta dela muda com a Consorte (Justine, Markus ou nenhuma), e uma segunda escolha (prometer comer ou rezar), que fecha com o beijo na mão; Aubert sem a leitura de orelha, com o detalhe da fuga do Cap. VII mantido numa linha; Markus com a espada reforjada e a versão de consorte (a revanche só aparece com ele, porque no Cap. IV ela só acontece se a Laura visitou o Markus); o templo com Força para a mãe / Matar o Grakh grande / Perdão (é o perdão que faz o ombro pesar, e é ele que ajuda diante do Maior); epígrafe da Parte II na boca do Kassian; a fila da panela com três tigelas e a escolha do vinho do Joseph (prometer / proibir → “Bah!” → ordem ou deixar / não responder); a Nymae com a fala nova.

**Novo jogo: O quarto dela** (a06b). Tocar na esteira (fria, nunca usada), na bacia (crosta de sal), na janela (muro cego) e na laje (balança). Levantar a laje mostra a cisterna; a Laura manda o Markus seguir a água. Fica em `aqv_estado.cap8.laje` para o Cap. IX.

**A caça, reescrita** (as dúvidas sobre Nell, Wil e Bram): o problema era real. Os nomes só apareciam dentro do jogo, e a decisão falava de alguém que o texto nunca apresentou. Agora:
1. A página da noite mostra o estrago, e a Laura manda trazer todos os que dormiram perto do lugar. Na primeira noite ela diz: “Servo não se conta, e eu nunca soube o nome de nenhum. Hoje, pergunto.”
2. O texto apresenta cada um: “São Nell, que serve a panela da cozinha, e Ansel, o sentinela, que fazia a ronda daquele lado.” Ela pergunta, dura, o que aconteceu, e ninguém responde.
3. **Ler o corpo:** todos os suspeitos da noite lado a lado, seis olhares para dividir entre eles.
4. **A Lei:** a Laura resume o que viu de cada um (“Em Nell, o que eu vi não é de gente.” / “Tasso mentiu sobre a água.”) e o jogador escolhe quem executar, ou põe guardas e espera.
- Quem são: em cada noite vem o servo que dorme naquele lugar (Wil na estrebaria, Nell na cozinha, Ilse com os feridos, Bram na forja) e um engano (Tasso, que vende água de verdade; o Ansel; a Nymae, se ela veio). **Um dos quatro servos é a Nymae disfarçada**: é o rosto que ela roubou no Cap. VII. Só ela mostra o que não é de gente (testa seca, sal na boca, escama no pescoço, pulso rachado).
- A Nymae do Cap. VII (a lavadeira com argola) e a Nell são pessoas diferentes. A Nymae só aparece se ela veio na coluna no Cap. VII.

**Justine:** a cena dela existe (a capela, a vírgula “e voltar”, as duas velas) e só aparece quando ela é a Consorte. A leitura que você recebeu era da rota com o Markus.

**O túmulo do pai:** nas Goelas, depois do Simon, a Laura vê um túmulo mais velho no pé do muro e pode descer (escolha). Kassian, o General-Rei, que ela conheceu “de costas, num cavalo saindo pelo portão sul”.

**A espada do Simon:** se ela leva, não finca mais no túmulo. Encosta o cabo nas pedras (“Ela volta suja, irmão”), desembainha diante do Grakh grande, e é com ela que abre a coxa dele.

**Menos conta no resto do capítulo:** saíram a pedra contada no poço seco, a tenda contando companhias e sargentos, o “Somem antes do sete”, o “Conto outra vez” no fim, e o intendente conferindo em vez de contar. Ficaram as contas que carregam alguma coisa: o portão sul, os fogos (trinta e quatro contra trezentos), os vivos no fim, e a mãe.

**Mais da Laura por dentro, no seu tom:** “Bebo também. A outra sede continua.” (Goelas), “Amanhã eu vejo a cara de quem matou o Simon.” (a véspera), “É o grande do Ansel. Não preciso perguntar.” e o laranjal antes de erguer a espada.

**“Oprato”:** no jogo, o “O” é a letra capitular grande, desenhada separada do resto. Na leitura corrida que eu extraí da tela ela saiu colada. Na tela está certo.

**Os números [1], [2], [3]…:** são as posições internas das páginas na rota jogada. Páginas que a rota pula (a Justine, na rota do Markus) não aparecem, por isso saltou do [1] para o [3].

---

## v3 · 13/11/2026 · o feedback das Partes IV a VI e a cena da Justine

### O que entrou do seu texto (com ajuste de português)
- **Justine (a02/a02b), reescrita inteira:** a poeta mais famosa de Redom; "Veio fazer as pazes com a sua fé?" / "Vim te ver" / ela franze a testa; o polegar nos calos; "Tenho saudade"; "Você sabe por que estive distante"; **"Você ama mais a mim ou o seu título?"**. Três respostas (você / uma coisa não tem a ver com a outra / o dever primeiro). Nas duas primeiras ela pede "promete que vai sossegar?" e vem a segunda escolha: **Prometo** → o beijo longo, "Eu te amo, Laura" / "Sempre te amei, minha Justine", e ela sai querendo olhar para trás; **Não prometo** ou **o dever** → "Ótimo… boa viagem, Lâmina", e ela vai embora. Grava `cap8.justine` = `prometeu` / `naoPrometeu` / `dever`.
- **d01:** "num dia de eclipse"; "A notícia levou oito dias até a Capital, e eu levei noventa e dois para chegar aqui. Parece que tudo aconteceu na mesma semana."
- **d03:** a variante para quando, no Cap. VI, o Kronk **não esperou** (rangido `acabar`): "o grande desceu a maça antes de ele bater. Nem isso deixaram ele pedir."
- **d04 (a roda):** foi para montar esta roda que o Simon veio às Goelas. Depois do jogo, o mundo fica em silêncio, o laranjal, os olhos molhados (a última vez foi antes do Torneio), e "Chorar na frente dos meus homens… seria trair a Juíza e o Cavaleiro. Me recomponho."
- **d06 (Joseph):** saiu a linha "Naquele tempo eu estava no seu caminho"; ele gira o anel e espera a resposta.
- **d07:** três dias, se forem rápidos; depois do poço o chão vira rocha vulcânica, até os picos onde dorme **Azrahekt, o Sol Faminto** (nome da Bíblia); "Nem os Grakh vivem lá"; a corneta toca e a coluna marcha forçada.
- **Epígrafe da Parte V:** "A última chance de beber água para quem segue adiante. E ela tem gosto de ovo podre." · *Teodric Vane, explorador de Redom* (nome inventado; troque se quiser).
- **e01:** 34 fogos para a Laura, 37 para o Varr, "Não faz diferença", e os mais de trezentos de vinte anos atrás.
- **e03 (Varr):** a mão no ombro dela como num soldado dele; "Eu queria uma canção"; três respostas (canção e vingança / não existe canção para dois mil / foco). As linhas do Merrow ("Amanhã eu pago, Laus da Casa Merrow") **só se, no Cap. IV, a Laura deixou o Varr copiar**. Nova página e03b: ele vai dormir com a Terceira.
- **f01b:** "Não só mais alto: mais musculoso também. O tipo de desvantagem que nunca foi desvantagem para mim. É por você, Simon" (+ "E por você, pai" se ela visitou o túmulo). Na rota A a mesma ideia vem em f04, com "O líder deles".
- **f02b:** "É ela." + a ordem de matá-la antes de tudo.
- **f03:** atordoada; "Dez. Vinte. Cem? Mais."; saiu "A água não derruba bronze"; entrou **"Que merda está acontecendo?!"**.
- **f05 (a Madrinha), como você escreveu:** o chicote de água gigante, dez homens por chicotada, a água acaba depois de umas dez; o Varr chega com seis (o primeiro morre, o segundo some na lama); a espada dele entra embaixo do braço, nas costelas; ela corta a garganta do soldado que tentava degolá-la; ferida, dança e corta homens como papel; o Varr abre o crânio dela de cima. **A luta acontece no caos do bronze:** "Só não somos mais porque metade da coluna está de frente para o bronze, e de costas para ela."
- **f06/f07:** "e porque eles sabem que eu quero ele"; nos olhos dele, a vontade de matar; "finalmente cai"; mais sangue dentro da armadura amassada; "Odeio mentir… quase fui derrotada. Mas venci."; o alívio que ela não sentia desde o Joseph no Torneio Real. "Foi um excelente adversário…"; "Ergo a espada, ainda olhando para ele"; o chão escurece como se um dragão passasse, mas a sombra não passa; **"— Eclipse! Eclipse!"**.
- **f08/f09 (o Maior):** "o dia que virou noite" (o "dia comido" ficou para a boca dos Grakh); "Uma aberração"; "muito maior"; músculos onde nenhum Grakh tem; a flecha entra e "Os olhos dele estão em mim"; **o Joseph partido ao meio com o cavalo** pela mão-garra (só se ele veio); centenas de flechas, ele ri e tenta levantar, o corpo cede devagar, a luz fraca por dentro que desfaz a carne; **"Essa besta não era do nosso mundo."**
- **f10 (o campo):** o último bronze se arrastando até ser desmontado; **nenhum Tacet e nenhum Grakh recuou**; bronze espatifado de ponta a ponta, os nossos e os deles uns sobre os outros, **quase dois mil dos nossos**; o corpo da Madrinha se desfazendo na mesma luz do Maior; o Kronk caído, virado para os acampamentos.
- **f12:** sem a cena do Kronk. A luta termina com ele ainda caído onde está (f10), e o capítulo volta para as Goelas sem mostrar ninguém levá-lo. Fica em aberto para o Cap. IX.

### Ajustes meus
- **A luta de três lados (nova página f03b, entre f04 e f05):** a Terceira contra o bronze ("— Nas juntas! Martelos nas juntas!"), os Grakh chegando por trás, e a água dela por cima. Deixa evidente que tudo acontece ao mesmo tempo, como você pediu.
- **"Madrinha" ou "a Nymae":** se no Cap. VII a Madrinha contou à Laura como a chamam na Orla, o capítulo inteiro diz **"a Madrinha"**; senão, "a Nymae" (e "a Nymae conjuradora" na batalha). A palavra "hóspede" saiu do capítulo inteiro, incluindo as falas do Aubert e do padre e as notas do resumo. Para isso o Cap. VII ganhou uma marca nova (`interrogatorio.nome`): **é preciso subir o patch do Cap. VII** (comandos no fim da resposta).
- **Efeitos de tela (novo, `livro8.js` + `cap8.css`):** tremor, clarão, água varrendo a tela, sangue pulsando na borda, bronze (tremor em quatro), apagão, e o **eclipse que escurece a tela e só sai quando o sol volta** (páginas `escuro: true`). Disparam no parágrafo certo, junto com os sons. Vibram o celular no tremor e na onda.
- **Vídeo de fundo:** todas as páginas grandes aceitam um `.mp4` (com `.webm` reserva). Sem o arquivo, fica a imagem. As rotas foram corrigidas para `.mp4`.
- **Dublagem:** de 9 para **31 falas da Laura** (todas as escolhas faladas, os gritos da batalha, os pensamentos do pico). O motor agora aceita voz que muda com a rota ("É por você, Simon" com ou sem o pai).
- **Quantos voltam:** `26 + 14 (rota A) + {8, 4, 0} (moral) + 6 (vigia) + 6 (água guardada)`, de 26 a 60. Rajadas do Maior: 48+ → 3; 36+ → 4; menos → 5.
- **Repetições:** o checador passou com zero grupo acima no texto do capítulo. Variei "a cela da Ala Funda" (agora três jeitos: a tocha da Ala Funda, a tarde inteira na Ala Funda, a cara atrás das grades), "olha para mim", "a minha mãe", "dedos no peito", "tem gosto de", "o Grakh grande" (o fecho de f10 virou "Derrubei o líder deles. Ou derrubei um grande, e o grande era o outro.").

### Decisões que continuam com você
- **D1 · "da Boca Seca"**: o único grupo que ainda trava o checador, **só nos verbetes de codex herdados dos Caps. V a VII**. Proposta: declarar como motivo (é o nome do lugar).
- **D2 · resolvido.** "O Grakh grande" caiu para o limite; não precisa mais de motivo.
- **Teodric Vane:** o explorador da epígrafe é invenção minha. Se a Bíblia tiver um explorador de Redom, troco.

### Blocos para o Anexo A (substituem os da v1)
```motivos cap08
Boca Seca | D1 · nome do lugar; a fala da Madrinha e o eco dela (f05)
Firmes! É só o escuro! Segurem a linha! | as últimas palavras do pai (d01), gritadas pela Laura no eclipse (f07b)
Aos dezesseis | a Laura de 16 nos Caps. II e IV (Dolores, o templo, a espada que pesa)
É por você, Simon | aparece em f01b (rota B) ou f04 (rota A), nunca nas duas
```
```gestos cap08
nomes: Markus, Joseph, Simon, Justine, Dolores, Varr, Ansel, Aubert, Nell, Wil, Bram, Ilse, Tasso
pelo nariz | Markus
dois dedos | Simon, Laura
pena entre os dentes | Justine
polegar pelos calos | Justine, Dolores
gira o anel | Joseph
mão no ombro | Varr
```
**Travas atualizadas:** a Laura chama a conjuradora de "a Madrinha" só se ouviu o nome no Cap. VII; senão "a Nymae"/"a conjuradora". Nunca diz "Kronk" nem "Tacets": "o Grakh grande"/"o líder deles", "homens de bronze".

### Testes
Três rotas jogadas do começo ao fim no navegador, sem erro de JavaScript: **A** (Justine, Prometo, executa a pessoa certa, ela foge) → 60 voltam; **B** (guarda tudo, ninguém apontado, Redom ataca) → 42; **C** (EN, aponta a pessoa certa na fila, Joseph fica) → 56. Leituras corridas em `leitura_rota_A/B/C.md`.

### Pendências
- Toda a mídia nova: ver **MIDIAS_CAP8.md** (fichas, imagens, 15 vídeos, 22 sons novos, 31 falas).
- Sprites da Laura aos 36 e do Maior: quando chegarem, eu acerto o eixo e a base das poses no `duelo8.js`.
- **Cap. IX:** o botão do fim continua sem link.

### Atualização das ferramentas (13/11/2026, mais tarde)
O `MIDIAS_CAP8.md` foi refeito com as ferramentas atuais: **Flow com Personagens (`@nome`) + Nano Banana** para imagens, **Omni Flash (Frames/Ingredientes)** para vídeo, **ElevenLabs Eleven v4** para as falas (tags livres, sem SSML, dá para gerar direto em pt-BR) e **Sound Effects v3** para os sons. A pesquisa anterior estava desatualizada (Veo 3.1, Eleven v3).

### Mais imagens nos ramos (13/11/2026)
Você apontou, com razão, que a conversa da Justine ficava presa numa imagem só. Agora **cada ramo que muda a cena tem a sua imagem**, e o jogo troca sozinho no momento da escolha (as imagens de ramo aparecem na hora em que o jogador responde):
- **Justine:** a cena virou 4 páginas (a02 ela sozinha escrevendo → a02a as duas lado a lado, de mãos dadas → a02b a promessa → a02c a porta) mais as imagens dos finais: o **beijo** (Prometo) e a **saída fria** (Não prometo ou o dever).
- **Mãe:** mãos dadas (qualquer resposta) e o corredor (a promessa de comer ou rezar).
- **Markus:** levar a espada (ele entrega a lâmina) × deixar (ele a segura como numa vigília).
- **Joseph na estrada:** brinde × recusa × bebe sozinho. **Joseph no posto:** fica × vai.
- **Varr:** a canção e a vingança × a mão que se solta; e ele indo dormir com a Terceira (e03b).
- **O fim:** a página final (f12) virou duas: a volta (f12, com vídeo) e o portão com a tigela (f13), com uma imagem se o Joseph voltou e outra se ele ficou.
Total: **18 imagens novas** (todas no `MIDIAS_CAP8.md`, com personagem entre parênteses e o `@` do Flow). Até chegarem, o jogo mostra uma tela escura com o nome do arquivo. Rotas A, B e C jogadas de novo sem erro.

### As imagens chegaram (13/11/2026, noite)
64 imagens instaladas, em 1920 px. O que mudou por causa delas:
- **b03** usa a Laura diante das dunas (`b03-laura`). **f07b** usa a luta no eclipse (`f-eclipse-luta`, com vídeo opcional novo). `og-cover` virou a capa.
- **Texto ajustado à imagem:**
  - O quarto da Nymae tem **um catre**, não uma esteira (texto da página e do minijogo).
  - No túmulo do Simon, o estandarte está **no alto do cabo, com a ponta rasgada pelo vento**, não enrolado.
  - No fim, na rota em que o Joseph ficou no posto, é **ele** quem põe a tigela na mão dela ("Ele vem até mim e põe uma tigela na minha mão, sem dizer nada").
- **Minijogo "O quarto dela":** os pontos foram reposicionados em cima do catre, da bacia, da janela e da laje iluminada. O palco agora tem a proporção da imagem: no computador cobre a tela, no celular em pé aparece inteiro, e os pontos não saem do lugar.
- **Enquadramento:** o ponto de foco de cada imagem foi acertado para o personagem não ser cortado no celular.
- **Faltam:** `duelo-fundo` (a atual é do Cap. VI), `codex-picos-de-cinza` (hoje é cópia), os sprites, os vídeos, os sons e as falas. Opcionais: refazer `f-eclipse` (inimigos em fila no meio de Redom) e a maça do Kronk (de ferro em vez de pedra).


## Revisão externa · 14/11/2026
- **Ansel:** ele não morre no Cap. VII. Só morre se a Laura mandar executá-lo na segunda noite da caça (é o engano da noite 2), e `anselVivo` lê `st.mortos`, que a caça preenche antes das Goelas. O código estava certo; a nota antiga dizia "Cap. VII" por engano e foi corrigida.
- **Dias:** "eu levei noventa e dois para chegar aqui" parecia tempo de viagem. Agora: "Eu levei oitenta e um para sair de lá, e onze para chegar aqui."
- **Sobreviventes:** a fórmula da v1 (38–97) estava riscada só pela seção v3; agora está marcada como substituída no próprio lugar. Canônica: 26–60. Rota A até 60, rota B até 46.
- **Pistas:** mantidas. A pergunta do jogo não é "Madrinha ou Nymae", é "qual destes humanos tem corpo de Nymae". As pistas fortes (testa, boca, pescoço, pulso) são justamente as que nos humanos mostram gente (suor, lábio rachado, queimadura, pulso rápido). A aguadeira Nymae da noite 3 é a armadilha: mostra o que é ser Nymae, mas é inocente, e nunca conta para `sabeOnde`.
- **Cisterna:** a laje agora mostra uma boca de pedra na parede do fundo, por onde a água escorre com cheiro de esgoto.
- **Polimentos:** "Ele vai me mostrar o lugar."; "Li aos catorze anos. Na página seguinte vinha o dragão do norte."

## Vídeos cortados de 16 para 8 · 14/11/2026
Vídeo é para cena impactante; paisagem e momento parado ficam com a imagem. **Ficam (8):** f-rosto, f-carga, f-onda, f-bronze, f-kronk, f-eclipse, f-eclipse-luta, f-maior. **Saem (8):** d01-goelas, d05-tumulo, e01-fogos, f-pira, f-linha, f-varr, f-depois, f-recuo. As páginas deles continuam com a imagem e o zoom lento.

## v6 · 14/11/2026 · as últimas imagens, os vídeos e os duelos
- **Imagens instaladas:** `duelo-fundo`, `maior-fundo`, `codex-picos-de-cinza`, `codex-ultimo-gole` e os retratos `varr`, `intendente`, `grisalho` (Tasso), `ansel`.
- **Vídeos (5):**
  - `f-maior` toma o lugar da imagem no f08 e no f09. No f08 o **som do próprio vídeo** toca uma vez (o fundo do capítulo abaixa); depois o vídeo segue mudo, em loop. Os efeitos `maior-chega` e `maior-riso` saíram, porque o vídeo já tem esse som.
  - `f-kronk`: a imagem do f06 fica. O vídeo vira **cena de abertura do duelo**: ao apertar o botão do minijogo, ele toca em tela cheia com som, com "Pular ›", e o duelo começa quando acaba.
  - `f-bronze` e `f-carga` tomam o lugar da imagem (mudos, em loop).
  - `f-rosto`: a imagem do f01a fica. O vídeo toca **uma vez, em tela cheia e com som, antes da página aparecer**, e depois fica no botão "▶ Ver a cena". O efeito `rosto-escorrega` saiu.
  - Os outros (onda, eclipse, eclipse-luta) não vão existir; as páginas ficam com a imagem.
- **Duelos refeitos com os sprites novos** (Laura aos 36, 8 poses; o Maior, 5 poses, recortadas do fundo verde):
  - os corpos se mexem: a Laura avança no golpe, recua no escudo, é jogada para trás na marca; o inimigo recua quando apanha e avança no ataque; o Maior respira e se inclina para trás antes de bater;
  - câmera: zoom de soco e uma parada de frações de segundo no impacto (mais forte no golpe perfeito e no escudo contra o pesado); faíscas no escudo, areia nos pés, o risco branco da lâmina;
  - o golpe pesado segurado no escudo usa a pose `impacto` (a Laura de joelho sob o escudo);
  - o pulso acima de 100 pinta as bordas de vermelho, batendo no ritmo do coração;
  - as flechas da rajada caem em arco e se cravam no Maior;
  - os finais (o corte na coxa do Kronk e a última rajada no Maior) entram em câmera lenta, com faixas de cinema e a cor sumindo; quando o corpo cai, a areia sobe;
  - no celular em pé, o palco vira uma faixa onde os dois aparecem inteiros (antes cortava os dois).
- **MIDIAS_CAP8.md** agora tem só som: 19 efeitos novos, 4 upgrades, 7 ambientes (com prompt) e a dublagem.

## v7 · 14/11/2026 · 24 falas novas da Laura
L21–L40d (ver MIDIAS §4). O livro ganhou `vozes` por página (`em: [trecho PT, trecho EN]` toca quando o parágrafo que contém o trecho aparece, e só nas partidas em que ele aparece) e voz de opção em lista (`voz: [{ voz, em }]`, para falas que estão no resultado da escolha). Testado nas três rotas: 23 das 24 tocaram nos pontos certos; a L27 (espada no túmulo do Simon) só toca se a Laura levou a espada, ramo que as rotas de teste não percorrem.

## v8 · 14/11/2026 · dublagem e sons no livro
- 53 falas da Laura instaladas (falta só a `L09b`; a `L17b` usa a `L17a` provisoriamente). Tratamento por lugar: capela com eco de pedra, palácio com sala pequena, Goelas e acampamento secos, gritos de batalha com elmo + eco do vale, pensamentos próximos e quentes, e o "Simon." da L03 voltando das paredes das Goelas. Volume nivelado (-19 LUFS falas, -20 pensamentos, -16 gritos).
- Efeitos: 3 gerados pelo Marcelo; 16 montados com sons dos Caps. II–VII (mistura, altura, eco, recorte); 1 novo (`linha-fecha`: o exército responde ao "Segurem a linha!" e os escudos fecham).
- Ambientes: ficam os dos capítulos anteriores.


## v9 — som e voz só depois de um toque
- Regra: nada de som/dublagem solto por estimativa de leitura. Todo som ou fala amarrado a um parágrafo depois do primeiro ganha um "Continuar" antes e só toca no toque do leitor. Vale para páginas (`vozes`, `sons`), resultados de escolhas (voz com `em`) e o que vem depois dos minigames (`sonsDepois` com p>0; paradas a 1 parágrafo de distância se fundem).
- Permanecem na abertura da página (a virada é o toque): falas/sons no 1º parágrafo e a fala da própria Laura ao escolher.
- a01: `L01` abre a página; `L01b` (resto do parágrafo da bandeja, instalado e tratado como pensamento) toca depois do Continuar; `L21` depois de outro Continuar.
- Testes: rotas A/B/C com 0 erros (83, 82 e 79 passos).

## v10 — feedback humano (1ª partida do Marcelo)
- **A caça refeita.** A Madrinha não escapa mais de corrente nenhuma (`fugiu()` sempre falso). Duas noites de sabotagem na areia, em lugares que não são o dela (Wil/Nell/Bram e Tasso); depois de ouvir os Grakh, a terceira: ao amanhecer, todas as carroças d'água estão ocas (e04b). A coluna forma na crista e os servos ficam numa fila na frente: é ali o último "ler o corpo" (e05, k=2, todos os rostos possíveis + a Nymae aguadeira se veio) e a escolha de quem enforcar (e05d).
  - Apontou certo → o rosto escorrega na corda (f01a) e a onda vem na hora (f02a, rota A).
  - Apontou errado ou ninguém → a carga desce, a água vem no meio dela e a Madrinha sobe do fundo do poço (f01b/f02b, rota B).
  - O enforcamento nunca mais é ignorado: ou ela vira a Madrinha na corda, ou um inocente morre diante da coluna e a leitura segue.
- **Pistas mais sutis.** Nada de "não é de gente": pouco suor, pó branco no canto da boca (poeira ou sal), gola fechada no calor, pulso lento numa fila com medo.
- **Jogo dos olhares.** Seis olhos no topo que se apagam a cada olhar; abas com o retrato de cada suspeito e pontos de quantos olhares cada um levou; quem ainda não foi olhado pulsa quando outro já levou dois. Na fila, o que ela já viu nas noites aparece marcado (não gasta olhar de novo).
- **a03:** "— Esta é a vigésima primeira vez — completo por ela." (era lido como fala da Dolores).
- **a04:** imagem do Aubert é a que o Marcelo mandou. A imagem velha que ele viu era cache do navegador: agora todo arquivo leva `?v=10` (imagens, sons, vozes, scripts, CSS). Trocar o número a cada entrega.
- **Dublagem limpa:** todas as falas reprocessadas sem eco nem efeito de lugar (só corte de silêncio, compressão leve e volume nivelado: −18 LUFS, gritos −16).
- **Onda:** o vídeo dele (`f-onda.mp4`, com som) entra no lugar do efeito de tela `agua`: rota A depois do Continuar do "A Terceira fecha o muro"; rota B como cena antes da página.
- **Imagens novas com reserva:** `fundo.alt` (se a imagem nova não existe, a velha aparece por baixo) e troca de fundo num Continuar (`fundo` num item de som). Esperando: `f05-chicote`, `f05-desvia`, `f07-kronk-caido`, `f07-eclipse` (+ vídeo opcional). Prompts no MIDIAS §A.
- **Duelo do Kronk:** o Kronk ficou parado também (9 poses tiradas das folhas do Cap. VI, com a mesma mola da Laura); sangue que voa e mancha a areia, onda de choque no acerto, rastro no passo lateral, respingo vermelho na tela quando ela leva o golpe, o braço dela pingando na fúria; música de batalha do Cap. VI e tambores da fúria; grunhidos do Kronk do Cap. VI. Prompts para sprites novos do Kronk no MIDIAS §B (opcional).
- **Laura:** fator `k` por pose iguala o tamanho da cabeça entre as 8 poses (escudo .7, atingido .78, impacto .62…).
- **O Maior mais longo:** ele ataca em sequências de 1, 2 e 3 golpes conforme sangra; a rajada só entra inteira com o peito aberto (sequência inteira bem respondida) e no anel; sem flecha nova, ele se recupera. Bot: ~70 s (antes: 5 s na mão do Marcelo).
- **Checagem:** "inteira/atrás de mim/devagar/ninguém" novos cortados; continua só o ACIMA "da boca seca" (D1, pendente).

## v11 — mídias novas e sprites do Kronk
- Entraram `f05-chicote` (Madrinha com o chicote), `f05-desvia` (troca no Continuar do "Aberta, sangrando…"), `f07-kronk-caido` e `f07-eclipse` (imagem + vídeo `f07-eclipse.mp4`, no lugar do exército parado).
- **Kronk:** 9 poses novas do Marcelo (guarda, prep, golpe, alto, pesado, apanha, esquiva, joelho, cai). Cada pose veio numa escala; medi cabeça, mãos e pés e assei a correção no próprio arquivo (fatores relativos à guarda: prep/golpe 1,03 · alto 0,78 · pesado 1,26 · apanha 1,04 · esquiva 1,06 · joelho 1,4 · cai 1,6). Todas dividem a mesma referência (`KPREF` = 931 px de pé).
- **Altura:** Laura de pé 352 px na tela (~1,75 m); Kronk de pé 465 px (~2,30 m, razão 1,32).
- Versão dos arquivos: `?v=11`.
- Testes: duelo do Kronk (51 s) e do Maior (58 s) fecham no bot, sem erro.

## v12 — últimas falas
- `L09b` e `L17b` instaladas (mesmo tratamento da v10: corte de silêncio, compressão leve, −18 LUFS). A `L17b` deixou de repetir a `L17a`: toca no ramo em que ela visitou o pai (f01b e f04).
- Versão dos arquivos: `?v=12`. Dublagem da Laura completa.

## v13 — vídeo do Kronk e luta sem falas antigas
- `f-kronk.mp4` trocado pelo vídeo novo do Marcelo (com zoom que corta os soldados), usado na cutscene antes do duelo do Kronk.
- Luta do Kronk: removidos os 7 sons de voz herdados do Cap. VI (`kronk-apanha1/2`, `esquiva`, `golpe`, `pesado`, `respira2`, `mata2`), que tinham fala em português. Ficam o som de acerto, a música de batalha e os tambores da fúria.
- Versão dos arquivos: `?v=13`.

## v14 — feedback de jogo (5 pontos) e grunhidos do Kronk
- **Respirar contra o Maior:** agora baixa o piso de repouso (−10 por respiro, até 96) e o pulso (−14). Antes o piso era o pulso inicial (150–166) e respirar não saía da voz tremida. As escolhas do ombro e da coragem continuam acelerando.
- **Pistas:** o resumo de cada rosto cita só o que a Laura de fato viu (testa, boca, gola, moeda, pulso; no Tasso: orelhas, boca, moedas). A moeda que some (`maos`) entrou em `PISTAS_FORTES`.
- **Água guardada:** no Último Gole o barril vigiado ainda tem um palmo de água e os odres chegam meio cheios; no fim, um guarda bebe o último gole e “seis estão de pé por causa dele”.
- **Erguer a espada:** a altura salva muda o texto da f07b (no alto ≥75; à altura do ombro 40–74; baixa <40).
- **Vigiar a Nymae:** se foi vigiada, o soldado jura que ela não largou os barris (impressão) e, se for executada, devolve a manta sem dizer nada.
- **Kronk:** sete grunhidos novos sem fala (feitos dos sons do Grakh, tom mais grave) no lugar dos antigos.
- Versão dos arquivos: `?v=14`. Bot: rota A (85 passos) e B (80) sem erro.

## v15 — travadas nos duelos
- **Causa:** o canvas aplicava filtros de cor (`ctx.filter`) a cada quadro no fundo e nos sprites, e de novo no brilho do acerto e no cinza do golpe final; os raios usavam `shadowBlur`; as 6 folhas antigas do Kronk (sem uso desde as poses paradas) ainda carregavam e ocupavam memória; os sons do golpe final só eram carregados na hora.
- **Correção:** os filtros são aplicados uma vez (sprites e fundo em cinza são "assados" ao abrir o duelo; o brilho do acerto é pré-assado durante a introdução); raios sem `shadowBlur`; folhas antigas não carregam mais; sons dos duelos pré-carregados.
- **Medido (Chrome sem GPU, bot):** pior quadro na luta com o Kronk de 1033 ms para 267 ms; 99% dos quadros de ~950 ms para 16,8 ms. O mesmo no Maior.
- Versão dos arquivos: `?v=15`.

## v16 — duelos híbridos (com o jogo da Bryne)
Esboço aprovado em `claude/DUELO8_HIBRIDO_v1.md` (projeto). O que entrou:
- **Comum:** barras sem número (vida e pulso da Laura, A Lâmina, vida do inimigo) e estados com nome de corpo (Sangra, Braço ferido, Perna ferida, Plantado, Presa, Escudo erguido, Tonta, Cego, Exposto, Lido). O pulso é a estamina: cada ação sobe, respirar desce; no máximo ela perde o turno sem ar. **Derrota:** a vida zera, ela cai, "Lutar de novo" recomeça aquele duelo (sem ajuda por enquanto). As três marcas saíram.
- **Kronk (vida 180, ~4 min):** sem fúria e sem cura. Fases por ferimento: inteiro · ferido <60% (agarrar, peso, maça para cima; os tambores voltam quando ele faz a Laura sangrar) · desesperado <25% (Rodear, duas pancadas). Ações: Estocada (sangra), Corte, Mirar ▸ Braço/Perna/Peito, Finta, Erguer/Manter o escudo (30 de resistência; quebrado, ela fica tonta), Respirar, Rodear, A Lâmina (cena + golpe de 12 a 40). O fim continua sendo o passo lateral e o corte na coxa.
- **O Maior:** a Laura só se defende (escudo, ler o ombro, areia nos olhos, respirar, soltar-se). Golpes dele: braço pequeno (↑), braço grande (↓), varredura (↑), pisão (↓), agarrar (↓). "Soltem!" só aparece com ele exposto: sequência inteira bem respondida, ou cego de areia (a rajada entra mais forte).
- **Escolhas do livro:** espada levada (Lâmina começa com 1/3), espada deixada (Corte mais fácil), prometeu comer (+vida), água guardada (+vida), visitou o pai (Lâmina enche mais rápido), desmascarou a Madrinha (o 1º golpe do Kronk vem lido). Perdão, ombro e sobreviventes como antes.
- **Pontuação do duelo:** as derrotas tiram o que os recomeços tiravam.
- **Imagens novas:** 13 prompts em `DUELO8_IMAGENS.md`. A arte da Lâmina já está ligada (`assets/images/d-lamina.jpg`); as poses eu ligo quando chegarem.
- Teste (bot): rotas A, B e C sem erro; com 30–45% de erro de tempo o bot às vezes perde e o "Lutar de novo" funciona. Desempenho: 99% dos quadros em 16,8 ms. Versão `?v=16`.


## v17 — as imagens novas dos duelos

- As 12 imagens do Marcelo entraram, recortadas do fundo verde e salvas na escala da guarda de cada personagem (medida pela cabeça, pelo pé e, no Kronk, pela maça). Todas viradas para a direita no arquivo; o jogo espelha o inimigo. As duas de agarrão já vêm na posição do duelo e não são espelhadas.
- Laura: `areia` (Areia nos olhos, Maior), `baixo` (Mirar ▸ Perna), `rola` (o desvio contra o Maior, no lugar do passo lateral), `caida` (derrota).
- Kronk: `meio` (a maça pelo meio, durante o golpe), `plantado` (enquanto ele está plantado).
- Maior: `varredura` e `pisao` (durante o golpe), `cego` (enquanto está cego de areia).
- Agarrão: `kronk/presa.webp` e `maior/presa.webp`. Enquanto ela está presa, os dois sprites somem e entra a imagem única.
- `assets/images/d-lamina.jpg` (1920 px): a arte antes do golpe da Lâmina.
- Limpeza: a mancha cinza no alto da `laura-caida` foi apagada no recorte.

## v18 — a espada, a contagem e a sensação dos três "segurar"

- **Erguer a espada:** o jogo agora guarda onde a espada está quando o sol fecha (`altura`) e o ponto mais alto que ela chegou (`pico`). O texto da f07b usa a altura final. Caso novo: se ela chegou ao alto e o braço cedeu (pico ≥ 75, fim < 40), "A espada chegou ao alto, mas o braço cedeu antes do escuro…".
- **Contar os vivos:** a primeira volta continua devagar, mas não passa de ~18 s; a segunda confere depressa (~5 s). Com 48 vivos, de ~39 s para ~30 s, com os retratos.
- **Cada "segurar" com corpo próprio:**
  - Roda (esforço e peso): a manivela pesa na subida e cede na descida; a roda treme no ponto duro, a corda vibra, um baque grave a cada volta; o balde sobe batendo nas últimas voltas.
  - Espada (resistência e urgência): quanto mais alto, mais devagar sobe; o braço treme mais com a altura e o tempo; um zumbido grave que sobe com o eclipse; o escuro fecha pelas beiradas.
  - Contagem (presença e tempo): a mão dela acende no ombro de quem é contado; passos na areia; a luz volta enquanto ela conta; o sol volta no fim. A segunda volta é mais baixa.

## v19 — incoerências e mapa de emoções (aprovado em 24/11)

Tudo resolvido só com texto: nenhuma dublagem nova, nenhuma imagem nova.
- **Quarto do templo:** "Semanas" no lugar de "Três noites"; catre amassado só na beirada; as marcas dos pés do catre em volta da laje (no Cap. VII a laje fica embaixo da cama); a cisterna sem degraus e sem cheiro.
- **Rota `sombra-matar`:** o homem do Aubert "não voltou" e foi achado num beco perto do mercado; a Laura pensa que a fugitiva está "aqui dentro da Capital"; na noite da areia, "sumiu num beco da Capital" (na `sombra-trocar`, "no porto"). Saiu "Tenho areia nos dentes."
- **Dois mil:** linha nova depois da L02: os dois mil melhores, escolhidos a dedo, e nenhum menino.
- **Pendências do Cap. IV:** "orangery" nas três linhas; a morte do pai sem a repetição do Cap. II.
- **E1** (a janela e os mapas), **E2** (Justine escreveu a lei), **E3** (o cinzento do Simon), **E4** (A Rainha de Duas Coroas na ida; na volta a Terceira não canta), **E5** (o pão do laranjal), **E7** (ele fareja o ar), **E8** (a argila branca). A E6 ficou para depois, com versão nova.


## v20 (24/11/2026)
- E6 v2 aplicada na d04 (PT+EN): "A última vez que chorei foi na semana do Torneio Real…" + "Os homens do posto estão olhando… A Lâmina não chora na frente dos seus. Fico de costas para eles até o vento secar os meus olhos." Resolve a pendência do "quase chorei" (Cap. IV). Cache ?v=20.

## v21 (27/11/2026) · auditoria de diálogos, HUD e jogos aplicada
Documento: `claude/CAP8_AUDITORIA_DIALOGOS_HUD_E_JOGOS.md` (Passagem 3, com todas as falas novas e os prompts opcionais).
- **Motor (`livro8.js`):** `⟦palavra⟧` em ouro (do Cap. VII), `A.cala` e o item `cala` nos sons/Continuar, `A.ouro`, `pico` em item de Continuar, retrato que escorre (`rostoEscorrega`).
- **Duelo do Kronk:** regra falsa das marcas trocada; duas primeiras trocas guiadas e sem dano; menu cresce (mirar/escudo depois); golpes novos lentos e com dica na 1ª vez; frases de luta (treino da Hessa, Cap. VI) e finta que mostra a frase inteira (+6 de pulso); recomeço curto; janela +8%/derrota a partir da 2ª.
- **O Maior:** confuso só no rápido/pesado; 1ª varredura e 1º pisão com dica; ler/areia não fecham a carne.
- **Minijogos:** a laje só abre com catre+laje; Ler o corpo com o tom (dura/baixa/calada) nas duas noites; Contar o chão no lugar de Ouvir o chão; a roda mostra as lembranças e soltar antes corta (E6 seca); Erguer virou cena (altura pela vida do duelo); Contar os vivos por toque.
- **Texto:** O1 a O8 e o pente fino (O11); ouro para as noites *cheias* do Cap. VII (lê `cap7.alvos`); Joseph lê `cap4.entrada`; `estadoFinal` com `aubert`, `tons`, `chao`, `rodaLembrou`. Cache `?v=21`.

## v22 (27/11/2026)
- Imagens novas ligadas: `f01a-moeda.jpg` (Continuar com o som `moeda` antes da linha da moeda; volta ao rosto no Continuar da água) e `a04-caderno.jpg` (fundo da opção "Estender a mão para o caderno"). Conferido: "orangery" igual ao Cap. IV nas 4 linhas; "galera/galé" não aparece no Cap. VIII. Cache ?v=22.

## v23
- Botão do fim do capítulo agora leva ao Cap. IX: `proximo.url` = https://marcelomartinsjorge.github.io/the4willschapter9/ (mesma aba). Texto: "Capítulo IX · Aheryn →" / "Chapter IX · Aheryn →".

## v24 · interatividade v8 (14/12/2026)
- Aplicado o Prompt Mestre de Interatividade v8: rota A de 49% para 67%, rota B de 48% para 65% (script v8, por rota).
- Avisos na voz da Laura (D37: "guarda"; "conta" só na mãe); nenhuma fórmula "vai lembrar disso".
- Escolhas novas: a02c (porta), b01 (lembrar, P107), b03 (canção), c9 (servo), d01 (poço), d03b (onde ele caiu), d05p (o pão do Ansel), d05b (a frase ao pai), d06 (pedir), e04 (tigela), e04b (dedução, P109), f01a/f05m (a moeda), f04 (a ordem), f13 (a tigela do fim).
- Lido do IV: titulo (D42: b03 e e03), dentro (b01 e d05b), sinalSimon (d05). Do VII: usouSimon (d05, dedução).
- Telas novas: d03b, d05p, d05q, f01c, f05m. Motor: opção travada com motivo próprio (porque).
- Textos novos, todos em PT e EN: CAP8_INTERATIVIDADE_v8_APLICADO.md (Projeto).

## v25 · variáveis para o Cap. XI
- `estadoFinal` passa a gravar `consorte` ('markus'/'justine'/null), `faixa` ('alta'/'media'/'baixa') e `inocentesNomes` ([{id, pt, en}]; lavadeira = "A Nymae"/"The Nymae").
- Correção: na v24 um comentário `//` engoliu `kronk` e `maior` no `estadoFinal`. Voltam a ser gravados.
- Nenhum texto mudou.

## v26 · celular, defeitos e modo de teste (22/12/2026)
- Publicado para todos: B1 a B9 e M1 a M6 (ver CAP8_CLAREZA_E_MOBILE_v1_PROPOSTAS.md). Nenhum texto mudou.
- `ASSUNTO` (livro8.js): onde está o assunto de cada imagem, de 0 a 1. Imagem nova precisa de uma entrada ali e de uma cópia em `assets/images/m/<nome>.webp` (1280 px); vídeo novo, de uma cópia em `assets/video/m/`.
- `L06b.mp3` é a segunda metade da L06.
- `?teste=1`: `teste8.js` troca os textos (C, N) e liga as regras novas (J) em jogos8.js, duelo8.js, capitulo8.js e livro8.js (`T8`). Salvamento `livro_cap08_teste`; não grava `aqv_estado` nem estatística.

## v27 · propostas aprovadas (22/12/2026)
- Marcelo aprovou tudo: C1 a C18, N1 a N6, J1 a J6 (ver CAP8_CLAREZA_E_MOBILE_v1_PROPOSTAS.md, no Projeto). Textos em capitulo8.js; regras em duelo8.js e jogos8.js. A v26 não foi publicada: a v27 traz as duas.
- C3 aprovado: uma noite tranquila entre as duas noites de sabotagem, e dez dias desde a fuga da prisioneira.
- A imagem do prato (a01) fica como está, por decisão dele.
- Contar o chão: a instrução passou a pedir quantas batidas são, para combinar com a pergunta.
- `?teste=1` agora só abre a gaveta de atalhos. O jogo é o mesmo dos leitores. Não há mais troca de texto (`__TROCA8` saiu).

## v28 · Erguer a espada com a mão (22/12/2026)
- Vídeo do Marcelo em `assets/video/f07-espada.mp4` (e `m/`), refeito para ser arrastado: 228 quadros a 24 por segundo. 0–63 é a subida da lâmina em câmera lenta (os múltiplos de 3 são quadros originais); 64–227 é o resto. Um quadro-chave a cada 4 até o 140. **Não recodificar com o vid.sh comum:** o arrasto engasga.
- Gesto: arrastar para cima (ou ↑). No alto, para baixo (ou ↓). Os outros jogos usam segurar e tocar, por isso não é segurar.
- A vida que sobrou no duelo pesa: 55+ sobe com uns 4 arrastos; 25–54, uns 6; abaixo de 25, uns 7, e o braço cede no alto. Sem derrota. Sem toque nenhum, o escuro fecha em 20 s.
- `st.erguer` guarda `altura`, `pico` (as faixas da f07b não mudaram) e `golpe` (se ela tentou golpear).
- Sem o vídeo, ou nos robôs, vale a cena antiga (`erguerCena`).
- `f07-alto.jpg`: quadro do vídeo, fundo logo depois do jogo. Antes a página voltava para o dia claro.

## v29 (22/12/2026)
- f07, depois do jogo: "Olho para cima. O sol está preto, com fogo em volta. Eclipse." (aprovado). A v28 não foi publicada; a v29 traz as duas.

## v30 (23/12/2026) · depois do teste da Giovanna no celular
- Ela perdeu umas seis vezes para o Kronk, venceu, e pediu para **não** facilitar: "depois que pega o jeito fica fácil, o negócio é entender primeiro". O que faltava entender: só tocar quando o círculo fecha na bolinha. **As janelas não mudaram.**
- Duelo: treino do círculo antes da primeira luta (sem dano, no máximo cinco tentativas); a bolinha aparece cheia; a tela da derrota diz o erro mais comum ("Você tocou cedo 7 vezes…"); da terceira derrota em diante, "Seguir a história", nos dois duelos. Quem segue sai com `vida: 8` e `pulou: true`.
- O botão "À areia" perdia o toque enquanto as imagens carregavam. Agora mostra "Carregando…" e entra sozinho.
- `saiu(r)`: inteira (vida 55+), ferida (25 a 54), caindo (menos de 25, ou pulou). Muda a f06, o começo da f11 e uma nota da tela final. A fala dublada `L19` ficou igual em todas.
- f02a, f02b e f05: o que mudou por ela ter sido achada, ou não, na fila. f11: quem levanta depende da rota, da vigia, da água e da moral.
- a01: ela come pouco e em pé, no pátio de treino; à mesa, nada.
- **Sobreviventes: o intervalo real é de 26 a 63**, e não 26 a 60 (o bônus do chão soma até 3).

## v31 (23/12/2026) · fins de conversa e vícios
- Lista completa, com antes e depois: `CAP8_FINS_DE_CONVERSA_E_VICIOS_v31.md`, no Projeto. A v30 não foi publicada; a v31 traz as duas.
- a07: a caixa vazia do oficial no portão (Lei do Portão, aprovada no Cap. XI).

## v32 (24/12/2026) · capa, A Pira e as vozes da luta
- "A Pira" no feminino, em 8 linhas do português. O inglês não mudou.
- Capa no padrão do Projeto (`PADRAO_DAS_CAPAS…`): instrução de PC e de toque (`coverHint`, por `LEVE`), Laura no meio no celular em pé (`f` = 0,658, meio do corpo; `r` = 1,776; altura 74vh), inteira no PC e deitado, botão de idioma no canto direito.
- Inglês como idioma principal também na descrição da página e nos rótulos dos botões, que agora trocam com o idioma.
- Avançar: deslizar vale na tela toda; deslizar, →, Espaço e Enter também acionam o "Continuar". `porTab`: com Tab, Enter e Espaço ficam com o botão em foco. `overscroll-behavior: none`.
- **Vozes no duelo do Kronk** (`duelo8.js`, `VOZ`/`fala`/`calou`/`cala`): uma boca de cada vez. Quem chega com a boca ocupada não fala. 5 s de folga entre falas comuns, cada uma uma vez por luta. O rosnado do Kronk não sai por cima da fala dele, e a fala espera o rosnado acabar. O golpe seguinte só é anunciado depois da fala. Falas do Kronk só a partir do "Assobio" (fase 3).
- Arquivos em `assets/audio/duelo/`: seis `kronk-*.mp3` do Marcelo, com o silêncio das pontas cortado e o volume igualado (−16 LUFS). Arquivo que não existe só não toca, e a legenda dele não aparece.
- A Laura já tem lugar para `laura-comeco`, `-ombro`, `-sangue`, `-lamina`, `-de-pe`, `-palavra`, `-chao`, e no Maior `-soltem` e `-soltem-tremido` (ver CAP8_FALAS_DA_LAURA_NO_DUELO_v1_PROPOSTAS.md, no Projeto). Gravadas na v33.
- Texto: a04 (perguntar), a07 (dois mil) e b01 (recriminar). Lista em CAP8_v32_APLICADO.md, no Projeto.
- Duelo: a luta podia começar duas vezes com dois toques rápidos no "À areia" (`foi`).

## v33 (24/12/2026) · as vozes da Laura e duas cenas vivas
- A v32 não foi publicada: a v33 traz as duas.
- **Vozes:** `kronk-ficar` e 14 arquivos da Laura, com volume igualado (Laura −18 LUFS; `soltem` −15; Kronk −16). As opções B e C também tocam: `laura-comeco` na 1ª luta, `-b` na 2ª, `-c` da 3ª em diante; `laura-ombro` na fase 1, `-b` na 2; `laura-de-pe` primeiro, `-b` se ela seguir quase caindo; `laura-palavra` na 1ª luta, `-b` depois de uma derrota.
- **`cenas8.js`** (peça separada; sem ela o capítulo volta ao que era):
  - `poco` (d04): as quatro imagens do Marcelo, **viradas de cabeça para baixo**: assim o reflexo fica de pé e as mãos são as da Laura, vistas por ela. `d04-poco` é o poço sem o reflexo; `d04-agua0` a `4` são só a água. Entra depois da primeira volta da roda; o jogo, a regra das 12 voltas e os textos são os mesmos. Se uma imagem não carregar, vale o jogo antigo.
  - `escuro` (antes da f08, campo `viva` da página): usa `f-maior.mp4`. O escuro é filtro CSS (brilho e contraste) que cede a cada batida. Toca uma vez por leitura (`st.feitos['viva:f08']`), tem Pular, e segue sozinho se o vídeo não carregar.
- Nenhum texto mudou.

## v34 (25/12/2026) · texto, a mão em cada um, o bronze e o duelo
- Textos L1 a L11 e V1 a V8 de `CAP8_VICIOS_E_JOGOS_v33_PROPOSTAS.md`, no Projeto. Nenhuma linha dublada mudou.
- **Contar os vivos (f11), `conta` em `jogos8.js`:** seis paradas, dois caídos em cada. Encostar a mão e esperar: em quem vive o coração bate três vezes e ele levanta, com os que estavam perto; em quem não vive, tudo escurece. Sinais: poeira no elmo e dedos, cada vez mais fracos (`FORCA`). Vivos por parada: 1, 1, 2, 1, 1, 0 (`VIVOS`). O total é sempre `sobreviventes(st)`: quem não foi achado levanta sozinho no "Andar". Teclado: setas e Espaço.
  - Fundo `f-campo` (jpg e m/webp): o alto da `f-depois` com areia limpa na frente. Homens em `assets/sprites/vivos/` (`costas`, `lado`, `joelhos` com 4 quadros empilhados; `pe`, `pe2`, `pe3`), já com a luz do campo, a sombra e a areia dentro da imagem. Os de longe (`longe`) seguem a perspectiva da foto: em pé, 931 × (y − 0,40) de altura; no máximo dois por homem achado, com os pés na areia. A segunda contagem mostra poucos por vez, na mesma escala. Se faltar uma imagem, abre a contagem antiga (`contaAntiga`).
- **Parar o bronze (f03b), `junta` em `jogos8.js`:** sobre a `f-bronze`. Só as juntas de pedra clara quebram (`JUNTAS`, em pontos da imagem de 1920). Sem derrota; depois de três erros a pedra brilha. A L16 toca depois do jogo.
- **O ouvido na areia (e02):** respostas `duas`, `outro` (a certa), `tres` e `cavalo`. A pergunta subiu para não ficar embaixo dos botões.
- **Duelo do Kronk:** quem cai volta à fase em que caiu, com a vida inteira (`opts.fase`). Segurar o golpe pesado no escudo custa 9 de vida nas fases 2 e 3, menos com o escudo já erguido. Avisos de tutorial: `dPasso` (a cada dois pesados segurados na hora do golpe final) e `dChame` (Maior, quatro respirações seguidas).
- **A ordem da f04** (`bonusDuelo().ordem`): `grakh` faz o Kronk começar com 86% da vida e pingando; `bronze` faz a primeira boa rajada no Maior valer 1,9 vez.
- **Sons:** entraram `mar-recua` (f01b), `sentinela-grito` (f03), `grakh-grunhe` (f06), `passos-areia` e `coracao-lento` (f11). `batida-bronze` é a primeira batida do `compasso-tres`, usada na e02. `mar-recua` e `sentinela-grito` tiveram o volume aumentado. `vestir` ficou de fora: quase não tem som.
- **Conserto da v33:** um comentário tinha engolido o fim da linha de abertura do duelo; as frases de preparo voltaram.
