# Dra. Lívia Arantes — site conceitual de dermatologia

Projeto de estudo/portfólio criado em 2026-12-21 no padrão aprovado da Dra. Carmen Zamarian (v2). **Cliente fictício**: nome, CRM, endereço, valores, avaliações e depoimentos inventados e rotulados na página. Fotos do Unsplash.

## Direção
- Conceito "ler a pele": a dermatologista examina de perto antes de indicar. Ferramenta interativa = autoexame ABCDE de pintas (no lugar do teste Norwood da Carmen).
- Paleta (trocada em 2026-12-21 a pedido do usuário: seguir a ideia da Carmen, não copiar o escuro+dourado): base clara fria névoa #eef1f4, cartões brancos, texto tinta-noite #111a2e, secundário #4c576c, acento cobalto #2f4fd8; painéis escuros (empatia, tratamentos, sobre, resultado do ABCDE) em tinta-noite #111a2e com acento azul-gelo #a9bbff. Botão cobalto #3d5ce8→#2a48cc, texto branco. Lighthouse local após a troca: acessibilidade 100, desempenho 100.
- Tipos: Instrument Serif (títulos, itálico no acento) + Instrument Sans, auto-hospedadas.
- Hero: tipo à esquerda, retrato recortado (rembg) à direita, sem filtro nem moldura. Mobile: foto primeiro.
- Refs (vault): Clínica Mônica Fernandes (clichê verde/creme do nicho, contraexemplo) e Gabriel Muniz Site Premium Dermatologista (conceito tirado do ofício).

## Seções
hero → empatia (cartão claro) → quando procurar → consulta em 4 tempos (fotos alternadas) → tratamentos (lista com foto no hover) → avaliações → autoexame ABCDE → sobre → mito ou verdade (selo Mito/Verdade) → contato → rodapé com nome gigante.

## Motion
Reaproveitado da Carmen (motion.js/css): preloader L→A→anel, h1 por palavras, brilho no itálico, poeira rosada (iniciada em tempo ocioso), luz de cursor, h2 mascarado, reveals, FAQ animado, form com validação. Extras: nome gigante do rodapé sobe, resultado do ABCDE pulsa.

## QA (2026-12-21)
- Lighthouse local (headless): mobile 100/100/100/100 antes do noindex; desktop 100/100/100/100. Com noindex o SEO cai (esperado, ver memória pagespeed).
- `content-visibility: auto` nas seções abaixo da dobra derrubou o TBT de 160 para 50 ms.
- Sem overflow em 390/768/1440; órfãs: só falsos positivos de rótulo/valor (`docs/qa-orfas.js`).
- Detector impeccable: itálico serifado e brilho no texto mantidos (padrão aprovado da Carmen); imagens de hover dos tratamentos são intencionais.

Servidor: `dra-livia` em `C:\Projetos\.claude\launch.json` (porta 5188).

## Hero (2026-12-21)
Sem foto: wordmark "Lívia *Arantes*" em largura total + seção `.statement` (caixa-alta, imagens inline). Ref Gabriel Juste, reel Instituto Bonança.
- 2026-12-21: h1 do hero maior (até 6.5rem), h2 de seção maiores (até 5.25rem), corpo 17px, nova faixa full-bleed `.pausa` ("Antes do creme, o diagnóstico.") após Sinais — ref Bonança.
- 2026-12-21 (b): estrutura Bonança: hero = nome gigante + frase + foto larga (hero-foto.webp, recorte sem crachá); ordem: hero, pausa, statement, tratamentos (lista com fotos visíveis), consulta, empatia, sinais, ABCDE, sobre, avaliações, FAQ, contato, rodapé. Sobre = recorte fechado do rosto.
- 2026-12-21 (c): seção `.galeria` "O consultório" após Consulta (4 fotos Unsplash, ids 1648775507324, 1665231795856, 1731514709874, 1637665759389; descartadas as da série com logo "Beauty by Nastaran"). Originais em docs/orig/galeria.
- 2026-12-21: hero refeita na estrutura Bonança (wordmark gigante + recorte da médica sobrepondo "Arantes", copy embaixo à esquerda); recorte em busto exclui crachá e brasão reais. Contato com 3 cards ilustrados (SVG em traço próprio: lupa/pinta, rosto/acne, balões/dúvida) + formulário em linha.
- 2026-12-21: hero refeita fiel à estrutura Bonança (wordmark ARANTES largura total, médica à direita sobre formas pastel sobrepondo o nome, copy + frase em negrito + botão pílula + prova social à esquerda; barra de credenciais removida). Pausa trocada para mar calmo (Unsplash 1468581264429-2548ef9eb732) com frase centralizada.
- 2026-12-21: pausa virou faixa conceitual escura: grade de poros em canvas + lente de dermatoscopia que segue o cursor (deriva sozinha no toque/sem cursor), pintas ampliadas dentro da lente, frase revelada palavra a palavra pela rolagem (sticky 230vh). Inspirado em Dot Grid Background / Interactive Pattern / Reveal Text On Scroll do Framer Marketplace, código próprio (pausa.js). Reduced motion: estático. Fotos pausa removidas.
- 2026-12-21: ABCDE redesenhado: cards com letra grande, desenho maior com legendas comum/atenção, card marcado invertido (escuro); resultado virou barra larga com medidor 0/5. Pintas redesenhadas com sentido clínico (eixo de simetria, borda borrada, tons, régua 3 mm vs +6 mm, jan→jun). Fix overflow mobile (grid minmax(0,1fr)).
- 2026-12-21: depoimentos refeitos (nota 4,9 + distribuição, citação grande com seletor e troca automática 7s, pausa em hover/foco, sem auto em reduced motion; contador corrigido p/ data-to). Lente cobalto sob o cursor no ARANTES da hero. Assets ?v=20261221g.
- 2026-12-21: FAQ virou quiz Mito ou verdade (palpite por pergunta, revelação, placar X/5 com barras, jogar de novo; sem JS mostra todas as respostas). Assets ?v=20261221h.
- 2026-12-21: lente da pausa refeita: fora, trama de sulcos da pele (malha de losangos) no lugar da grade de pontos; dentro, imagem de dermatoscopia (pele em tom quente escuro p/ contraste do texto branco, sulcos, poros, pintas com rede de pigmento, vinheta); aro com escala e 10x. ?v=20261221i.
- 2026-12-21: lente removida da pausa; virou corte da pele em camadas (epiderme, derme, hipoderme) que sobem com a rolagem, ondulam com o cursor, com fibras, células e pelos. Prova social (avatares + 4,9) removida da hero. ?v=20261221k.
- 2026-12-21: pausa mais legível (nomes grandes + descrição por camada, ondas calmas, folículos com raiz na derme); animação só após rolagem; laço dos depoimentos para fora da tela; corte do '?' em títulos itálicos corrigido (padding na máscara .ln). ?v=20261221p.
- 2026-12-21: preloader com monograma LA desenhado em traço e depois preenchido (efeito inspirado no SVGDraw da Framer, recriado em CSS; o componente é React/Framer e não roda em site estático). ?v=20261221q.
- 2026-12-21: sinais (Quando vale marcar) viram fileira que expande no foco mostrando foto (ideia do ImpactRow da Framer, recriado em CSS/JS); celular empilha com foto visível. ?v=20261221s.
- 2026-12-21: investigação de desempenho via trace do Lighthouse: pausa.js preparava o canvas no carregamento (210 ms, layout forçado) -> agora só na primeira rolagem. Tarefa sem autor de ~290 ms é a primeira pintura do próprio navegador no teste. Mobile: 100/99/100/100 + 1 rodada fora da curva (70, 2,4 s de tarefa sem autor). ?v=20261221t.
- 2026-12-21: médica da hero trocada (Unsplash photo-1706565029539-d09af5896340, recorte rembg, margem lateral transparente; assets hero-medica*.webp; antigas removidas). ?v=20261221u.
- 2026-12-21: médica da hero trocada de novo: Unsplash photo-1754715203698-70c7ad3a879d, fundo removido pelo usuário (docs/orig/hero4-recorte.png); assets hero-medica*-2.webp. ?v=20261221v.
- 2026-12-21: sinais: transição de expansão estava sendo anulada pela regra [data-r] (stagger movido para a lista); expansão .9s, foto entra com atraso, deslize e escala; coluna de texto 13.5rem cabe no card fechado. ?v=20261221w.
- 2026-12-21: hero: formas soltas (sol, bloco, flor, onda) trocadas por lente de dermatoscópio atrás da médica (círculo com escala) + 2 anotações apontando a pele ('Dermatoscopia: a pele lida de perto', 'Mapeamento, pinta por pinta'). Sinais: card só abre após 250 ms de cursor parado. ?v=20261221y.
- 2026-12-21: sinais no celular: foto fechada, abre no toque (fecha a anterior, rola até o card); mouse com intenção de 250 ms; Enter/Espaço no teclado. ?v=20261221z.
- 2026-12-22: linha sob o menu removida a pedido. ?v=20261222a.
- 2026-12-22: círculo com escala atrás da médica removido (lia como relógio); ficam só as anotações. ?v=20261222b.
- 2026-12-22: médica da hero deslocada ~9% para a esquerda no desktop. ?v=20261222c.
- 2026-12-21: ABCDE refeito como pinta única que se transforma por letra (abas A–E, Sim/Não, placar).
- 2026-12-21: hero — médica maior (60rem), cabeça sobre ARANTES, corpo corta rente na base da hero (ancorada).
- 2026-12-21: ARANTES à frente da foto com recorte circular em volta da cabeça (mask via JS); anotações editoriais (número + itálico + fio), ocultas no mobile.
- 2026-12-21: ABCDE — textura real de pele (feTurbulence), borda orgânica (feDisplacementMap), rede pigmentar e brilho na pinta.
- 2026-12-21: hero volta à ref Juste — médica abaixo do ARANTES, sem sobrepor a fonte; recorte por máscara removido.
- 2026-12-21: seção Sobre usa a mesma médica da hero (recorte sobre fundo azul-gelo).
- 2026-12-21: foto P&B da Sobre trocada por close da mesma médica.
- 2026-12-21: rodapé navy com ARANTES gigante (eco da hero); Sobre virou frase tipográfica gigante com as duas fotos encaixadas como palavras + linha de fatos/timeline.
- 2026-12-21: Consulta virou 4 linhas tipográficas gigantes (ESCUTA/EXAME/PLANO/RETORNO) com foto encaixada que abre no hover.
- 2026-12-21: fundos unificados — creme contínuo; navy só em Pausa, preloader e rodapé; Tratamentos e Sobre viraram claros; bordas entre seções removidas.
- 2026-12-21: ritmo de cor restaurado — Tratamentos navy de novo, ABCDE em faixa azul-gelo #dfe5f7. LH mobile 1/1 (1ª rodada 0.93 oscilação), desktop 1; 375 sem overflow.

## 2026-12-21 · Depoimentos conceituais
- Carrossel com seletor removido (HTML + IIFE do script.js). Agora: nota 4,9 gigante em linha com distribuição; 3 citações como manchetes serifadas numeradas (01–03), trecho-chave em itálico accent, linhas pares alinhadas à direita, autor à direita.
- motion.js: stagger(.rv, 120). Cache v=20261222l.

## 2026-12-21 · Sobre refeito
- Problema: miniaturas dentro do título ficavam pequenas demais e, abaixo de 900px, o título ocupava só metade da largura.
- Agora: "Dermatologia" na largura toda (18.7cqi, container query), retrato P&B em close à esquerda (sobre-pb-2.webp), "de perto, sem jargão" e currículo à direita, linha do tempo em 4 colunas (2 até 900px, 1 até 600px).
- Retrato revela de baixo para cima com o clip na img, não na figure. sobre-2.webp saiu da página.
- Depoimentos: mais respiro sob o "4,9" (a vírgula encostava na linha). Cache v=20261222m.

## 2026-12-21 · Hero revisada
- ARANTES em 31.4cqi, alinhado às duas margens; letras sobem uma a uma (HTML em <i style="--i">, kerning desligado). A médica sobe depois e nunca cobre as letras, em nenhuma largura.
- H1 em 80px no desktop, três linhas fixas (.hl). Assinatura "Com escuta e com ciência." removida.
- Removidos: poeira em canvas, brilho do itálico, lente cobalto sob o cursor no ARANTES, notas 01/02.
- Novo: ponto de exame (.exame) na bochecha; hover, foco ou toque abre pele-exame.webp ao lado. Recorte de opcao-a.jpg (968,672,1208,864), tom igualado à foto da hero. Zoom mais fechado foi testado e descartado: a foto não tem resolução.
- Rótulo dos botões com line-height 1.4 (o "g" era cortado). Cache v=20261222n.

## 2026-12-21 · Segunda seção: mergulho na pele
- Faixas onduladas (pareciam mar) trocadas por três camadas, cada uma mais alta que a tela, com nome gigante preso: Epiderme, Derme, Hipoderme. Rolagem nativa, sem trecho parado. Fecho "Só então, o tratamento." com link para #tratamentos.
- pausa.js refeito: três canvas desenhados uma única vez (células em favo, colágeno, gordura), SVG com pelo, glândula e vaso, medidor em mm. Nada é redesenhado na rolagem.
- Começa a desenhar na primeira rolagem. Com reduced motion, só o sangue no vaso deixa de correr.
- Legendas do desenho só a partir de 1100px. O medidor some quando um texto passa por baixo dele.
- Ordem das camadas fica no canvas/SVG/texto (z-index), nunca em .mg-cam: senão o vaso cobre o texto.
- Header com fundo 97% (acinzentava sobre o azul-marinho). Cache v=20261222o.

## 2026-12-21 · Terceira seção: mural de peles
- A frase com miniaturas (.statement) saiu. Agora: seis faixas verticais de ponta a ponta (pele negra, sardas, vitiligo, pele madura, barba e pelos, mãos), com a frase gigante na base sobre degradê azul-marinho que emenda em Tratamentos.
- As faixas começam como linhas e abrem com a rolagem (--o em motion.js). Hover ou foco alarga a faixa e mostra o nome; em tela de toque, o toque escolhe (.on). Até 900px vira 3×2.
- Sem JS ou com reduced motion, tudo já aparece aberto.
- Cicatriz ficou de fora: as fotos gratuitas achadas eram de sutura recente (gráfica demais) ou sem identificação clara.
- Fotos ilustrativas, Unsplash License (grátis, sem Unsplash+): WALL KURT https://unsplash.com/photos/uoaxBxkGNBQ · Olga Thelavart https://unsplash.com/photos/k4ManxEQAnE · CHIBUIKE OKEKE https://unsplash.com/photos/pi5UJ0bPK1o · Vitaly Gariev https://unsplash.com/photos/Huieg9e6QoE e https://unsplash.com/photos/1nuwz0dIn9Y · Trương Tuyết Ly https://unsplash.com/photos/P1AGAowPnXc
- Cache v=20261222p.

## 2026-12-21 · Quarta seção: "O que a sua pele está dizendo?"
- A lista de quatro serviços com miniaturas saiu. Agora: parágrafo gigante com as queixas e os procedimentos, em quatro grupos; o grupo na altura de leitura acende e a ficha (foto, frente, uma linha) troca ao lado, presa na tela.
- Rolagem nativa. Movimento do mouse ou toque numa palavra acende o grupo dela; a próxima rolagem devolve o controle à posição.
- Até 900px a ficha fica presa em cima, na largura toda, e as palavras passam por baixo. As linhas do grid das palavras são explícitas (senão o grid joga o texto para linhas extras e abre um vazio).
- Sem JS ou com reduced motion: cada grupo com a sua ficha, tudo aceso.
- Fecho "Não achou a sua queixa? Conte na consulta." com link para #contato.
- Fresta clara entre seções escuras: margin-top -1px em .mural e .queixas, 3px de fundo sob as fotos do mural.
- Cache v=20261222q.

## 2026-12-22 · Quinta seção: Consulta, a palavra faz o que diz
- A tabela com número, palavra e fotinha saiu. Agora são quatro palavras quase da largura da tela, só tipografia: descanso entre duas seções de fotos. Sem trecho preso.
- Movimento ligado à rolagem (--p em motion.js, 0 a 1): Escuta acende letra por letra; Exame cresce de 22% a 100%; Plano desenha o contorno e preenche; Retorno sai pela direita e volta (--x).
- PLANO é SVG com os contornos da Instrument Serif (licença OFL); as outras são texto. O nome de cada etapa está em .sr-only e a palavra visual é aria-hidden.
- Sem JS ou com reduced motion: as quatro palavras aparecem prontas.
- Título: "Nenhum&nbsp;deles <span>com&nbsp;pressa.</span>"; o span impede a regra anti-órfãs de deixar "Nenhum" sozinho na linha.
- Removido o CSS morto .steps/.step. As fotos etapa-*.webp e creme.webp não são mais usadas nesta seção.
- Cache v=20261222r.

## 2026-12-22 · Sexta seção: "Pode entrar."
- A grade "O consultório" com quatro fotos saiu (pareciam quatro lugares diferentes e as legendas não batiam). Agora: uma foto só, a recepção branca, com a porta real da foto entre as duas palavras.
- A rolagem abre o recorte da porta até a tela inteira. No desktop as palavras saem pelos lados; até 900px, por cima e por baixo. A tela fica presa por uma altura (.porta com 200svh).
- As medidas do batente (P, em pixels da foto 2000 x 1334) ficam em motion.js. Trocar a foto exige medir a porta de novo.
- No fim (.aberta) aparecem "Batel, Curitiba.", o texto e o aviso de foto ilustrativa. Até 900px, sobre um degradê na cor do fundo.
- Sem JS ou com reduced motion: frase, foto inteira e texto, em sequência.
- Foto: recepcao.webp, Unsplash id 1648775507324, original em docs/orig/galeria. As fotos gal-*.webp não são mais usadas.
- Cache v=20261222s.

## 2026-12-22 · Sétima seção: "A pele avisa antes" (só correções)
- A proposta de "avisa" crescendo sobre as pintas foi recusada pelo cliente. Mantidos o layout foto + texto e os textos.
- O cartão arredondado com sombra virou faixa de borda a borda. Foto com pouco mais da metade da largura, recortada de novo sem o queixo (ombro.webp e ombro-m.webp, de docs/orig/ombro-sardas.jpg).
- Título: o trecho em itálico começa sempre em linha própria; corpo maior até 900px.
- Etiqueta tracejada trocada por "Foto ilustrativa." no fim do texto. pele-ombro.webp não é mais usada.
- Cache v=20261222t.

## 2026-12-22 · Tratamentos até 900px: acabamento da foto
- Queixa do cliente: a foto parecia uma tira colada no fundo escuro. Agora ela tem 46svh, se dissolve no azul-noite embaixo e a ficha (nome e linha) fica sobre essa dissolução.
- Em cima ela também se dissolve enquanto não encosta no cabeçalho (--ft, calculado em motion.js, de 110px a 0).
- Recortes por foto: rosto com os olhos inteiros (50% 16%) e pinta fora da área escura (50% 78%).
- As palavras somem antes de chegar à legenda. Desktop sem mudança.
- Cache v=20261222u.

## 2026-12-22 · Consulta refeita: quatro etapas numa linha
- As palavras gigantes com efeito próprio saíram: o cliente achou a seção sem sentido. Agora Escuta, Exame, Plano e Retorno cabem numa tela, ligadas por uma linha; do Retorno sai um arco que volta ao Exame.
- motion.js calcula --l (linha) e --v (arco) pela rolagem e liga .on em cada etapa. Sem JS ou com reduced motion, tudo aparece desenhado. Até 900px a linha é vertical, com o arco à esquerda.

## 2026-12-22 · Oitava seção: "Quando vale marcar uma consulta?" (correções)
- As fotos estavam trocadas (acne mostrava sardas). Agora: sinal-pinta.webp e sinal-acne.webp (closes de docs/orig/pinta.jpg e acne.jpg) e sinal-mancha.webp (docs/orig/olho.jpg).
- Cartões mais baixos e títulos maiores, para diminuir o vazio nos fechados. Empilham a partir de 1100px (antes 900px): entre as duas larguras o texto não cabia no cartão fechado.
- Respiro entre foto e número no empilhado. Link "Agendar minha consulta" no fim.
- Cache v=20261222v.

## 2026-12-22 · Consulta: ritmo da linha
- Queixa do cliente: o desenho terminava antes de a pessoa chegar às etapas. Agora, em telas a partir de 901 x 620, a seção tem 320svh e a tela fica presa (.proc-palco); a linha anda de etapa em etapa, com pausa em cada uma, e o texto surge quando ela chega.
- Até 900px não prende: a ponta da linha acompanha a altura de leitura (72% da tela). Tela larga e com menos de 620px de altura: tudo desenhado.
- O arco do Retorno só começa depois que a linha termina. O movimento é suavizado, então uma rolagem brusca não faz a linha saltar.
- Testar ritmo com Chrome real (puppeteer e roda do mouse): o navegador embutido quase não gera quadros em segundo plano.
- Cache v=20261222x.


## 2026-12-22 · Hero: a luz é da doutora
- Pedido do cliente: faltava impacto na doutora. Ela entra como silhueta cobalto e uma luz lateral, da esquerda para a direita, revela a foto (.lz-sil, animação m-luz em motion.css). A anotação "a pele lida de perto" só aparece depois.
- Depois da entrada: luz azul-gelo no cabelo e nos ombros (.lz-e e .lz-d) e sombra azulada no jaleco. Com mouse, --px clareia o lado do cursor e escurece o oposto. No celular a luz fica fixa. O rosto mantém a cor natural.
- Imagens: hero-medica-3.webp, hero-medica-m-3.webp, hero-luz-e.webp e hero-luz-d.webp, geradas por docs/hero-luz.py.
- A sombra de .lz::after fica em .15 de opacidade: com .34 o jaleco parecia cinza.
- A etiqueta tracejada virou o texto discreto .hero-nota ("foto ilustrativa").
- Sem JS ou com reduced motion: foto já iluminada, sem silhueta.
- Cache v=20261222y.

## 2026-12-22 · Autoexame ABCDE retirado
- Decisão do cliente: a seção saiu inteira (HTML, CSS, JS e o link "Autoexame" do menu). Depois de "Quando vale marcar uma consulta?" vem direto o Sobre. Para recuperar: commit 34a2667.
- As classes .ab-l, .ab-full e .ab-side continuam: são do título do Sobre.
- Efeito colateral: saiu a única faixa azul-gelo da metade de baixo. Dos sinais até o contato, o fundo é um tom só.
- Contato ("Sua pele merece uma consulta inteira."): aprovado pelo cliente, não mexer.
- Cache v=20261222z.

## 2026-12-22 · Hero: entrada da doutora mais rápida
- Queixa do cliente: o efeito demorava muito. A partir da abertura da cortina, a luz termina em 1,25s (antes 2,95s) e a anotação em 1,55s (antes 3,4s).
- Cache v=20261223a.

## 2026-12-22 · Sobre: "sem jargão" passa a acontecer na tela
- Quatro termos médicos (.jargao) entram grandes ao lado do retrato. Ao chegar à altura de leitura, cada um é riscado, encolhe e a palavra comum sobe em azul. Sem JS ou com reduced motion, tudo já traduzido.
- Retrato fixo (sticky) enquanto os termos passam; até 600px, tudo empilhado.
- Fundo #dfe5f7 de ponta a ponta: é a quebra de cor entre os sinais e os depoimentos. Conteúdo alinhado em --max, como as seções vizinhas.
- Currículo em .about-cv: três fatos em destaque e os quatro eventos discretos.
- Cuidado: as seções usam content-visibility. Um IntersectionObserver criado no carregamento recebe top = 0 para itens ainda não desenhados; não tratar 0 como "já passou".
- Cache v=20261223b.

## 2026-12-22 · Depoimentos: "De longe, uma nota. De perto, 212 pessoas."
- O 4,9 é formado por 212 pontos (197 cobalto = cinco estrelas, 15 claros = demais notas), em canvas (pontos.js). Coordenadas tiradas da Instrument Serif por docs/pontos-49.cjs.
- Na rolagem os pontos se soltam em três grupos e viram poros ao lado de cada depoimento; um deles cresce. O destino é o .rv-poro de cada item, então o layout manda. No trajeto quase somem, para não sujar o texto.
- Saíram o gráfico de barras, as estrelas, a contagem animada e o alinhamento à direita. A frase "em quatro meses minha pele estava outra" saiu por soar como promessa de resultado.
- Reduced motion: 4,9 formado, frases abertas, sem poros. Sem JS: "4,9" em texto.
- Cache v=20261223c.

## 2026-12-23 · Mito ou verdade: só correções
- Decisão do cliente: manter o desenho; a proposta "O mito cai" foi recusada.
- "Mito" deixou de aparecer riscado (lia-se "não é mito"). Perguntas viraram afirmações. Título: "o que dizem da sua pele."
- Placar fixo durante a lista: coluna à esquerda no computador, barra compacta sob o cabeçalho até 900px. Cada traço corresponde à sua pergunta.
- Resposta abre com altura animada (450 ms); com reduced motion, direto.
- Saiu "pele desidratada pode até produzir mais oleosidade": afirmação médica sem fonte.
- Cache v=20261223d.

## 2026-12-23 · Hero, mural e tratamentos refeitos; Sobre e Depoimentos voltam atrás
- Hero: cenário cobalto de ponta a ponta, nome em azul-gelo, médica maior e cortada pela base (height 130% da linha). A cabeça começa abaixo do nome, sem sobrepor letra. Saiu o ponto de exame. Cabeçalho transparente e branco (.topo) enquanto a hero está na tela.
- Mural: faixas sem vão, sobem em alturas diferentes (--d) e assentam com os olhos na mesma linha, a 26% da altura (--h, --y e --x por foto).
- Tratamentos (.falas): a pele fala em primeira pessoa. Quatro painéis de cores diferentes, sticky, um cobre o outro; abaixo de 640px de altura rolam normais. Imagens fala-*.webp geradas de docs/orig.
- Sobre: a lista de termos médicos foi recusada ("sem sentido"); voltou a versão do commit 303ba5b.
- Depoimentos: a nota em pontos foi recusada; voltou a primeira versão (commit f5d107b: nota e três cartões), com a contagem corrigida para 4,9 e a frase do Gustavo sem promessa de resultado.
- Cache v=20261223e.
