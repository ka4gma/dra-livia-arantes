# Dra. Lívia Arantes — site conceitual de dermatologia

Projeto de estudo/portfólio criado em 2026-12-21 no padrão aprovado da Dra. Carmen Zamarian (v2). **Cliente fictício**: nome, CRM, endereço, valores, avaliações e depoimentos inventados e rotulados na página. Fotos do Unsplash.

## Direção
- Conceito "ler a pele": a dermatologista examina de perto antes de indicar. Ferramenta interativa = autoexame ABCDE de pintas (no lugar do teste Norwood da Carmen).
- Paleta: ameixa #141011 / #1d1718, pó #f6eee9, argila rosada #e8a98e (acento no escuro), argila escura #9b4a33 (acento no claro). Botão gradiente #f7cdb8→#e8a98e→#d48c6e, texto #1a1011.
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
