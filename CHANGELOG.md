# Histórico de versões

Regra: **antes de cada atualização**, gravar a versão atual com `./salvar-versao.sh vX.Y.Z`
(cria uma cópia em `versoes/vX.Y.Z/`), adicionar a linha em `versoes/index.html`,
e só então fazer as mudanças. Depois, subir o número em `VERSAO` (`js/dados.js`) e anotar abaixo.

## v0.28.2 (23/12/2026): dev promovido ao teste
- O site de teste ficou igual ao dev (v0.28.2): fotos aparecem mais rápido (dev v0.28.1) e datas e hóspedes vão junto para o motor de reservas (dev v0.28.2). A versão anterior do teste foi gravada em versoes/v0.28.0/.

## dev v0.28.2 (23/12/2026, só no dev): datas vão junto para o motor de reservas
- As datas e o número de hóspedes escolhidos no site seguem no link do HSystem (6 pousadas) e do Omnibees (Gauleses). Regras em DATAS_NO_LINK (js/app.js).
- Sem as duas datas, ou com data que já passou, o motor abre como antes, sem datas. Todos os hóspedes vão como adultos.
- O botão "Reservar" da barra de baixo no celular também leva as datas.
- Versão anterior do dev gravada em versoes/dev-v0.28.1/.

## dev v0.28.1 (23/12/2026, só no dev): fotos aparecem mais rápido
- Visual igual (conferido pixel a pixel). Pedido: fotos das hospedagens demoravam para aparecer.
- Com a página pronta, as fotos que ainda faltam baixam sozinhas em segundo plano, de cima para baixo (não roda com "economia de dados" do celular; fotos de outros sites ficam de fora).
- A busca da foto começa bem antes de o bloco chegar na tela, e foto que já baixou aparece na hora quando a lista é refeita (filtros).
- Arquivos menores: cartões de destino usam versão de 720 px (antes a foto inteira de até 1280 px); bolinhas "Para onde vamos?" com 400 px; no celular em pé, a capa baixa só o recorte central que aparece na tela (~40% mais leve).
- Teste com internet lenta simulada (1,6 Mbps), rolando a página inicial: blocos vistos sem foto 8 → 0 no celular e 19 → 0 no computador.
- `otimizar-fotos.py` também cria as novas versões (`destino-*-m.webp`, `capa/capa-N-m.webp`).

## v0.28.0 (22/12/2026): dev promovido ao teste
- O site de teste ficou igual ao dev (v0.28.0): grupo 1 do checklist técnico, Quem somos e avaliações do site oficial. A versão anterior do teste foi gravada em versoes/v0.27.1/.

## dev v0.28.0 (22/12/2026, só no dev): checklist técnico, grupo 1
Os números são os itens do checklist enviado em 22/12.
- Casa Rosado virou "Casa Rosado Beira Mar Guest House" e saiu do filtro "Casas e chalés" (2).
- Gauleses: saiu a lista de comodidades que parecia ser da Santo Antônio; ficaram café da manhã, piscina aquecida, jacuzzi e estacionamento (1).
- Botão "Consultar disponibilidade e reservar" na caixa de reserva, no começo (celular) e no fim da página da hospedagem (16).
- Parceiro: botão de WhatsApp "Solicite uma análise comercial da sua hospedagem" na abertura e no contato; o formulário vem depois (22).
- Título da página inicial sugerido no checklist (29), descrição de cada foto das hospedagens em FOTOS_DESCRICAO (32) e imagem de prévia ao compartilhar o link (36).
- Menu: "Destinos" ficava branco sobre bege nas páginas de destino (40).
- Quem somos com o texto do site oficial. Avaliações do site oficial no lugar dos depoimentos de exemplo (AVALIACOES). As 3 da Casa Rosado estão guardadas sem aparecer: falam da casa inteira, conferir com o pai (AVALIACOES_A_CONFERIR).
- Versão anterior do dev gravada em versoes/dev-v0.27.1/.

## v0.27.1 (17/12/2026): dev promovido ao teste
- O site de teste ficou igual ao dev (v0.27.1). A versão anterior do teste foi gravada em versoes/v0.25.0/.
- Entrou no teste: logo e sol menores na capa do celular (dev v0.25.1), site mais rápido com o mesmo visual (dev v0.26.0, ver RAPIDEZ.md) e ajustes de leitura (dev v0.27.x: WhatsApp verde mais escuro, "Conheça nossa gestão" com texto azul-marinho, textos do parceiro mais escuros, bolinhas da capa maiores para o dedo).

## dev v0.27.1 (14/12/2026, só no dev)
- Ajustes de leitura aprovados e ligados para todos no dev (AJUSTE_LEITURA = true): WhatsApp verde mais escuro, "Conheça nossa gestão" com texto azul-marinho, textos do parceiro mais escuros e bolinhas da capa com área de toque maior. `?leitura=0` ainda mostra como era.

## dev v0.27.0 (14/12/2026, só no dev): prévia de ajustes de leitura (desligada)
- Nada muda sozinho: os ajustes só aparecem com `?leitura=1` no endereço (vale nas outras páginas até fechar a aba; `?leitura=0` desliga). Para ligar de vez: `AJUSTE_LEITURA = true` em js/dados.js.
- Botões verdes do WhatsApp num verde mais escuro (texto branco legível); "Conheça nossa gestão" dourado com texto azul-marinho; títulos do "antes" e "e o ciclo recomeça" um pouco mais escuros; bolinhas da capa com área de toque maior (o ponto é do mesmo tamanho, fica mais espaçado).
- Versão anterior do dev gravada em versoes/dev-v0.26.0/.

## dev v0.26.0 (14/12/2026, só no dev): rapidez e autonomia
- Visual igual (conferido pixel a pixel no celular e no computador). Detalhes e medições em `RAPIDEZ.md`.
- Capa: só a 1ª foto baixa ao abrir; cada próxima baixa enquanto a atual está na tela (antes eram as 8 de uma vez, ~1,4 MB).
- Fotos de cartões, destinos e da página de parceiro só baixam quando estão perto de aparecer na tela; bloco escondido no celular não baixa foto.
- Versões pequenas: bolinhas "Para onde vamos?" (recorte de 560 px), logos das hospedagens (240 px) e logo do rodapé. Se faltar a pequena, o site usa a grande. Script novo `otimizar-fotos.py` gera as pequenas de fotos novas.
- Sem "pulo" da página ao carregar (capa, parceiro, destino e pousada).
- Ícone do site na aba do navegador e no atalho do celular (símbolo da logo). Saiu um arquivo inexistente (hero.jpg) que dava erro.
- Descrição para o Google nas páginas de destino, hospedagem, quem somos e reserva.

## dev v0.25.1 (14/12/2026, só no dev)
- Celular: logo da capa um pouco menor (150 → 130 px) e o sol atrás dela proporcionalmente menor (de ~1,7 para ~1,45 vez a logo), para não encostarem no título "Destinos incríveis...". A linha "Central de reservas & gestão hoteleira" continua legível. Computador sem mudança.

## v0.25.0 (14/12/2026): dev promovido ao teste
- O site de teste ficou igual ao dev (v0.25.0): menu do topo com pílula azul-marinho translúcida sobre a foto da capa (opção A). A versão anterior do teste foi gravada em versoes/v0.24.2/.

## dev v0.25.0 (13/12/2026, só no dev)
- Menu do topo (Destinos, Hospedagens, Quem somos) mais legível sobre a foto da capa. Três opções para comparar no endereço: ?menu=A (pílula azul-marinho translúcida atrás do menu, que vira a pílula branca ao rolar; padrão por enquanto), ?menu=B (degradê escuro no alto da capa) e ?menu=C (só o texto mais forte, sem fundo). A escolha fica em MENU_CAPA (js/dados.js).

## v0.24.2 (13/12/2026): tudo do dev promovido ao teste
- O site de teste ficou igual ao dev (v0.24.2). A versão anterior do teste foi gravada em versoes/v0.18.0/.
- Entrou no teste tudo do dev v0.19 a v0.24.2: logos das hospedagens (selo junto do nome, logo na página, faixa "Quem já está com a gente", símbolos no mapa), página de parceiro nova (formulário com link obrigatório, aperto de mãos, pilares lado a lado, antes × depois que acende com a rolagem, sem numeração), topo em ilhas flutuantes, logos oficiais de Reservas e Gestão, logo da capa maior sem a frase e sol proporcional.
- O selo DEV continua só no ambiente dev.

## dev v0.24.2 (13/12/2026, só no dev)
- O sol nascendo atrás da logo da capa agora acompanha o tamanho dela (sempre cerca de 1,7 vez a logo e centrado nela), no computador e no celular. Se o tamanho da logo mudar de novo, o sol se ajusta sozinho.

## dev v0.24.1 (13/12/2026, só no dev)
- Logo da capa: o quadrado agora mostra só o símbolo, o nome e "Central de reservas & gestão hoteleira". A frase "Onde cada viagem..." fica só no rodapé.
- Logo da capa maior para essa linha de baixo ficar legível: 140 → 230 px no computador, 88 → 150 px no celular. O texto da capa desceu para dar espaço.

## dev v0.24.0 (12/12/2026, só no dev)
- Logos oficiais aplicadas (enviadas pelo pai). São duas: **Reservas** (público final, frase "Onde cada viagem se transforma em uma história única.") e **Gestão** (parceiros, frase "Gestão estratégica que transforma ocupação em lucro.").
- Capa: o quadrado azul-marinho agora é a logo de Reservas, recortada da imagem de 1024 px (bem mais nítida que a anterior, que vinha de um print).
- Topo ao rolar: a logo redonda mostra só o símbolo (sol + ondas), que fica legível mesmo pequeno.
- Rodapé: a marca completa com fundo transparente (sem o quadrado), e a frase do fim virou "Onde cada viagem se transforma em uma história única.". Na página de parceiro a frase continua a de gestão.
- Parceiro: logo de Gestão (com a frase) no alto do bloco azul.
- Arquivos novos em img/: logo-reservas.webp, logo-gestao.webp, logo-simbolo.webp, logo-reservas-marca.webp, logo-gestao-transparente.webp. O fundo transparente foi calculado a partir do azul-marinho: serve para fundo escuro. Para fundo branco, precisa do arquivo original do designer.

## dev v0.23.0 (12/12/2026, só no dev)
- Topo em "ilhas" flutuantes (todas as páginas): saiu a faixa branca de ponta a ponta. Agora há uma pílula branca com Destinos, Hospedagens e Quem somos à esquerda, a logo redonda sozinha no centro (com anel branco) e o botão "Conheça nossa gestão" numa pílula à direita. Cada uma tem sombra leve e desfoque, e a página aparece entre elas.
- Nas páginas com foto (início e destinos), as ilhas se formam aos poucos com a rolagem, junto com o giro da logo. Nas outras, já ficam formadas.
- No celular: ☰ numa ilha redonda à esquerda, a logo no centro e o botão à direita. O menu aberto vira um cartão arredondado.

## dev v0.22.1 (12/12/2026, só no dev)
- Antes × depois: as respostas douradas agora acendem AOS POUCOS conforme a tela desce e voltam a apagar quando sobe, ligadas à rolagem como a logo (antes acendiam uma vez só). Com "reduzir movimento", ficam sempre acesas.

## dev v0.22.0 (12/12/2026, só no dev)
- Parceiro: saiu a numeração "0X / 09" de todas as seções.
- "Seu tempo está na operação": os 5 cartões viraram ANTES × DEPOIS. Cada linha mostra a dor (cinza, riscada) → a resposta da Lá Vem Férias (branco com dourado), e a resposta "acende" quando a linha entra na tela (todas acesas com "reduzir movimento"). Ícones de teclado trocados por ícones de linha (olho, etiqueta, rede, relógio, gráfico). As respostas usam só o que a própria página já promete (seções de tecnologia, apresentação e pilares).
- A faixa azul ganhou "Veja como fazemos →", que leva aos 4 pilares.

## dev v0.21.1 (12/12/2026, só no dev)
- Pilares (06/09): título encurtado para "Quatro especialidades. Uma só direção." (o centro do ciclo, "Vender melhor", responde qual é a direção).
- No computador, lado a lado: título, texto, descrição do pilar e transparência + botão à esquerda; o círculo à direita. No celular continua empilhado (título, ciclo, transparência).

## dev v0.21.0 (12/12/2026, só no dev)
- Parceiro, "Quatro especialidades" (06/09): os 4 cartões viraram um CICLO. Os pilares ficam em volta de um círculo com setas douradas em sequência e "Vender melhor" no centro. Ao passar o mouse ou tocar num pilar, a descrição aparece ao lado; sem interação, o destaque gira sozinho a cada 4 s (parado com "reduzir movimento").
- No celular vira uma linha do tempo vertical com as descrições abertas e "↻ e o ciclo recomeça" no fim.

## dev v0.20.2 (12/12/2026, só no dev)
- Parceiro: ícone de "Com parceria" virou um aperto de mãos claro (uma mão apertando a outra), no mesmo traço dourado.
- Voltou o "09 / 09" em "Seu próximo passo" (é a última das 9 etapas da página).

## dev v0.20.1 (12/12/2026, só no dev)
- "Link da propriedade" agora é OBRIGATÓRIO (será usado para verificar a propriedade). Saiu o "(opcional)"; embaixo do campo explica que pode ser site, Instagram ou Booking.
- Aceita link com ou sem https:// e também @perfil do Instagram (vira instagram.com/perfil). Sem link válido, o formulário avisa e não envia.

## dev v0.20.0 (12/12/2026, só no dev)
- Parceiro, "Seu próximo passo": formulário mais curto (saíram tipo e número de unidades; entrou "Link da propriedade", opcional). A mensagem do WhatsApp leva o link.
- Os 3 pontos da esquerda viraram ícones dourados com título curto.
- Embaixo do botão: "Você envia → A gente conversa → Proposta sob medida" e "Respondemos em até 24 h". É EXEMPLO, a confirmar com o pai: muda em `PARCEIRO_PASSOS` e `PARCEIRO_PRAZO` (`dev/js/dados.js`).
- Botão com o ícone do WhatsApp; saiu o "09 / 09" do canto.

## dev v0.19.2 (12/12/2026, só no dev)
- "Quem já está com a gente" em azul-marinho (o dourado ficava apagado no branco) e com a fonte um pouco maior.

## dev v0.19.1 (12/12/2026, só no dev)
- Escolha do usuário: selo do símbolo **junto do nome** nos cartões é o padrão (`SELO_HOSPEDAGEM = "nome"`).
- "Quem já está com a gente" (parceiro) com a fonte um pouco maior.

## dev v0.19.0 (12/12/2026, só no dev)
- Logos das hospedagens em uso. Símbolos recortados em `img/logos-hospedagens/simbolos/`; campos `logo` e `simbolo` em cada hospedagem (sem símbolo, aparecem as iniciais).
- Selo nos cartões: no canto da foto (`SELO_HOSPEDAGEM = "canto"`) ou junto do nome ("nome"); dá para comparar com `?selo=canto` / `?selo=nome`.
- Logo completa ao lado do nome na página da hospedagem.
- Página de parceiro: faixa "Quem já está com a gente" com as logos.
- Mapa: símbolos das hospedagens ao lado de cada destino (`?mapa=pinos` mostra o mapa sem eles).

## v0.18.0 (12/12/2026): o dev passou para o teste
Aprovado pelo usuário. v0.14.2 gravada antes em `versoes/v0.14.2/`. O teste agora tem tudo que estava no dev:
- Ondas da logo, sol nascendo, mapa ilustrado com abas (Bahia, Sul) e contagem regressiva.
- As 13 hospedagens da lista oficial (Village da Mata e Casa Brisa do Mar "em breve").
- Reservas numa camada única (motor de cada pousada; WhatsApp só como apoio) e preço só como vitrine "a partir de".
- "Como funciona" corrigido: 1 Escolha, 2 Reserve online (site oficial de reservas da pousada, cartão ou Pix), 3 Pronto. WhatsApp ficou só para dúvidas, embaixo.
- Outros textos que tratavam o WhatsApp como caminho da reserva revisados (descrição do site, "Quem somos", botão das ofertas agora leva à hospedagem).

## dev v0.17.0 (12/12/2026, só no dev)
- Mapa ilustrado com abas por região ("Bahia" e "Sul"), no lugar do quadrinho de outros estados. A Praia do Rosa ganhou o desenho do litoral de Santa Catarina.
- As abas saem sozinhas do campo `uf` de cada destino. Estado novo sem desenho ainda aparece (pinos sobre o mar, pelas coordenadas); o litoral dele pode ser acrescentado em `MAPA_REGIOES` (`dev/js/app.js`).

## dev v0.16.0 (12/12/2026, só no dev)
- Reservas numa camada única: `reservar(hospedagem, { entrada, saida, hospedes })` em `dev/js/app.js`. Cada hospedagem diz o motor em `dev/js/dados.js`: `reserva: { tipo, link }`, com tipos hsystem, omnibees, ayrton, proprio e whatsapp.
- Casas marcadas como "ayrton"; sem link ainda, vão sozinhas para o WhatsApp.
- Tipo "proprio" abre a página `reservar.html` ("Reserva direta pelo site: em breve"), que é o lugar do futuro motor próprio.
- Lugar reservado (`DATAS_NO_LINK`) para mandar as datas no link do HSystem/Omnibees quando os parâmetros forem confirmados.
- Preço é só vitrine: "a partir de R$ X" (campo `precoDesde`). Sem preço, o valor some e fica só o botão.

## dev v0.15.1 (12/12/2026, só no dev)
- Hospedagens iguais à lista oficial do pai (13): entraram Village da Mata (Arraial d'Ajuda) e Casa Brisa do Mar (Imbassaí), ainda só com nome e destino ("Fotos e descrição em breve").
- Rancho do Limão escondido com `ativa: false` (não está na lista); com isso o destino Sana saiu sozinho.
- Nomes como na lista: "Mestre & Lord Apart Hotel", "Casa Mãe", "Casa Filha".
- `salvar-versao.sh --dev` grava também o ambiente dev (dev v0.15.0 gravada em versoes/dev-v0.15.0/).

## dev v0.15.0 (12/12/2026, só no dev)
- Ambiente dev criado em `dev/`: ondas da logo, sol nascendo, mapa ilustrado, contagem regressiva, Casa Mãe, Casa Filha e Rancho do Limão, e estrutura para adicionar/retirar hospedagens.

## v0.14.2 (12/12/2026)
- Corrigido o link de reserva da Pousada Mar à Vista: faltava o último caractere do código da pousada no sistema de reservas (conferido no cartão de visita airgo.bio/lavemferias).
- Novo ambiente **dev** em `dev/` (veja o README): ideias maiores são testadas lá antes de vir para cá.

## v0.14.1 (12/12/2026)
- Correção: logo depois da publicação, o navegador podia juntar a página nova com o estilo antigo guardado no cache, e a esteira aparecia quebrada (bolinhas empilhadas em coluna). Agora os arquivos de estilo e script levam a versão no endereço (`?v=0.14.1`), então cada versão nova força o navegador a baixar tudo de novo.

## v0.14.0 (11/12/2026)
- "Para onde vamos?" virou uma esteira contínua: as bolinhas dos destinos andam devagar para o lado, em loop sem fim (uma volta leva 70 s no computador e 45 s no celular), com as bordas se desfazendo suavemente.
- Ela para quando o mouse passa por cima (e a bolinha continua crescendo) ou quando o dedo toca no celular; volta a andar 2,5 s depois de soltar.
- Ordem alfabética mantida. Com "reduzir movimento" ativado no aparelho, as bolinhas ficam paradas.

## v0.13.0 (11/12/2026)
- Transição da logo do topo mais lenta e macia: precisa rolar quase o dobro (420 px no computador, 260 px no celular) e a logo acompanha a rolagem com um leve atraso.
- Escolhida a animação "giro": a logo dá uma volta completa (360°) enquanto vira círculo. Dá para voltar para a versão sem giro trocando ANIMACAO_LOGO para "suave" em js/dados.js.

## v0.12.2 (11/12/2026)
- Logo sobre a foto da capa um pouco maior e centralizada: de 112 para 140 px no computador e de 76 para 88 px no celular. Ao rolar ela continua encolhendo até a logo redonda.

## v0.12.1 (11/12/2026)
- "Para onde vamos?": bolinhas um pouco menores no computador (de até 210 px para até 170 px) e título um pouco maior.
- Rodapé: coluna da marca mais forte (logo maior, "Central de reservas & gestão hoteleira" em dourado, frase curta e link "Conheça a Lá Vem Férias"). "Seja nosso parceiro" virou um bloco em destaque embaixo de Atendimento, com "Tem uma pousada?" e botão dourado.

## v0.12.0 (11/12/2026)
- Rodapé completo, em colunas: logo redonda + "Central de reservas & gestão hoteleira" + Quem somos; Destinos (os 8, em ordem alfabética); Hospedagens (todas, em ordem alfabética) + "Seja nosso parceiro"; Atendimento com ícone do WhatsApp e do Instagram.
- Embaixo de tudo, centralizada, a frase da logo: "Gestão estratégica que transforma ocupação em lucro."
- Logo: agora usa uma cópia local da imagem enviada pelo usuário (img/logo.webp), que carrega sempre, em vez do link do site antigo. Ainda falta o arquivo oficial em PNG transparente.

## v0.11.5 (11/12/2026)
- "Para onde vamos?" no computador: as bolinhas dos destinos ficaram maiores (crescem com a tela, até 210 px) e distribuídas por toda a largura da faixa. No celular continua a fileira que arrasta para o lado.
- Topo: saiu o botão verde "WhatsApp"; fica só o botão redondo flutuante no canto de baixo.
- Capa: saiu a frase "Seja parceiro Lá Vem Férias... Seja nosso parceiro →" embaixo da busca (o acesso continua em "Conheça nossa gestão").
- Logo sobre a foto com os cantos levemente arredondados (continua virando redonda ao rolar).

## v0.11.4 (11/12/2026)
- Rodapé: o nome "Lá Vem Férias" em texto foi trocado pela logo redonda, com um aro dourado.

## v0.11.3 (11/12/2026)
- Destinos em ordem alfabética em todo o site: faixa "Para onde vamos?", seção "Escolha o destino ideal...", lista de destinos da busca e "outros destinos" na página de cada destino.
- Filtros das hospedagens também em ordem alfabética ("Todas" continua primeiro).
- Link "Destinos" do rodapé leva à seção de destinos da página inicial.

## v0.11.2 (11/12/2026)
- Sobre a foto da capa a logo volta ao formato original (quadrado). Ela só fica redonda quando a página rola: os cantos vão arredondando aos poucos enquanto ela encolhe e vira a logo redonda do topo branco.

## v0.11.1 (11/12/2026)
- A página começa direto na foto da capa: a faixa amarela "Protótipo..." saiu do topo e foi para o rodapé.
- O fundo branco do topo não aparece mais como uma meia barra branca no meio da rolagem: ele desce e vai ficando visível junto com a logo virando redonda.

## v0.11.0 (11/12/2026)
- Faixa de números (9 hospedagens / 8 destinos / 2 estados) trocada por "Para onde vamos?": bolinhas com a foto dos 8 destinos, que levam à página de cada um. Ao passar o mouse, a bolinha cresce com um leve "pulo" e a foto dá zoom. No celular dá para arrastar para o lado.
- Logo oficial (quadrado azul-marinho) agora aparece recortada em círculo, sobre a foto e no topo branco. Se ela não carregar, entra a cópia provisória do WhatsApp.
- Celular: ☰ à esquerda, logo no meio e "Conheça nossa gestão" (sem a seta) à direita. O menu ☰ ficou só com Destinos 🏝️, Hospedagens 🏡 e Quem somos 👋 (emoji antes da palavra), sem WhatsApp e gestão, que já estão no botão flutuante e no topo.

## v0.10.1 (11/12/2026)
- Celular: a legenda do destino e os pontinhos do carrossel da capa ficaram centralizados (antes os pontinhos iam para a direita).

## v0.10.0 (11/12/2026)
- Transição lisa do topo, acompanhando a rolagem (início e destinos):
  - a faixa branca desce do alto aos poucos, em vez de aparecer de uma vez;
  - a logo grande vai encolhendo e sumindo enquanto a logo redonda aparece crescendo e girando de leve no mesmo lugar;
  - o menu passa do branco para o escuro junto.
- A transição termina depois de rolar 240 px no computador e 160 px no celular. Quem pede "menos movimento" no aparelho vê a troca direta.

## v0.9.0 (11/12/2026)
- Sobre a foto da capa (início e destinos) a logo ficou maior (112 px no computador, 76 px no celular) e sem o selo branco atrás, só com uma sombra leve.
- Quando a página rola, e nas páginas sem foto grande, o topo mostra a logo redonda (azul-marinho, como a foto de perfil do WhatsApp), com 64 px no computador e 50 px no celular.
- A logo redonda é PROVISÓRIA: recortada do print do WhatsApp (img/logo-redonda.webp). Para trocar, basta substituir o arquivo ou mudar LOGO_REDONDA em js/dados.js.

## v0.8.0 (11/12/2026)
- Logo maior e centralizada no topo, com o menu dividido dos dois lados (Destinos, Hospedagens e Quem somos à esquerda; WhatsApp e gestão à direita).
- Na página inicial e nas páginas de destino, o topo fica transparente sobre a foto, com a logo grande (92 px) num selo branco. Ao rolar a página, vira uma faixa branca com a logo em 52 px. Nas outras páginas a logo tem 60 px. No celular: 62 px sobre a foto, 46 px nas outras páginas e 42 px ao rolar, com o menu ☰ à direita.
- Carrossel da capa: as 4 fotos sem legenda agora mostram o destino, como o pai indicou: recife com barcos = Guarajuba, casas coloridas = Porto Seguro, pôr do sol no rio = Ilha de Boipeba, coqueiros com a lagoa = Praia de Santo Antônio.
- Praia de Santo Antônio ganhou foto própria de destino (a dos coqueiros com a lagoa), no lugar da foto da pousada.

## v0.7.0 (11/12/2026)
Pontos fortes do site atual trazidos para o protótipo:
- Botão "Reservar agora" abre o motor de reservas que o site atual já usa: HSystem para Chalés Paraíso do Arraial, Villa do Cajueiro, Mar à Vista, Sky Dream, Mestre Lord e Pousada Praia de Santo Antônio; Omnibees para a Pousada Gauleses. Casa do Renato e Casa Rosado continuam pelo WhatsApp. Nas pousadas com motor, o WhatsApp fica como "Tirar dúvidas".
- Logo oficial no topo (puxada do site atual; se não carregar, aparece o nome em texto).
- Seção "Ofertas Lá Vem Férias" na página inicial, com as 3 ofertas do site atual (15% off na Gauleses, 3 por 2 na Villa do Cajueiro, pacote casal na Mar à Vista).
- Celular: menu ☰; o botão flutuante do WhatsApp não cobre mais o "Reservar"; datas, busca e formulário de parceiro não passam mais da largura da tela.

## v0.6.0 (11/12/2026)
- Mestre Lord Apart Hotel: 16 fotos reais escolhidas entre as ~150 enviadas (piscina, área gourmet, fachada e jardim, varanda, quartos, salas, cozinha e banheiro), em WebP. Fotos com carro e placa à vista ficaram de fora, assim como as repetidas.
- Capacidade de cada apartamento continua "a confirmar".

## v0.5.0 (11/12/2026)
Ajustes pedidos pelo pai no PDF "Ajustes Site La Vem Ferias" (out/2026):
- Textos "Conheça ..." reais dos 8 destinos. A página do destino não fala das hospedagens no texto e não tem quadro de destaques.
- Página do destino lista cada hospedagem com foto, acomodação, itens, "Reservar agora" (leva à página da pousada) e o texto "Sobre a propriedade" ao lado.
- Página da pousada: texto "Sobre a propriedade" real e "Comodidades e estrutura" em 3 colunas (principais, quarto, lazer e arredores) com as listas do pai.
- Capacidades e etiquetas corrigidas (Casa do Renato até 6, Gauleses suítes de 2 a 5, Mar à Vista e Villa do Cajueiro até 3, Chalés 30 m²). Nomes: "Chalés Paraíso do Arraial", "Casa do Renato Lençóis".
- Os 4 apartamentos que apareciam soltos em Porto Seguro saem da lista: agora são as acomodações do Mestre Lord Apart Hotel (fotos do Mestre Lord ainda não chegaram).
- Menu: "Quem somos" e botão "Conheça nossa gestão". Rodapé: "Seja um parceiro". Página inicial: link "Seja nosso parceiro" abaixo da busca, frase nova nos destinos e bloco B2B "Sua hospedagem tem potencial para ir mais longe".
- Página "Seja nosso parceiro" refeita no modelo da prévia (gestão comercial hoteleira, 9 seções), com fotos reais das pousadas e formulário que manda a mensagem pronta pelo WhatsApp.
- Cores da logo: azul-marinho e dourado.
- Pendências com o pai: motor de reservas (o botão continua no WhatsApp), lista de comodidades da Gauleses x Pousada Praia de Santo Antônio, capacidade de cada apartamento do Mestre Lord.

## v0.4.0 (11/12/2026)
- Fotos reais: 8 pousadas (5 a 6 fotos cada), 7 destinos e 8 fotos de capa, convertidas para WebP (foto grande para a galeria, pequena para os cartões).
- Topo da página inicial vira um carrossel de capas, trocando a cada 6 segundos, com o nome do destino e link para ele.
- Galeria da pousada: clicar em uma foto abre todas em tela cheia.
- salvar-versao.sh não copia mais a pasta img/ (as versões antigas usam a img/ principal).

## v0.3.0 (10/12/2026)
- Escopo representado no protótipo: página de cada destino (texto, quando ir, o que fazer, hospedagens), página "Seja parceiro", página "Sobre e contato".
- Página da pousada ganha a seção "Acomodações" com os tipos de quarto (onde já temos os dados).
- Topo e rodapé iguais em todas as páginas (js/layout.js), com menu completo.

## v0.2.0 (10/12/2026)
- Atalhos de busca acima da lista (Pé na areia, Café da manhã, Aceita pet, Casas e chalés, Com cozinha, Família e grupos), inspirados no quartoavista.com.br.
- Cartão de cada hospedagem mostra a capacidade ("Até N hóspedes").

## v0.1.2 (09/12/2026)
- Faixa de números: troca o bloco "Atendimento / de gente, pelo WhatsApp" por "2 estados: Bahia e Santa Catarina".

## v0.1.1 (08/12/2026)
- Versão aparece no rodapé, com link para as versões anteriores.
- README com link para acessar o site e a regra de versões.
- Cópia da v0.1.0 guardada em `versoes/v0.1.0/`.

## v0.1.0 (08/12/2026)
- Primeiro protótipo: página inicial com busca, cards com preço, destinos, depoimentos, "Seja parceiro";
  página de cada pousada com comodidades, mapa e reserva pelo WhatsApp com mensagem pronta.
