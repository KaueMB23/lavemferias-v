/*
 * DADOS DO SITE — edite aqui para mudar pousadas, preços e textos.
 *
 * O que é REAL: nomes, destinos, e (desde a v0.5.0) os textos "Conheça" de cada destino,
 * o texto "Sobre a propriedade", as acomodações e as listas de comodidades de cada pousada,
 * enviados pelo seu pai no PDF de ajustes (out/2026).
 *
 * O que é EXEMPLO PROVISÓRIO (precisa ser confirmado com o seu pai):
 *   - precoDesde (preço "a partir de")
 *   - nota (as estrelas dos cartões)
 *   - capacidade quando marcada com capacidadeExemplo: true
 *   - "chamada" (frase curta do cartão), "quandoIr" e "passeios" dos destinos
 *
 * FOTOS: ficam na pasta img/ (veja img/LEIA-ME.md). Cada foto de pousada tem duas versões:
 * a grande (nome.webp) para a galeria e a pequena (nome-p.webp) para os cartões.
 * Enquanto a foto não existir, o site mostra um fundo colorido no lugar.
 */

// Versão atual do site (mostrada no rodapé). Veja CHANGELOG.md.
const VERSAO = "v0.28.0-dev";
// Qual ambiente é este: "teste" (raiz do site) ou "dev" (pasta dev/, ideias em teste). Os scripts trocam sozinhos.
const AMBIENTE = "dev";
// Animação da logo do topo ao rolar: "suave" (encolhe e arredonda) ou "giro" (volta completa virando círculo).
const ANIMACAO_LOGO = "giro";
// Menu do topo sobre a foto da capa: "A" pílula azul-marinho translúcida, "B" degradê escuro no alto, "C" só texto mais forte.
// Para comparar: ?menu=A, ?menu=B ou ?menu=C no endereço.
const MENU_CAPA = "A";
// Ajustes de leitura (prévia v0.27.0): contraste dos textos e bolinhas da capa maiores para o dedo.
// false = como antes. Para ver a prévia sem mudar nada: ?leitura=1 no endereço. true = liga para todos.
const AJUSTE_LEITURA = true;  // ligado em 14/12 (aprovado)
// Onda da logo usada como divisória: "A" simples, "B" com linha dourada, "C" três camadas (teste com ?onda=A no endereço).
const ONDA = "B";
// Selo com o símbolo da hospedagem nos cartões: "canto" (no canto da foto), "nome" (junto do nome) ou "nenhum".
// Para comparar: ?selo=canto ou ?selo=nome no endereço.
const SELO_HOSPEDAGEM = "nome";
// No mapa ilustrado, mostrar o símbolo das hospedagens no lugar do pino dourado (teste com ?mapa=pinos).
const MAPA_SIMBOLOS = true;
// Página de parceiro: o que acontece depois de enviar o formulário. EXEMPLO: confirmar com o pai (principalmente o prazo).
const PARCEIRO_PASSOS = ["Você envia", "A gente conversa", "Proposta sob medida"];
const PARCEIRO_PRAZO = "Respondemos em até 24 h";

// Logos oficiais (enviadas pelo pai em 12/12/2026). São duas:
// Reservas (público final), com a frase "Onde cada viagem se transforma em uma história única."
// Gestão (parceiros/B2B), com a frase "Gestão estratégica que transforma ocupação em lucro."
// Recortadas das imagens de 1024 px; o fundo transparente foi calculado a partir do azul-marinho
// (funciona sobre fundo escuro). Trocar pelos arquivos originais do designer quando chegarem.
const LOGO = "../../img/logo-reservas.webp";              // quadrado azul-marinho sobre a foto da capa (nome + linha de baixo, sem a frase)
const LOGO_REDONDA = "../../img/logo-simbolo.webp";       // só o símbolo (sol + ondas), vira círculo no topo
const LOGO_MARCA = "../../img/logo-reservas-marca-p.webp";  // transparente, sem a frase (rodapé); -p = tamanho do rodapé (v0.26.0)
// Logo de gestão (transparente, com a frase): ../img/logo-gestao-transparente.webp, no topo de parceiro.html.
const FRASE_RESERVAS = "Onde cada viagem se transforma em uma história única.";
const FRASE_GESTAO = "Gestão estratégica que transforma ocupação em lucro.";

// Ofertas, copiadas do site atual (lavemferias.com.br). Sem data de validade informada.
const OFERTAS = [
  { pousada: "pousada-gauleses", selo: "15% off", texto: "15% off para reservas antecipadas" },
  { pousada: "villa-do-cajueiro", selo: "3 por 2", texto: "3 diárias pelo preço de 2" },
  { pousada: "pousada-mar-a-vista", selo: "Pacote casal", texto: "Pacote casal com café incluso" },
];

const WHATSAPP = "5573999222098";
const INSTAGRAM = "https://instagram.com/lavemferias";

// DESTINOS: o texto "Conheça ..." (paragrafos + convite) é o texto real enviado pelo seu pai (PDF de ajustes, out/2026).
// "quandoIr" e "passeios" foram escritos para o protótipo: confirmar.
// Nome do estado de cada sigla (aparece na página do destino). Destino de um estado novo: acrescente aqui.
const UF_NOME = { BA: "Bahia", SC: "Santa Catarina", RJ: "Rio de Janeiro" };

// DESTINOS: "coord" = [longitude, latitude], usada no mapa ilustrado (pega no Google Maps).
// Um destino só aparece no site se tiver pelo menos uma hospedagem ativa.
const DESTINOS = [
  { id: "porto-seguro", coord: [-39.06, -16.44], nome: "Porto Seguro", uf: "BA", cor: ["#0e7c86", "#f2c46d"],
    resumo: "Praias animadas, barracas famosas e muita história.",
    paragrafos: [
      "Um dos destinos mais encantadores do litoral sul da Bahia, Porto Seguro reúne praias paradisíacas, águas mornas, extensos coqueirais e uma riqueza histórica e cultural que faz da cidade um dos lugares mais visitados do Brasil. Considerada um dos berços da história brasileira, a região combina natureza exuberante, tradição, alegria e a hospitalidade única do povo baiano.",
      "O Centro Histórico, conhecido como Cidade Alta, preserva construções coloniais, igrejas centenárias e mirantes com vistas deslumbrantes para o mar. Já a famosa Passarela do Descobrimento encanta com seu comércio, artesanato, restaurantes e uma vida noturna animada, repleta de sabores e manifestações da cultura local.",
      "Entre os principais atrativos estão as praias de Taperapuã, Mundaí, Coroa Vermelha e Mutá, conhecidas por suas águas convidativas, barracas de praia e paisagens tropicais. Passeios de escuna, mergulhos nos recifes, experiências gastronômicas e visitas aos destinos vizinhos, como Arraial d'Ajuda e Trancoso, tornam a viagem ainda mais especial.",
    ],
    convite: "Porto Seguro é um convite para descobrir a história do Brasil, celebrar a vida e viver experiências inesquecíveis em um dos destinos mais vibrantes e encantadores da Bahia.",
    quandoIr: "Ano todo. Setembro a março tem mais sol; julho e réveillon são os mais cheios.",
    passeios: ["Cidade Alta", "Passarela do Descobrimento", "Praia de Taperapuã", "Praia do Mutá", "Coroa Vermelha", "Passeio de escuna"] },
  { id: "arraial-dajuda", coord: [-39.07, -16.5], nome: "Arraial d'Ajuda", uf: "BA", cor: ["#1b6f8f", "#f4a259"],
    resumo: "Vila charmosa, falésias e praias de água clara.",
    paragrafos: [
      "Um dos destinos mais charmosos do litoral sul da Bahia, Arraial d'Ajuda encanta com suas praias paradisíacas, falésias coloridas, mar de águas cristalinas e uma atmosfera que combina natureza, cultura e sofisticação.",
      "Suas ruas charmosas, repletas de lojas, restaurantes e espaços culturais, convidam a passeios inesquecíveis. A famosa Rua do Mucugê reúne gastronomia diversificada e uma vida noturna acolhedora, enquanto o Centro Histórico, com suas construções coloridas e a Igreja de Nossa Senhora d'Ajuda, preserva a essência e a história do destino.",
      "Entre os atrativos imperdíveis estão as praias do Mucugê, Pitinga e Taípe, os passeios pelas paisagens naturais da região e os mirantes com vistas deslumbrantes para o encontro do verde com o azul do mar.",
    ],
    convite: "Arraial d'Ajuda é um convite para desacelerar, explorar novos sabores e viver experiências únicas em um dos cenários mais encantadores da Bahia.",
    quandoIr: "Setembro a abril. No inverno o mar fica mais agitado.",
    passeios: ["Rua do Mucugê", "Praia de Pitinga", "Praia do Taípe", "Centro Histórico", "Mirantes"] },
  { id: "imbassai", coord: [-38.0, -12.5], nome: "Imbassaí", uf: "BA", cor: ["#2a9d8f", "#e9c46a"],
    resumo: "Encontro do rio com o mar, perfeito para famílias.",
    paragrafos: [
      "Um dos destinos mais encantadores do litoral norte da Bahia, Imbassaí conquista visitantes com suas praias paradisíacas, extensos coqueirais, dunas e o encontro das águas do rio com o mar. Cercada pela natureza exuberante, a vila oferece uma atmosfera de tranquilidade, charme e beleza natural, ideal para quem busca descanso e experiências autênticas.",
      "Localizada na Costa dos Coqueiros, próxima à Praia do Forte, Imbassaí preserva o charme de uma vila litorânea, com ruas tranquilas, restaurantes acolhedores e uma gastronomia marcada pelos sabores da culinária baiana, especialmente peixes e frutos do mar.",
      "Entre as experiências imperdíveis estão os banhos nas águas tranquilas do Rio Imbassaí, as caminhadas pela praia, os passeios de bicicleta, as paisagens das dunas e os passeios pela região, que revelam cenários de rara beleza.",
    ],
    convite: "Imbassaí é um convite para desacelerar, se conectar com a natureza e descobrir um dos refúgios mais charmosos e preservados do litoral baiano.",
    quandoIr: "Setembro a março, com menos chuva.",
    passeios: ["Rio Imbassaí", "Encontro do rio com o mar", "Dunas", "Passeio de bicicleta", "Praia do Forte"] },
  { id: "ilha-de-boipeba", coord: [-38.95, -13.62], nome: "Ilha de Boipeba", uf: "BA", cor: ["#06808a", "#a8e0d1"],
    resumo: "Ilha sem carros, piscinas naturais e sossego total.",
    paragrafos: [
      "Um verdadeiro paraíso preservado no litoral sul da Bahia, a Ilha de Boipeba encanta com suas praias paradisíacas, águas cristalinas, extensos coqueirais e uma atmosfera de tranquilidade. Cercada por manguezais e pela exuberante Mata Atlântica, a ilha é o destino ideal para quem deseja se desconectar da rotina e viver experiências autênticas em contato com a natureza.",
      "A charmosa vila de Velha Boipeba preserva a simplicidade e a cultura local, com ruas de areia, construções tradicionais e uma gastronomia marcada pelos sabores do mar. Entre os principais atrativos estão as praias de Moreré, Cueira, Tassimirim e Bainema, conhecidas por suas paisagens deslumbrantes, piscinas naturais e cenários praticamente intocados.",
      "Passeios de barco pelas ilhas e manguezais, mergulhos nas piscinas naturais de Moreré, caminhadas à beira-mar e o inesquecível pôr do sol na Boca da Barra tornam cada momento ainda mais especial.",
    ],
    convite: "Boipeba é um convite para desacelerar, descobrir a essência da Bahia e viver dias inesquecíveis em um dos destinos mais encantadores do Brasil.",
    quandoIr: "Setembro a março. Confira a tábua de marés para as piscinas naturais.",
    passeios: ["Piscinas naturais de Moreré", "Praia da Cueira", "Tassimirim e Bainema", "Passeio de barco", "Pôr do sol na Boca da Barra"] },
  { id: "chapada-diamantina", coord: [-41.39, -12.56], nome: "Chapada Diamantina", uf: "BA", cor: ["#5f7a3a", "#d9a05b"],
    resumo: "Cachoeiras, trilhas e o centrinho histórico de Lençóis.",
    paragrafos: [
      "Um dos destinos mais fascinantes do interior da Bahia, a Chapada Diamantina encanta com suas montanhas imponentes, cachoeiras exuberantes, cânions, grutas e piscinas naturais de águas cristalinas. Um verdadeiro paraíso para quem busca aventura, natureza e experiências inesquecíveis.",
      "No coração da região, a charmosa cidade de Lençóis preserva a arquitetura colonial, ruas de pedra e um rico patrimônio histórico ligado ao antigo ciclo do diamante. Seus restaurantes, manifestações culturais e a hospitalidade baiana tornam a experiência ainda mais especial.",
      "Entre os atrativos mais famosos estão a Cachoeira da Fumaça, o Morro do Pai Inácio, a Gruta da Pratinha, o Poço Azul e o Poço Encantado. Trilhas por paisagens surpreendentes, banhos em águas transparentes e mirantes com vistas panorâmicas revelam a grandiosidade desse cenário natural.",
    ],
    convite: "A Chapada Diamantina é um convite para explorar, se reconectar com a natureza e descobrir um dos tesouros mais extraordinários do Brasil.",
    quandoIr: "Abril a outubro, com menos chuva nas trilhas. Na época de chuva as cachoeiras ficam mais cheias.",
    passeios: ["Cachoeira da Fumaça", "Morro do Pai Inácio", "Gruta da Pratinha", "Poço Azul", "Poço Encantado"] },
  { id: "guarajuba", coord: [-38.06, -12.66], nome: "Guarajuba", uf: "BA", cor: ["#1d7fa6", "#f6d186"],
    resumo: "Mar calmo e piscinas naturais pertinho de Salvador.",
    paragrafos: [
      "Um dos destinos mais encantadores do litoral norte da Bahia, Guarajuba conquista visitantes com suas praias de areia clara, águas mornas e cristalinas, extensos coqueirais e paisagens tropicais de rara beleza. Localizada no município de Camaçari, na famosa Costa dos Coqueiros, a região combina tranquilidade, natureza e uma atmosfera sofisticada, sendo ideal para quem busca descanso e momentos inesquecíveis à beira-mar.",
      "A charmosa vila de Guarajuba oferece uma excelente variedade de restaurantes, bares e espaços de lazer, onde a gastronomia baiana ganha destaque com pratos à base de peixes frescos, moquecas e frutos do mar. Suas praias encantam pelas piscinas naturais que se formam durante a maré baixa, proporcionando banhos relaxantes em meio aos recifes.",
      "Entre as experiências imperdíveis estão as caminhadas pela orla, os banhos nas piscinas naturais, os esportes aquáticos e os passeios pelos destinos vizinhos, como Itacimirim e Praia do Forte, que revelam ainda mais encantos do litoral baiano.",
    ],
    convite: "Guarajuba é um convite para desacelerar, contemplar o mar e viver experiências especiais em um dos destinos mais charmosos e paradisíacos da Bahia.",
    quandoIr: "Setembro a março.",
    passeios: ["Piscinas naturais", "Caminhada pela orla", "Esportes aquáticos", "Itacimirim", "Praia do Forte"] },
  { id: "praia-de-santo-antonio", coord: [-37.93, -12.43], nome: "Praia de Santo Antônio", uf: "BA", cor: ["#22808d", "#efc88b"],
    resumo: "Praia tranquila do litoral norte, longe da agitação.",
    paragrafos: [
      "Um verdadeiro refúgio de tranquilidade no litoral norte da Bahia, a Praia de Santo Antônio encanta com suas extensas faixas de areia clara, dunas, coqueiros e paisagens naturais preservadas. Localizada no município de Mata de São João, na charmosa Costa dos Coqueiros, é um destino perfeito para quem deseja fugir da agitação e descobrir um dos cenários mais autênticos do litoral baiano.",
      "A pequena vila de pescadores preserva sua essência rústica e acolhedora, com construções simples, tradições locais e uma atmosfera que convida a desacelerar. Entre os encantos da região estão as dunas cercadas por vegetação nativa, os caminhos de areia e as piscinas naturais que se formam em determinados trechos durante a maré baixa.",
      "Caminhadas à beira-mar, banhos nas águas mornas, passeios pelas dunas e a gastronomia regional, marcada por peixes frescos e frutos do mar, tornam a experiência ainda mais especial. A proximidade com Imbassaí, Praia do Forte e Costa do Sauípe também permite explorar outros encantos da região.",
    ],
    convite: "A Praia de Santo Antônio é um convite para viver a simplicidade, contemplar a natureza e descobrir um dos refúgios mais tranquilos e charmosos da Bahia.",
    quandoIr: "Setembro a março.",
    passeios: ["Dunas", "Caminhadas à beira-mar", "Piscinas naturais na maré baixa", "Imbassaí", "Costa do Sauípe"] },
  { id: "praia-do-rosa", coord: [-48.64, -28.13], nome: "Praia do Rosa", uf: "SC", cor: ["#3d5a80", "#ee9b8f"],
    resumo: "Dunas, lagoas e uma das baías mais bonitas do Sul.",
    paragrafos: [
      "Um dos destinos mais encantadores do litoral de Santa Catarina, a Praia do Rosa conquista visitantes com suas paisagens deslumbrantes, praias cercadas por morros verdes, lagoas e uma natureza exuberante. Localizada no município de Imbituba, a região combina charme, tranquilidade e uma atmosfera sofisticada e descontraída, sendo um dos refúgios mais desejados do sul do Brasil.",
      "A charmosa vila do Rosa reúne ruas acolhedoras, boutiques, cafés e restaurantes que oferecem desde a gastronomia regional até experiências gastronômicas contemporâneas. Suas praias, divididas entre Rosa Norte e Rosa Sul, são conhecidas pelas belezas naturais, boas ondas para o surfe e cenários que encantam em qualquer estação do ano.",
      "Entre os principais atrativos estão as trilhas com vistas panorâmicas, a Lagoa do Meio, os passeios pelas praias vizinhas e a observação das baleias-francas, que visitam o litoral catarinense durante a temporada reprodutiva, especialmente entre julho e novembro.",
    ],
    convite: "A Praia do Rosa é um convite para viver a natureza, descobrir novos sabores e desfrutar de momentos inesquecíveis em um dos destinos mais charmosos e surpreendentes do Brasil.",
    quandoIr: "Dezembro a março para praia; julho a novembro para ver baleias.",
    passeios: ["Trilhas com mirantes", "Lagoa do Meio", "Observação de baleias", "Rosa Norte e Rosa Sul", "Surfe"] },,
  // NOVO (12/12, cartão de visita airgo.bio/lavemferias). Texto provisório: falta o texto do pai sobre o Sana.
  { id: "sana", nome: "Sana", uf: "RJ", cor: ["#2f6b4f", "#dca94e"], coord: [-42.07, -22.32],
    resumo: "Vila de serra em Macaé, entre rios, trilhas e cachoeiras.",
    provisorio: true },
];
// Destinos sempre em ordem alfabética (faixa "Para onde vamos?", "Escolha o destino ideal...", busca e "outros destinos").
DESTINOS.sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));

// Atalhos de busca (inspirado no quartoavista.com.br). Cada pousada lista as suas em "categorias".
const CATEGORIAS = [
  { id: "pe-na-areia", nome: "Pé na areia" },
  { id: "cafe", nome: "Café da manhã incluso" },
  { id: "pet", nome: "Aceita pet" },
  { id: "casas", nome: "Casas e chalés" },
  { id: "cozinha", nome: "Com cozinha" },
  { id: "grupos", nome: "Para família e grupos" },
];
// Filtros também em ordem alfabética ("Todas" continua primeiro).
CATEGORIAS.sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));

// Fotos de capa que passam no topo da página inicial (as fotos de capa enviadas em 10/12).
// "destino" liga a foto ao destino (legenda + link). As 4 fotos do WhatsApp foram identificadas pelo pai em 11/12.
const CAPAS = [
  { foto: "capa/capa-3.webp", destino: "imbassai" },
  { foto: "capa/capa-2.webp", destino: "porto-seguro" },
  { foto: "capa/capa-8.webp", destino: "praia-do-rosa" },
  { foto: "capa/capa-4.webp", destino: "chapada-diamantina" },
  { foto: "destino-ilha-de-boipeba.webp", destino: "ilha-de-boipeba" },
  { foto: "capa/capa-6.webp", destino: "guarajuba" },
  { foto: "capa/capa-5.webp", destino: "porto-seguro" },
  { foto: "capa/capa-7.webp", destino: "praia-de-santo-antonio" },
  { foto: "capa/capa-1.webp", destino: "ilha-de-boipeba" },
];

// POUSADAS: "sobre", "convite", "acomodacao", "destaques" e as listas de "comodidades"
// são os textos reais enviados pelo seu pai (PDF de ajustes, out/2026).
// "etiquetas" = as 3 etiquetas do cartão da página inicial (quando ele indicou; senão usa os 3 primeiros destaques).
// Continua sendo EXEMPLO: precoDesde, nota e "chamada" (frase curta do cartão).
const POUSADAS = [
  {
    id: "pousada-gauleses", logo: "logos-hospedagens/pousada-gauleses.webp", simbolo: "logos-hospedagens/simbolos/pousada-gauleses.webp", nome: "Pousada Gauleses", destino: "praia-do-rosa", categorias: ["cafe", "grupos"],
    reserva: { tipo: "omnibees", link: "https://book.omnibees.com/hotelresults?c=10242&q=19444" },
    precoDesde: 420, capacidade: 5, nota: 4.9,
    acomodacao: "Suítes para 2, 3, 4 e 5 pessoas",
    chamada: "Suítes aconchegantes, piscina aquecida e jacuzzi no Rosa.",
    etiquetas: ["Café da manhã", "Piscina aquecida", "Jacuzzi"],
    destaques: ["Café da manhã", "Piscina aquecida", "Jacuzzi", "Estacionamento"],
    sobreTitulo: "Pousada Gauleses – Praia do Rosa | Santa Catarina",
    sobre: [
      "Localizada na charmosa Praia do Rosa, em Imbituba, Santa Catarina, a **Pousada Gauleses** é um refúgio de conforto, tranquilidade e charme, ideal para quem deseja viver momentos especiais em meio às belezas naturais do litoral catarinense.",
      "Com uma atmosfera acolhedora, a pousada oferece suítes aconchegantes, algumas com banheira de hidromassagem, além de piscina aquecida, jacuzzi e um delicioso café da manhã em estilo buffet.",
      "Sua localização permite explorar as praias, trilhas, restaurantes e os encantos da região, proporcionando uma experiência que combina descanso, natureza e bem-estar.",
    ],
    convite: "Um convite para desacelerar, renovar as energias e viver dias inesquecíveis em um dos destinos mais encantadores do sul do Brasil.",
    // v0.28.0: a lista que veio no PDF parecia ser da Santo Antônio (beira-mar, dunas, utensílios de cozinha) e saiu.
    // Aqui só o que está confirmado no cartão do pai. Completar quando ele mandar a lista certa.
    comodidades: { principais: ["Café da manhã", "Piscina aquecida", "Jacuzzi", "Estacionamento"] },
    fotos: ["pousadas/pousada-gauleses-1.webp", "pousadas/pousada-gauleses-2.webp", "pousadas/pousada-gauleses-3.webp", "pousadas/pousada-gauleses-4.webp", "pousadas/pousada-gauleses-5.webp", "pousadas/pousada-gauleses-6.webp"],
  },
  {
    id: "chale-paraiso-do-arraial", logo: "logos-hospedagens/chales-paraiso-do-arraial.webp", simbolo: "logos-hospedagens/simbolos/chales-paraiso-do-arraial.webp", nome: "Chalés Paraíso do Arraial", destino: "arraial-dajuda", categorias: ["cafe", "pet", "casas"],
    reserva: { tipo: "hsystem", link: "https://hbook.hsystem.com.br/Booking?companyId=69c2844df815c7fca5412180" },
    precoDesde: 290, capacidade: 3, nota: 4.8,
    acomodacao: "Até 3 pessoas · 30 m²",
    chamada: "Chalés privativos no verde, com café da manhã na varanda.",
    etiquetas: ["Café da manhã", "Natureza", "Chalé privativo"],
    destaques: ["Café da manhã", "Ar-condicionado", "Piscina", "Wi-Fi", "Estacionamento", "Pet friendly"],
    sobreTitulo: "Chalés Paraíso do Arraial – Viva o melhor de Arraial d'Ajuda com exclusividade",
    sobre: [
      "Imagine acordar com o som dos pássaros, abrir a porta da sua varanda e encontrar um café da manhã especial servido só para você, em meio à natureza da Mata Atlântica. Essa é a experiência que você encontra nos **Chalés Paraíso do Arraial**.",
      "Aqui, o descanso é real. Chalés aconchegantes, privativos e integrados ao verde, perfeitos para quem quer desacelerar sem abrir mão de estar perto de tudo.",
    ],
    comodidades: {
      principais: ["Wi-Fi", "Piscina", "Café da manhã", "Estacionamento gratuito", "Chalés privativos"],
      quarto: ["Roupas de cama e toalhas de banho", "Frigobar", "Ar-condicionado", "Smart TV", "Cafeteira, liquidificador e sanduicheira"],
      lazer: ["Redes ao ar livre", "Área gourmet", "Churrasqueira", "Área de natureza", "Praias"],
    },
    fotos: ["pousadas/chale-paraiso-do-arraial-1.webp", "pousadas/chale-paraiso-do-arraial-2.webp", "pousadas/chale-paraiso-do-arraial-3.webp", "pousadas/chale-paraiso-do-arraial-4.webp", "pousadas/chale-paraiso-do-arraial-5.webp"],
  },
  {
    id: "villa-do-cajueiro", logo: "logos-hospedagens/villa-do-cajueiro.webp", simbolo: "logos-hospedagens/simbolos/villa-do-cajueiro.webp", nome: "Villa do Cajueiro", destino: "imbassai", categorias: ["cozinha"],
    reserva: { tipo: "hsystem", link: "https://hbook.hsystem.com.br/Booking?companyId=68b5ee8fa9480727f2a94f66" },
    precoDesde: 260, capacidade: 3, nota: 4.8,
    acomodacao: "Lofts e suítes para até 3 pessoas",
    chamada: "Lofts com cozinha e piscina, cercados pelo verde.",
    etiquetas: ["Piscina", "Estacionamento", "Natureza"],
    destaques: ["Piscina", "Lofts com cozinha", "Ar-condicionado", "Natureza", "Estacionamento"],
    sobreTitulo: "Villa do Cajueiro – Imbassaí | Bahia",
    sobre: [
      "Localizada na charmosa vila de Imbassaí, no litoral norte da Bahia, a **Villa do Cajueiro** é um refúgio de tranquilidade que combina conforto, charme e contato com a natureza.",
      "Com uma atmosfera intimista e acolhedora, a propriedade oferece lofts e suítes cuidadosamente preparados para casais que buscam descanso e privacidade. Sua estrutura conta com piscina, jardim e uma agradável área gourmet, proporcionando momentos especiais em um ambiente cercado pelo verde.",
    ],
    convite: "Um convite para desacelerar, aproveitar a dois e viver dias de tranquilidade em um dos destinos mais encantadores do litoral baiano.",
    comodidades: {
      principais: ["Wi-Fi", "Piscina", "Estacionamento", "Ótima localização", "Lofts com cozinha"],
      quarto: ["Roupas de cama", "Toalhas de banho", "Cozinha compacta", "Ar-condicionado", "Smart TV"],
      lazer: ["Praias", "Cachoeira", "Gastronomia", "Rio", "Natureza"],
    },
    fotos: ["pousadas/villa-do-cajueiro-1.webp", "pousadas/villa-do-cajueiro-2.webp", "pousadas/villa-do-cajueiro-3.webp", "pousadas/villa-do-cajueiro-4.webp"],
  },
  {
    id: "pousada-mar-a-vista", logo: "logos-hospedagens/pousada-mar-a-vista.webp", simbolo: "logos-hospedagens/simbolos/pousada-mar-a-vista.webp", nome: "Pousada Mar à Vista", destino: "ilha-de-boipeba", categorias: ["cafe"],
    reserva: { tipo: "hsystem", link: "https://hbook.hsystem.com.br/Booking?companyId=67a279d6f90182ae44ebd555" },
    precoDesde: 350, capacidade: 3, nota: 4.9,
    acomodacao: "Suítes duplas e triplas",
    chamada: "Em frente ao cais de chegada, com vista para o mar.",
    etiquetas: ["Vista para o mar", "Café da manhã", "Wi-Fi"],
    destaques: ["Vista para o mar", "Café da manhã", "Ar-condicionado", "Wi-Fi", "Em frente ao cais de chegada"],
    quartos: [{ nome: "Suíte dupla", capacidade: 2, detalhe: "Ar-condicionado, Smart TV, frigobar e banheiro privativo" }, { nome: "Suíte tripla", capacidade: 3, detalhe: "Ar-condicionado, Smart TV, frigobar e banheiro privativo" }],
    sobreTitulo: "Pousada Mar à Vista – Ilha de Boipeba | Bahia",
    sobre: [
      "Localizada à beira-mar, na encantadora Ilha de Boipeba, a **Pousada Mar à Vista** oferece uma experiência acolhedora em um dos destinos mais paradisíacos do litoral baiano.",
      "Com localização privilegiada, próxima ao cais de chegada e ao centrinho da vila, a pousada proporciona praticidade para explorar as praias, os restaurantes e as belezas naturais da ilha.",
      "Suas acomodações oferecem conforto e comodidade, com ar-condicionado, Smart TV, frigobar e banheiro privativo. Para começar o dia, um delicioso café da manhã completa a experiência.",
    ],
    convite: "Um refúgio à beira-mar para viver a tranquilidade, o charme e a essência da Ilha de Boipeba.",
    comodidades: {
      principais: ["Wi-Fi", "Vista para o mar", "Café da manhã", "Ótima localização", "Suítes privativas"],
      quarto: ["Roupas de cama", "Toalhas de banho", "Frigobar", "Ar-condicionado", "Smart TV"],
      lazer: ["Caminhadas", "Praias", "Quadriciclo", "Passeio de barco", "Canoagem"],
    },
    fotos: ["pousadas/pousada-mar-a-vista-1.webp", "pousadas/pousada-mar-a-vista-2.webp", "pousadas/pousada-mar-a-vista-3.webp", "pousadas/pousada-mar-a-vista-4.webp", "pousadas/pousada-mar-a-vista-5.webp"],
  },
  {
    reserva: { tipo: "ayrton" },  // link do Ayrton ainda não saiu: enquanto isso, WhatsApp
    id: "casa-do-renato", logo: "logos-hospedagens/casa-do-renato.webp", simbolo: "logos-hospedagens/simbolos/casa-do-renato.webp", nome: "Casa do Renato Lençóis", destino: "chapada-diamantina", categorias: ["casas", "cozinha", "grupos"],
    precoDesde: 380, capacidade: 6, nota: 4.9,
    acomodacao: "Casa de 3 quartos · até 6 pessoas",
    chamada: "Casa rústica a 400 m do centro histórico de Lençóis.",
    destaques: ["Wi-Fi", "Cozinha completa", "1 suíte", "2 quartos", "2 banheiros sociais", "Sala de estar"],
    quartos: [{ nome: "Casa inteira", capacidade: 6, detalhe: "1 suíte + 2 quartos, 2 banheiros sociais, sala e cozinha completa" }],
    sobreTitulo: "Casa do Renato – Lençóis | Chapada Diamantina",
    sobre: [
      "Localizada a apenas 400 metros do centro histórico de Lençóis, a **Casa do Renato** é um refúgio cheio de charme, que combina arquitetura rústica, história e aconchego.",
      "Com uma atmosfera acolhedora e personalidade única, a casa proporciona uma experiência autêntica em uma das cidades mais encantadoras da Bahia. Sua localização privilegiada permite explorar as ruas de pedra, os restaurantes, a cultura local e as belezas naturais da Chapada Diamantina.",
    ],
    convite: "Um convite para viver a essência de Lençóis, entre história, natureza e tranquilidade.",
    comodidades: {
      principais: ["Wi-Fi", "3 quartos", "Sala", "Cozinha", "3 banheiros"],
      quarto: ["Roupas de cama", "Toalhas de banho", "Cozinha completa", "Sala", "Smart TV"],
      lazer: ["Trilhas", "Cachoeiras", "Centro histórico", "Ecoturismo", "Natureza"],
    },
    fotos: ["pousadas/casa-do-renato-1.webp", "pousadas/casa-do-renato-2.webp", "pousadas/casa-do-renato-3.webp", "pousadas/casa-do-renato-4.webp", "pousadas/casa-do-renato-5.webp"],
  },
  {
    reserva: { tipo: "ayrton" },  // link do Ayrton ainda não saiu: enquanto isso, WhatsApp
    id: "casa-rosado", logo: "logos-hospedagens/casa-rosado.webp", simbolo: "logos-hospedagens/simbolos/casa-rosado.webp", nome: "Casa Rosado Beira Mar Guest House", destino: "guarajuba", categorias: ["pe-na-areia", "grupos"],
    precoDesde: 330, capacidade: 6, capacidadeExemplo: true, nota: 4.8,
    acomodacao: "Suítes privativas",
    chamada: "Pé na areia, de frente para o mar de Guarajuba.",
    destaques: ["Pé na areia", "Suítes privativas", "Wi-Fi", "Piscina"],
    sobreTitulo: "Casa Rosado Beira Mar Guest House – Guarajuba | Bahia",
    sobre: [
      "Localizada **pé na areia, de frente para o mar de Guarajuba**, no litoral norte da Bahia, a **Casa Rosado Beira Mar Guest House** é um refúgio exclusivo que combina charme praiano, conforto e tranquilidade em um cenário paradisíaco.",
      "Com uma atmosfera intimista e acolhedora, a propriedade oferece **suítes privativas**, ideais para quem busca descanso, privacidade e uma experiência especial à beira-mar. Sua estrutura conta com piscina, jardim e uma agradável área gourmet, além de acesso direto à praia.",
    ],
    convite: "Um convite para despertar com a brisa do mar, relaxar ao som das ondas e viver momentos inesquecíveis em um dos destinos mais encantadores da Bahia.",
    comodidades: {
      principais: ["Wi-Fi", "Piscina", "Pé na areia", "Condomínio fechado", "Sala de estar"],
      quarto: ["Roupas de cama", "Toalhas de banho", "Frigobar", "Ar-condicionado", "Suíte privativa"],
      lazer: ["Caminhadas", "Centro gastronômico", "Praias", "Mergulho", "Piscinas naturais"],
    },
    fotos: ["pousadas/casa-rosado-1.webp", "pousadas/casa-rosado-2.webp", "pousadas/casa-rosado-3.webp", "pousadas/casa-rosado-4.webp", "pousadas/casa-rosado-5.webp"],
  },
  {
    id: "pousada-praia-de-santo-antonio", logo: "logos-hospedagens/pousada-praia-de-santo-antonio.webp", simbolo: "logos-hospedagens/simbolos/pousada-praia-de-santo-antonio.webp", nome: "Pousada Praia de Santo Antônio", destino: "praia-de-santo-antonio", categorias: ["pe-na-areia", "cozinha"],
    reserva: { tipo: "hsystem", link: "https://hbook.hsystem.com.br/Booking?companyId=6a5f816abc6bbe7651440378" },
    precoDesde: 280, capacidade: 4, nota: 4.7,
    acomodacao: "Studios para até 4 pessoas",
    chamada: "Studios com cozinha, à beira-mar.",
    destaques: ["Beira-mar", "Aptos completos com cozinha", "Ar-condicionado", "Estacionamento", "Wi-Fi"],
    sobreTitulo: "Pousada Praia de Santo Antônio – Litoral Norte da Bahia",
    sobre: [
      "Localizada à beira-mar, na encantadora Praia de Santo Antônio, no litoral norte da Bahia, a **Pousada Praia de Santo Antônio** é um refúgio de tranquilidade, cercado por dunas, coqueirais e paisagens naturais preservadas.",
      "Com uma atmosfera rústica e acolhedora, a pousada oferece studios equipados com cozinha privativa, proporcionando conforto, praticidade e liberdade durante a estadia. Sua localização privilegiada permite desfrutar da beleza da praia e da tranquilidade de uma autêntica vila litorânea.",
    ],
    convite: "Um convite para desacelerar, se conectar com a natureza e viver dias inesquecíveis à beira-mar, em um dos refúgios mais charmosos da Bahia.",
    comodidades: {
      principais: ["Wi-Fi", "Beira-mar", "Studios com cozinha", "Estacionamento"],
      quarto: ["Ar-condicionado", "Cozinha privativa"],
      lazer: ["Praia", "Dunas", "Coqueirais"],
    },
    comodidadesConferir: "Lista provisória, montada a partir do cartão: o PDF não trouxe a lista desta pousada.",
    fotos: ["pousadas/pousada-praia-de-santo-antonio-1.webp", "pousadas/pousada-praia-de-santo-antonio-2.webp", "pousadas/pousada-praia-de-santo-antonio-3.webp", "pousadas/pousada-praia-de-santo-antonio-4.webp", "pousadas/pousada-praia-de-santo-antonio-5.webp"],
  },
  {
    id: "pousada-sky-dream", logo: "logos-hospedagens/pousada-sky-dream.webp", simbolo: "logos-hospedagens/simbolos/pousada-sky-dream.webp", nome: "Pousada Sky Dream", destino: "porto-seguro", categorias: ["pe-na-areia", "cafe", "pet"],
    reserva: { tipo: "hsystem", link: "https://hbook.hsystem.com.br/Booking?companyId=6a734bd992614a621dc3b691" },
    precoDesde: 310, capacidade: 3, nota: 4.8,
    acomodacao: "Suítes para até 3 pessoas",
    chamada: "Beira-mar na Praia do Mutá, com tema de aviação.",
    destaques: ["Beira-mar", "Café da manhã", "Piscina", "Pet friendly"],
    quartos: [{ nome: "Suíte com varanda e vista para a piscina", capacidade: 3, detalhe: "Varanda" }, { nome: "Suíte com vista para o mar", capacidade: 3, detalhe: "Vista para as dunas, coqueirais e o mar" }],
    sobreTitulo: "Pousada Sky Dream – Porto Seguro | Bahia",
    sobre: [
      "Localizada à beira-mar, na encantadora Praia do Mutá, em Porto Seguro, a **Pousada Sky Dream** combina conforto, tranquilidade e uma proposta diferenciada, inspirada no universo da aviação.",
      "Com uma atmosfera acolhedora e cercada pelas belezas naturais do litoral baiano, a pousada oferece suítes aconchegantes, opções com varanda e vista para a piscina, além de acomodações com vista para as dunas, coqueirais e o mar.",
      "Sua localização privilegiada permite desfrutar das águas tranquilas da Praia do Mutá e explorar os encantos de Porto Seguro, proporcionando uma estadia especial em um cenário paradisíaco.",
    ],
    convite: "Um convite para relaxar, renovar as energias e viver experiências inesquecíveis à beira-mar, no litoral sul da Bahia.",
    comodidades: {
      principais: ["Wi-Fi", "Beira-mar", "Piscina", "Café da manhã", "Estacionamento"],
      quarto: ["Roupas de cama", "Toalhas de banho", "Frigobar", "Ar-condicionado", "Smart TV"],
      lazer: ["Praias", "Voo panorâmico de avião", "Piscinas naturais", "Feira de artesanato", "Passeio de barco"],
    },
    fotos: ["pousadas/pousada-sky-dream-1.webp", "pousadas/pousada-sky-dream-2.webp", "pousadas/pousada-sky-dream-3.webp", "pousadas/pousada-sky-dream-4.webp", "pousadas/pousada-sky-dream-5.webp"],
  },
  {
    // Os 4 apartamentos que apareciam soltos em Porto Seguro no site atual são do Mestre Lord:
    // agora aparecem só aqui, em "Acomodações" (capacidade de cada um a confirmar). Fotos do Mestre Lord ainda não chegaram.
    // Logo só de texto: sem símbolo, o selo usa as iniciais.
    id: "mestre-lord", logo: "logos-hospedagens/mestre-lord.webp", simbolo: null, nome: "Mestre & Lord Apart Hotel", destino: "porto-seguro", categorias: ["cozinha", "pet", "grupos"],
    reserva: { tipo: "hsystem", link: "https://hbook.hsystem.com.br/Booking?companyId=69e2356fca10327af5cfed81" },
    precoDesde: 450, capacidade: 6, nota: 4.7,
    acomodacao: "Apartamentos para até 6 pessoas",
    chamada: "Apartamentos com cozinha a 300 m da praia de Taperapuã.",
    destaques: ["Apartamento com cozinha", "Piscina", "Pet friendly", "Estacionamento"],
    quartos: [
      { nome: "Apartamento 1 Quarto Varanda" },
      { nome: "Apartamento 2 Quartos Térreo" },
      { nome: "Apartamento 2 Quartos Varanda" },
      { nome: "Apartamento 3 Quartos Térreo" },
    ],
    sobreTitulo: "Mestre & Lord Apart Hotel – Porto Seguro | Bahia",
    sobre: [
      "Localizado na charmosa região de Taperapuã, em Porto Seguro, o **Mestre & Lord Apart Hotel** combina conforto, praticidade e lazer em um dos destinos mais procurados do litoral baiano.",
      "A apenas 300 metros da praia, próximo às famosas barracas Axé Moi e Toa Toa, o empreendimento oferece apartamentos amplos e equipados com cozinha privativa, ideais para casais, famílias e grupos de amigos.",
      "Sua estrutura conta com piscina, jardim e uma agradável área gourmet, proporcionando momentos de descanso e descontração em um ambiente acolhedor.",
    ],
    convite: "Um convite para aproveitar o melhor de Porto Seguro, com liberdade, conforto e praticidade a poucos passos do mar.",
    comodidades: {
      principais: ["Wi-Fi", "Piscina", "Estacionamento", "Ótima localização", "Área de churrasqueira"],
      quarto: ["Roupas de cama", "Toalhas de banho", "Apartamentos com cozinha", "Ar-condicionado", "TV"],
      lazer: ["Próximo à praia", "Principais barracas de praia", "Passeio de barco", "Centro histórico", "Feira de artesanato"],
    },
    fotos: ["pousadas/mestre-lord-1.webp", "pousadas/mestre-lord-2.webp", "pousadas/mestre-lord-3.webp", "pousadas/mestre-lord-4.webp", "pousadas/mestre-lord-5.webp", "pousadas/mestre-lord-6.webp", "pousadas/mestre-lord-7.webp", "pousadas/mestre-lord-8.webp", "pousadas/mestre-lord-9.webp", "pousadas/mestre-lord-10.webp", "pousadas/mestre-lord-11.webp", "pousadas/mestre-lord-12.webp", "pousadas/mestre-lord-13.webp", "pousadas/mestre-lord-14.webp", "pousadas/mestre-lord-15.webp", "pousadas/mestre-lord-16.webp"],
  },
  // ===== NOVAS (12/12): vieram do cartão de visita airgo.bio/lavemferias, não estavam no Drive. =====
  // Textos resumidos do cartão; FOTOS são links para as fotos do cartão (trocar por arquivos em img/pousadas/ quando o pai mandar).
  // Faltam com o pai: capacidade, preço, comodidades completas e motor de reservas (hoje vão para o WhatsApp, como no cartão).
  {
    reserva: { tipo: "ayrton" },  // link do Ayrton ainda não saiu: enquanto isso, WhatsApp
    id: "casa-mae-imbassai", logo: "logos-hospedagens/casa-mae-e-casa-filha.webp", simbolo: "logos-hospedagens/simbolos/casa-mae-e-casa-filha.webp", nome: "Casa Mãe", destino: "imbassai", categorias: ["casas", "cozinha", "grupos"],
    acomodacao: "Casa com 3 suítes",
    chamada: "Casa com piscina e 3 suítes, a poucos passos do mar.",
    destaques: ["3 suítes", "Suíte com hidromassagem", "Piscina", "Área gourmet", "Fogueira"],
    sobre: [
      "A poucos passos do mar, na vila de Imbassaí, a **Casa Mãe** tem três suítes, uma delas com hidromassagem, e uma sala de pé-direito alto com janelões.",
      "Do lado de fora, piscina, área gourmet e um espaço para fogueira completam a casa.",
    ],
    fotos: ["https://meuairgo.com.br/assets/uploads/images/catalog-products/produto-img-20260825-wa0020-20-10-2026-19-50.png", "https://meuairgo.com.br/assets/uploads/images/catalog-products/produto-img-20260825-wa0027-20-10-2026-19-50.png", "https://meuairgo.com.br/assets/uploads/images/catalog-products/produto-img-20260825-wa0015-20-10-2026-19-51.png", "https://meuairgo.com.br/assets/uploads/images/catalog-products/produto-img-20260825-wa0011-20-10-2026-19-51.png", "https://meuairgo.com.br/assets/uploads/images/catalog-products/produto-dbeac596-e043-4e71-9093-6ab235957bd4-20-10-2026-19-52.png"],
  },
  {
    reserva: { tipo: "ayrton" },  // link do Ayrton ainda não saiu: enquanto isso, WhatsApp
    id: "casa-filha-imbassai", logo: "logos-hospedagens/casa-mae-e-casa-filha.webp", simbolo: "logos-hospedagens/simbolos/casa-mae-e-casa-filha.webp", nome: "Casa Filha", destino: "imbassai", categorias: ["casas", "cozinha"],
    acomodacao: "Casa com 2 suítes",
    chamada: "Duas suítes, lareira externa e espaço gourmet numa vila tranquila.",
    destaques: ["2 suítes com ar-condicionado", "Lareira externa", "Espaço gourmet", "Praia a poucos minutos a pé"],
    sobre: [
      "Na vila preservada de Imbassaí, a **Casa Filha** tem duas suítes com ar-condicionado, lareira externa e espaço gourmet.",
      "A praia fica a poucos minutos de caminhada.",
    ],
    fotos: ["https://meuairgo.com.br/assets/uploads/images/catalog-products/produto-img-20260825-wa0005-20-10-2026-19-43.png", "https://meuairgo.com.br/assets/uploads/images/catalog-products/produto-img-20260825-wa0003-20-10-2026-19-46.png", "https://meuairgo.com.br/assets/uploads/images/catalog-products/produto-ee6db810-6326-4c17-9070-909ffbdbb8fd-20-10-2026-19-47.png", "https://meuairgo.com.br/assets/uploads/images/catalog-products/produto-fea7b3d3-f7ba-4cd2-ba70-85d4f6e6cf68-20-10-2026-19-47.png", "https://meuairgo.com.br/assets/uploads/images/catalog-products/produto-6bb294ac-4a5f-48a5-8d65-bef0c957cc76-20-10-2026-19-47.png"],
  },
  // Da lista oficial do pai (12/12), ainda sem fotos nem textos: só nome e destino (o resto aparece "a confirmar").
  { id: "village-da-mata", nome: "Village da Mata", destino: "arraial-dajuda" },
  { id: "casa-brisa-do-mar", nome: "Casa Brisa do Mar", destino: "imbassai", categorias: ["casas"], reserva: { tipo: "ayrton" } },
  {
    // Fora da lista oficial do pai (12/12): escondido, mas guardado. Para voltar, apague a linha "ativa: false".
    ativa: false,
    id: "rancho-do-limao", nome: "Rancho do Limão", destino: "sana", categorias: ["casas", "cozinha", "grupos"],
    acomodacao: "Duas casas rústicas: Casa da Montanha e Casa do Rio",
    chamada: "Duas casas rústicas à beira do rio, com jacuzzi e pomar.",
    destaques: ["À beira do rio", "Jacuzzi", "Lareira externa", "Mais de 25 árvores frutíferas", "Perto de trilhas e cachoeiras"],
    quartos: [{ nome: "Casa da Montanha" }, { nome: "Casa do Rio" }],
    sobre: [
      "No Sana, na serra de Macaé (RJ), o **Rancho do Limão** é um terreno de 2.300 m² com mais de 25 árvores frutíferas, deck e gazebo à beira do rio, jacuzzi e lareira externa.",
      "São duas casas rústicas, a Casa da Montanha e a Casa do Rio, perto de trilhas e cachoeiras.",
    ],
    fotos: ["https://meuairgo.com.br/assets/uploads/images/catalog-products/produto-imagemgerada-1791206657213-20-10-2026-19-55.png", "https://meuairgo.com.br/assets/uploads/images/catalog-products/produto-imagemgerada-1791207744497-20-10-2026-19-56.png", "https://meuairgo.com.br/assets/uploads/images/catalog-products/produto-imagemgerada-1791205026504-20-10-2026-19-56.png", "https://meuairgo.com.br/assets/uploads/images/catalog-products/produto-imagemgerada-1790814421421-20-10-2026-19-57.png", "https://meuairgo.com.br/assets/uploads/images/catalog-products/produto-imagemgerada-1791207222477-20-10-2026-19-57.png"],
  },
];

/*
 * ===== COMO ADICIONAR OU RETIRAR UMA HOSPEDAGEM =====
 * ADICIONAR: copie o modelo abaixo para dentro da lista POUSADAS e preencha. Só id, nome e destino são obrigatórios;
 *   o resto pode ficar de fora (o site mostra "Valores sob consulta", "Capacidade a confirmar", fundo colorido sem foto...).
 *   Destino novo: acrescente em DESTINOS (e o estado em UF_NOME). Filtros, busca, rodapé, esteira e mapa se atualizam sozinhos.
 * RETIRAR por um tempo: coloque  ativa: false  (some de todo o site, mas os dados ficam guardados).
 * RETIRAR de vez: apague o bloco { ... } dela.
 *
 *  {
 *    id: "nome-sem-acento",            // vira o endereço: pousada.html?id=nome-sem-acento
 *    nome: "Nome da Hospedagem",
 *    destino: "imbassai",              // id de um destino da lista DESTINOS
 *    categorias: ["cafe", "pet"],      // ids da lista CATEGORIAS (filtros)
 *    reserva: { tipo: "hsystem", link: "https://..." },  // tipos: hsystem, omnibees, ayrton, proprio, whatsapp
 *                                      // sem reserva (ou sem link), o botão vai para o WhatsApp
 *    precoDesde: 300,                  // "a partir de R$ 300" (vitrine). Sem preço, o valor some e fica só o botão
 *    capacidade: 4, nota: 4.8,
 *    acomodacao: "Suítes para até 4 pessoas",
 *    chamada: "Frase curta do cartão.",
 *    destaques: ["Piscina", "Café da manhã"],
 *    sobre: ["Parágrafo 1", "Parágrafo 2"], convite: "Frase final.",
 *    comodidades: { principais: [], quarto: [], lazer: [] },
 *    fotos: ["pousadas/nome-1.webp"],  // arquivos em img/pousadas/ ou links https://
 *    logo: "logos-hospedagens/nome.webp",              // logo completa (página da hospedagem e página de parceiro)
 *    simbolo: "logos-hospedagens/simbolos/nome.webp",  // recorte redondo (selo do cartão e mapa). Sem símbolo: iniciais
 *  },
 */

// Preenche o que faltar em cada hospedagem e destino, e tira do site o que estiver desativado.
(function organizarDados() {
  const ids = new Set(DESTINOS.map((d) => d.id));
  const cats = new Set(CATEGORIAS.map((c) => c.id));
  const ativas = POUSADAS.filter((p) => p.ativa !== false && (ids.has(p.destino) || console.warn(`[dados] ${p.nome}: destino "${p.destino}" não existe em DESTINOS`)));
  ativas.forEach((p) => {
    const d = DESTINOS.find((x) => x.id === p.destino);
    p.categorias = (p.categorias || []).filter((c) => cats.has(c) || console.warn(`[dados] ${p.nome}: categoria "${c}" não existe`));
    p.fotos = p.fotos || [];
    p.destaques = p.destaques || [];
    p.etiquetas = p.etiquetas || p.destaques.slice(0, 3);
    p.sobre = p.sobre || [];
    p.chamada = p.chamada || "";
    p.acomodacao = p.acomodacao || (p.capacidade ? `Até ${p.capacidade} hóspedes` : "Capacidade a confirmar");
    if (!p.reserva) p.reserva = p.motor ? { tipo: /omnibees/.test(p.motor) ? "omnibees" : "hsystem", link: p.motor } : { tipo: "whatsapp" };
    p.sobreTitulo = p.sobreTitulo || `${p.nome} – ${d.nome} | ${UF_NOME[d.uf] || d.uf}`;
  });
  POUSADAS.splice(0, POUSADAS.length, ...ativas);
  const comHospedagem = DESTINOS.filter((d) => d.sempreMostrar || POUSADAS.some((p) => p.destino === d.id));
  comHospedagem.forEach((d) => {
    d.paragrafos = d.paragrafos || [];
    d.passeios = d.passeios || [];
    d.quandoIr = d.quandoIr || "Fale com a gente pelo WhatsApp.";
    d.resumo = d.resumo || "";
    d.cor = d.cor || ["#0b2340", "#dca94e"];
    // Destino sem foto própria usa a primeira foto de uma hospedagem dele.
    if (!d.foto) {
      const p = POUSADAS.find((x) => x.destino === d.id && x.fotos.length);
      if (p && d.provisorio) d.foto = p.fotos[0];
    }
  });
  DESTINOS.splice(0, DESTINOS.length, ...comHospedagem);
})();

// AVALIAÇÕES: copiadas do site oficial (lavemferias.com.br) em 22/12/2026, sem mudar o texto.
// Confirmar com o pai de onde vieram (Google, Booking...): o site oficial não mostra a fonte nem a nota.
// "inicio: true" = também aparece na página inicial.
const AVALIACOES = {
  "pousada-gauleses": [
    { nome: "Marcia Sara", texto: "Amamos nos hospedar na Pousada ,tudo maravilhoso inclusive o café da manhã o melhor de todos ❤️" },
    { nome: "Anna Borgato", texto: "Eu e meu esposo ficamos pela 2º vez na pousada, ela é perfeita. Localização, comodidade, instalações e fora a hospitalidade do pessoal. Recomendo a todos e voltarei em breve novamente.", inicio: true },
    { nome: "Gilson Rosa", texto: "Adoramos a pousada tudo 10. Ótimo atendimento, ótimo café da manhã, ótimo custo-benefício, proprietários muito atenciosos, ótima localização." },
  ],
  "chale-paraiso-do-arraial": [
    { nome: "Aleandro", texto: "ótimo 100 %" },
    { nome: "Júlia Cardoso", texto: "O lugar é maravilhoso e, não só corresponde à descrição do anúncio, como consegue ser ainda mais bonito do que nas fotos, daqueles que você sente vontade de ficar mais." },
    { nome: "Fabricio", texto: "Lugar encantador , chalés lindos e novos , área comum muito bem trabalhada , eles montam uma mesa de café da manhã na sua varanda", inicio: true },
  ],
  "villa-do-cajueiro": [
    { nome: "Junior Maia", texto: "Inesquecível e perfeita. Ja me hospedei em bons hotéis, aqui mesmo no Brasil, mas sentia falta de algo, que percebo que so os ricos podem, que é estar dentro de um lugar lindíssimo, cercado de verde e árvores altas ao redor, que dão a impressão de estarmos ko meio da floresta. Acordamos com os passarinhos cantando. Fiquei numa estrutura de loft, muito aconchegante e ainda nos dá a possibilidade de não se sentir obrigado a sair para comer. Chegamos e fomos recebidos pelo casal, Andrea sua esposa, a impressão que tivemos é que chegamos na casa de um parente que gosta muito da gente. O ambiente e lindo, para todos os lados que você olha. Tudo isso sem falar na receptividade prévia de Viviane, que eu sou só gratidão. No mundo de hoje, encontrar um lugar desse, é como encontrar um remédio para a alma. Muito progresso para vocês da Villa do cajueiro para que eu possa ir muito maos vezes. Gratidão! Junior Maia." },
    { nome: "Naiana Silva", texto: "O lugar é muito lindo. Limpo e agradável. A cama maravilhosa. Lençóis e toalhas impecáveis. Retornarei!", inicio: true },
    { nome: "irineu francisco", texto: "O lugar lindo maravilhoso gostoso de ficar sossegado ter participa da natureza curte a natureza que maravilha" },
  ],
  "pousada-mar-a-vista": [
    { nome: "San Cruz", texto: "Adorei a pousada, bem localizada, tem à vista para o rio, o q é uma delícia apreciar, limpeza impecável, os travesseiros muito bons, tem dos 2 tipos pra quem gosta do mais molinho e o mais firme (é o q eu prefiro..rs) café da manhã bem variado e gostoso, um detalhe q achei bem interessante foi um filtro de barro na área comum, se sua água acabou ou esqueceu de comprar tem um filtro providencial pra te socorrer..hahaha, sem falar nas meninas, Nora uma querida, super gentil, solícita, uma simpatia..adorei!" },
    { nome: "Valnei Santos", texto: "Lugar organizado e limpo. Equipe excelente, todos muitos prestativos e muito gente boa. Café da manhã muito saboroso. Fica de frente pro rio e uma localização excelente.", inicio: true },
    { nome: "Vicente lopes", texto: "Muito boa... Otima localização...local tranquilo, quartos limpos diariamente, funcionários simpáticos e prestativos, café da manhã muito gostoso. Recomendo" },
  ],
  "casa-do-renato": [
    { nome: "Isabella", texto: "A casa é maravilhosa, nos atendeu muito bem. A cozinha é super completa, tem area de serviço pra lavar e secar roupa (caso precise), os quartos e os banheiros são excelentes. O anfitrião é super solicito e tem uma pizzaria maravilhosa na cidade, vale a pena conhecer. Perto da casa tem padaria e muitas mercearias." },
    { nome: "Julia", texto: "A casa é muito confortável e agradável. Renato foi muito simpático. Se eu voltar a Lençóis me hospedaria novamente na casa do Renato com certeza." },
    { nome: "Francine", texto: "Casa aconchegante, bem equipada e espaçosa com 3 dormitórios e 3 banheiros. Limpeza nota 10. Fica próxima do centro de comércio, mas sem bagunça. E o Renato é um ótimo anfitrião.", inicio: true },
  ],
  "casa-rosado": [
    { nome: "Andrea", texto: "Encontramos a casa toda limpa, com roupas de cama e banho limpas e cheirosas. Casa bastante arejada." },
    { nome: "Mônica", texto: "Casa bem aconchegante. Tinha tudo que precisássemos. Anfitrião educado e prestativo." },
    { nome: "Marcia", texto: "A Casa é fresca e espaçosa e com cozinha bem equipada com geladeira, fogão etc. Acomoda bem um grupo ou família" },
  ],
  "pousada-praia-de-santo-antonio": [
    { nome: "Richard Salles", texto: "Experiência memorável! Lugar lindo e tranquilo, recomendado a todos que buscam um lugar bucólico, mas com estrutura e conforto. Voltaremos com mais amigos para conhecerem também! 👏👏👏💜" },
    { nome: "Alessandro Lino", texto: "Uma delícia de lugar! Desde o primeiro instante, a tranquilidade toma conta dos sentidos. É como se o tempo desacelerasse, permitindo que cada momento seja vivido com mais presença e leveza. A beleza do lugar se revela aos poucos, como uma surpresa em cada pedacinho que você se aventura a explorar. Há algo mágico na forma como a natureza se mistura com a simplicidade da vila — árvores frondosas, trilhas discretas, e aquele silêncio que abraça. Tudo aqui é um convite à desconexão total da vida alucinante do dia a dia. Não há pressa, não há barulho, apenas o som do vento, as ondas do mar e dos pássaros. É o tipo de refúgio que faz bem à alma. A estradinha de terra que leva até a vila já é, por si só, uma experiência encantadora. Ela serpenteia por uma vegetação nativa, revelando paisagens encantadoras. E ao final, a pequena vila de Santo Antônio surge como um tesouro escondido, com seu charme rústico e acolhedor. Encontramos metade da pista em obras, mas nada demais, acredito que, em mais um ano, a pista de paralelepípedos estará pronta até a chegada à vila, o que tornará o acesso ainda mais fácil — embora, confesso, que há algo especial na aventura de chegar por caminhos de terra. É um lugar que convida a ficar, a respirar fundo, e a se reconectar com o que realmente importa. Fui muito bem atendido pelo proprietário e foi tudo muito perfeito! Certamente voltarei e indicarei sempre!" },
    { nome: "Luiza Moraes", texto: "Passei o final de semana neste paraíso. O lugar é um paraíso na terra, os proprietários Sra. Jacira e o Sr Wellington são incríveis e fizeram com que o nosso final de semana fosse ainda mais abençoado. Retornaremos em breve!!" },
  ],
  "pousada-sky-dream": [
    { nome: "Rodrigo Lsa", texto: "Valeu muito a experiência!! Ambiente calmo, limpo e aconchegante… Café da manhã muito bem servido, sem falar no carisma das funcionárias. Fui muito bem recebido pelos proprietários e a localização é perfeita, com o mar em frente e várias cabanas pra poder aproveitar. Super recomendo!!!!!" },
    { nome: "Ju Almeida", texto: "Adoramos a estadia! Fomos muito bem recebidos, com um atendimento super atencioso e simpático. Os quartos são confortáveis, limpos e muito bem cuidados. A localização é excelente e facilita bastante para aproveitar tudo por perto. Nos sentimos muito à vontade durante toda a estadia. Com certeza voltaremos!" },
    { nome: "Luis Faria", texto: "Localização fantástica, espaço muito bem conseguido e quartos muito bons, bastante espaçosos! Se o objetivo é relaxar, é o local perfeito para tal. Adoramos. Em frente à melhor praia da região, zona de convívio com churrasqueira fantástica. Vale muito a pena.", inicio: true },
  ],
  "mestre-lord": [
    { nome: "Ana Maria Cangussu", texto: "Já sou veterana em Porto, e sempre escolho apt nessa região, mas o Mestre Lord foi destaque! Piscina IMPECÁVEL DE LIMPA! Área de churrasco aconchegante, me sentir em casa literalmente. Dentro do AP tem tufo que precisamos! Tem secador na recepção o que me ajudou pq não pude levar o meu. Dihego o dono, é super simpático e acolhedor. Fica próximo a barraca do gaúcho (orla) e ao BIG STOP SUPERMERCADO (mas aconselho chegar e fazer uma feirinha no MINEIRÃO que fica antes da rodoviária). Super sossegado o local. Quarto com ar condicionado e uma varanda para tomar café e almoçar. Obrigada Dihego e até a próxima! Quero voltar com meus pais se Deus quiser" },
    { nome: "Patty Boal", texto: "Gostei muito, bem localizado. Perto da orla. Perto do apart tem a rua dos Telégrafos onde tem de tudo um pouco: restaurantes, bares, mercados e sorveterias com preços acessíveis. Colchões, chuveiros e piscina maravilhosos. A anfitriã Viviane é maravilhosa, deu várias dicas e atendeu muito bem 😍 muito obrigada. Recomendo!" },
    { nome: "Dimitrian SUZAN", texto: "Estou completamente satisfeita com minha hospedagem. O Dihego foi muito solícito, simpático e ágil em nos atender e resolver todas necessidades. O ambiente é muito agradável e acolhedor. Tudo muito organizado e limpo. Ambiente muito bonito e piscina muito limpa. Fiquei na unidade 8, do segundo andar. Nada a pontuar, tudo maravilhoso. A localização também é ótima, perto de algumas praias e em um acesso fácil para ir para outras, além de muita variedade de comércios e restaurantes perto. No apartamento também tem todos itens necessários para quem quer cozinhar e passar um tempo no hotel. Recomendo e voltarei com certeza!" },
  ],
};
// Avaliações guardadas, mas que NÃO aparecem no site: as três falam da casa inteira (cozinha, grupo),
// e a Casa Rosado agora é pousada por suítes. Conferir com o pai (item 2 do checklist) e tirar daqui se valerem.
const AVALIACOES_A_CONFERIR = ["casa-rosado"];
const avaliacoesDe = (id) => (AVALIACOES_A_CONFERIR.includes(id) ? [] : AVALIACOES[id] || []);

// DESCRIÇÃO DAS FOTOS (para o Google e para leitores de tela). Foto sem descrição usa "Foto N da <hospedagem>".
const FOTOS_DESCRICAO = {
  "pousada-gauleses": ["Piscina iluminada à noite, com deck e espreguiçadeiras", "Jacuzzi em ambiente fechado de madeira", "Mesa de café da manhã em buffet", "Quarto com cama de casal e mesinha", "Quarto com cama de casal e parede de madeira", "Café, pães e flores na mesa do café da manhã"],
  "chale-paraiso-do-arraial": ["Chalé com varanda e jardim ao entardecer", "Piscina com deck, espreguiçadeiras e coqueiros", "Quarto do chalé com cama de casal e copa", "Área gourmet com churrasqueira, bancada e mesa", "Café da manhã com frutas, bolo e suco"],
  "villa-do-cajueiro": ["Piscina e prédio da pousada ao entardecer", "Piscina com espreguiçadeiras e quiosque", "Redes no jardim, com a piscina ao fundo", "Loft com cozinha, mesa e sofá", "Quarto do loft com cama de casal e varanda"],
  "pousada-mar-a-vista": ["Varanda com vista para os barcos no mar de Boipeba", "Pôr do sol na orla, em frente aos barcos", "Suíte com cama de casal e cama de solteiro", "Mesa de café da manhã com frutas e bolos", "Suíte com cama de casal, TV e varanda"],
  "casa-do-renato": ["Sala integrada com bancada de madeira posta para refeição", "Cozinha com bancada de madeira e geladeira", "Quarto com cama de casal e janelas azuis", "Quarto com duas camas de solteiro", "Sala com sofás, TV e bancada da cozinha"],
  "casa-rosado": ["Rede no jardim, de frente para o mar de Guarajuba", "Varanda com mesa e vista para os coqueiros e o mar", "Sala de estar com teto de madeira", "Suíte com camas de casal e de solteiro", "Sala de jantar aberta para o jardim"],
  "pousada-praia-de-santo-antonio": ["Fachada da pousada entre as árvores", "Studio com cama de casal e cozinha", "Cozinha do studio com pia, micro-ondas e janela para o verde", "Studio com cama de casal, sofá e saída para a varanda", "Quarto com cama de casal aberto para a área externa"],
  "pousada-sky-dream": ["Piscina com deck e espreguiçadeiras", "Jardim da pousada ao entardecer", "Café da manhã servido ao lado da piscina", "Suíte com cama de casal e varanda", "Suíte com copa e cama de casal"],
  "mestre-lord": ["Piscina azul quadriculada em frente aos apartamentos", "Piscina iluminada ao anoitecer", "Mesas da área gourmet ao lado da piscina", "Fachada dos apartamentos com jardim", "Varanda do apartamento com vista para a piscina", "Área coberta e entrada do prédio", "Quarto com cama de casal e cama de solteiro", "Quarto com cama de casal, cama de solteiro e duas janelas", "Quarto com cama de casal e cama de solteiro ao lado da janela", "Quarto com quatro camas de solteiro e ar-condicionado", "Sala com mesa de jantar, sofá e TV", "Sala com sofá e saída para a varanda", "Sala com sofás, bancada e varanda", "Cozinha com mesa, fogão e pia", "Cozinha com fogão e pia", "Banheiro com box de vidro"],
};
// Texto da foto número i (0 = primeira) de uma hospedagem.
const descricaoFoto = (p, i = 0) => { const t = (FOTOS_DESCRICAO[p.id] || [])[i]; return t ? `${p.nome}: ${t}` : `Foto ${i + 1} da ${p.nome}`; };
