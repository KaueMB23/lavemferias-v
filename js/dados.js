/*
 * DADOS DO SITE — edite aqui para mudar pousadas, preços e textos.
 *
 * O que é REAL (copiado do site atual lavemferias.com.br): nomes, destinos,
 * comodidades e as informações de localização que o site já tinha.
 *
 * O que é EXEMPLO PROVISÓRIO (precisa ser confirmado com o seu pai):
 *   - precoDesde (preço "a partir de")
 *   - nota e avaliacoes (os depoimentos)
 *   - capacidade quando marcada com capacidadeExemplo: true
 *   - os textos de descrição (escritos para o protótipo, a partir das comodidades)
 *
 * FOTOS: ficam na pasta img/ (veja img/LEIA-ME.md). Cada foto de pousada tem duas versões:
 * a grande (nome.webp) para a galeria e a pequena (nome-p.webp) para os cartões.
 * Enquanto a foto não existir, o site mostra um fundo colorido no lugar.
 */

// Versão atual do site (mostrada no rodapé). Veja CHANGELOG.md.
const VERSAO = "v0.4.0";

const WHATSAPP = "5573999222098";
const INSTAGRAM = "https://instagram.com/lavemferias";

const DESTINOS = [
  { id: "porto-seguro", texto: "Porto Seguro junta praias de água morna, barracas famosas como Axé Moi e Tôa Tôa e o centro histórico onde o Brasil começou. Ótimo para famílias e para quem quer agito.", quandoIr: "Ano todo. Setembro a março tem mais sol; julho e réveillon são os mais cheios.", passeios: ["Centro histórico", "Passarela do Descobrimento", "Recife de Fora", "Praia do Mutá", "Barracas de Taperapuã"], nome: "Porto Seguro", uf: "BA", cor: ["#0e7c86", "#f2c46d"],
    resumo: "Praias animadas, barracas famosas e muita história." },
  { id: "arraial-dajuda", texto: "Do outro lado do rio, a vila de Arraial d'Ajuda tem ruas de pedra, a Broadway cheia de restaurantes e praias com falésias coloridas.", quandoIr: "Setembro a abril. No inverno o mar fica mais agitado.", passeios: ["Praia de Pitinga", "Rua do Mucugê", "Trancoso (30 min)", "Parque aquático"], nome: "Arraial d'Ajuda", uf: "BA", cor: ["#1b6f8f", "#f4a259"],
    resumo: "Vila charmosa, falésias e praias de água clara." },
  { id: "imbassai", texto: "Imbassaí tem um rio de água doce que corre ao lado do mar até se encontrar com ele. A vila é tranquila e cheia de restaurantes bons.", quandoIr: "Setembro a março, com menos chuva.", passeios: ["Encontro do rio com o mar", "Cachoeiras", "Praia do Forte (15 min)", "Passeio de caiaque"], nome: "Imbassaí", uf: "BA", cor: ["#2a9d8f", "#e9c46a"],
    resumo: "Encontro do rio com o mar, perfeito para famílias." },
  { id: "ilha-de-boipeba", texto: "Boipeba é uma ilha sem carros, com piscinas naturais, coqueirais e vilas de pescadores. Chega-se de barco a partir de Valença ou de Morro de São Paulo.", quandoIr: "Setembro a março. Confira a tábua de marés para as piscinas naturais.", passeios: ["Piscinas naturais de Moreré", "Passeio de volta à ilha", "Praia da Cueira", "Quadriciclo"], nome: "Ilha de Boipeba", uf: "BA", cor: ["#06808a", "#a8e0d1"],
    resumo: "Ilha sem carros, piscinas naturais e sossego total." },
  { id: "chapada-diamantina", texto: "Lençóis é a porta de entrada da Chapada Diamantina: cachoeiras, cânions, grutas e trilhas para todos os níveis, com um centrinho histórico charmoso.", quandoIr: "Abril a outubro, com menos chuva nas trilhas. Na época de chuva as cachoeiras ficam mais cheias.", passeios: ["Cachoeira da Fumaça", "Morro do Pai Inácio", "Poço Azul", "Ribeirão do Meio"], nome: "Chapada Diamantina", uf: "BA", cor: ["#5f7a3a", "#d9a05b"],
    resumo: "Cachoeiras, trilhas e o centrinho histórico de Lençóis." },
  { id: "guarajuba", texto: "Guarajuba fica a uma hora de Salvador, com mar calmo protegido por arrecifes e piscinas naturais. Perfeita para crianças.", quandoIr: "Setembro a março.", passeios: ["Piscinas naturais", "Praia do Forte (20 min)", "Projeto Tamar", "Passeio de bike"], nome: "Guarajuba", uf: "BA", cor: ["#1d7fa6", "#f6d186"],
    resumo: "Mar calmo e piscinas naturais pertinho de Salvador." },
  { id: "praia-de-santo-antonio", foto: "pousadas/pousada-praia-de-santo-antonio-1.webp", texto: "Praia de Santo Antônio é um refúgio quase deserto no litoral norte da Bahia, perto de Diogo e da Linha Verde. Para quem quer silêncio e natureza.", quandoIr: "Setembro a março.", passeios: ["Dunas de Santo Antônio", "Vila de Diogo", "Rio Imbassaí", "Caminhadas pela praia"], nome: "Praia de Santo Antônio", uf: "BA", cor: ["#22808d", "#efc88b"],
    resumo: "Praia tranquila do litoral norte, longe da agitação." },
  { id: "praia-do-rosa", texto: "A Praia do Rosa, em Santa Catarina, é uma baía cercada de morros verdes, com lagoas, dunas, trilhas e, de julho a novembro, baleias-francas.", quandoIr: "Dezembro a março para praia; julho a novembro para ver baleias.", passeios: ["Trilha da Lagoa do Meio", "Observação de baleias", "Praia Vermelha", "Lagoa de Ibiraquera"], nome: "Praia do Rosa", uf: "SC", cor: ["#3d5a80", "#ee9b8f"],
    resumo: "Dunas, lagoas e uma das baías mais bonitas do Sul." },
];

// Atalhos de busca (inspirado no quartoavista.com.br). Cada pousada lista as suas em "categorias".
const CATEGORIAS = [
  { id: "pe-na-areia", nome: "Pé na areia" },
  { id: "cafe", nome: "Café da manhã incluso" },
  { id: "pet", nome: "Aceita pet" },
  { id: "casas", nome: "Casas e chalés" },
  { id: "cozinha", nome: "Com cozinha" },
  { id: "grupos", nome: "Para família e grupos" },
];

// Fotos de capa que passam no topo da página inicial (as fotos de capa enviadas em 10/12).
// "destino" liga a foto ao destino; sem destino, a foto aparece sem legenda.
const CAPAS = [
  { foto: "capa/capa-3.webp", destino: "imbassai" },
  { foto: "capa/capa-2.webp", destino: "porto-seguro" },
  { foto: "capa/capa-8.webp", destino: "praia-do-rosa" },
  { foto: "capa/capa-4.webp", destino: "chapada-diamantina" },
  { foto: "destino-ilha-de-boipeba.webp", destino: "ilha-de-boipeba" },
  { foto: "capa/capa-6.webp", destino: null },
  { foto: "capa/capa-5.webp", destino: null },
  { foto: "capa/capa-7.webp", destino: null },
  { foto: "capa/capa-1.webp", destino: null },
];

const POUSADAS = [
  {
    id: "pousada-gauleses", categorias: ["pe-na-areia", "cafe"], nome: "Pousada Gauleses", destino: "praia-do-rosa",
    precoDesde: 420, capacidade: 4, capacidadeExemplo: true, nota: 4.9,
    chamada: "Pé na areia, piscina aquecida e jacuzzi no Rosa.",
    descricao: "Acordar com o barulho do mar e tomar o café da manhã olhando as dunas: é assim o dia na Pousada Gauleses. Os apartamentos são equipados, com ar-condicionado e Smart TV, e a pousada tem acesso privativo à praia. Depois de um dia de trilha ou de piscina natural, a piscina aquecida e a jacuzzi esperam por você.",
    destaques: ["Café da manhã incluso", "Piscina aquecida", "Jacuzzi", "Pé na areia"],
    comodidades: ["Wi-Fi", "Acesso privativo à praia", "Apartamentos equipados", "Estacionamento grátis", "Roupa de cama e banho", "Utensílios de cozinha", "Ar-condicionado", "Smart TV"],
    lazer: ["Praia", "Dunas", "Piscinas naturais", "Trilhas", "Natureza"],
    fotos: ["pousadas/pousada-gauleses-1.webp", "pousadas/pousada-gauleses-2.webp", "pousadas/pousada-gauleses-3.webp", "pousadas/pousada-gauleses-4.webp", "pousadas/pousada-gauleses-5.webp", "pousadas/pousada-gauleses-6.webp"],
  },
  {
    id: "chale-paraiso-do-arraial", categorias: ["cafe", "pet", "casas"], nome: "Chalé Paraíso do Arraial", destino: "arraial-dajuda",
    precoDesde: 290, capacidade: 3, capacidadeExemplo: true, nota: 4.8,
    chamada: "Chalés privativos com rede, piscina e café da manhã.",
    descricao: "Chalés privativos no meio do verde, com rede na varanda e piscina para os fins de tarde. O café da manhã está incluso, os pets são bem-vindos e a área gourmet com churrasqueira é perfeita para reunir a família. A praia fica pertinho.",
    destaques: ["Café da manhã incluso", "Piscina", "Pet friendly", "Chalés privativos"],
    comodidades: ["Wi-Fi grátis", "Ar-condicionado", "Estacionamento", "Frigobar", "Smart TV", "Cafeteira, liquidificador e sanduicheira", "Roupa de cama e banho", "Área gourmet com churrasqueira", "Redes ao ar livre"],
    lazer: ["Praia", "Natureza"],
    fotos: ["pousadas/chale-paraiso-do-arraial-1.webp", "pousadas/chale-paraiso-do-arraial-2.webp", "pousadas/chale-paraiso-do-arraial-3.webp", "pousadas/chale-paraiso-do-arraial-4.webp", "pousadas/chale-paraiso-do-arraial-5.webp"],
  },
  {
    id: "villa-do-cajueiro", categorias: ["cozinha"], nome: "Villa do Cajueiro", destino: "imbassai",
    precoDesde: 260, capacidade: 2, capacidadeExemplo: true, nota: 4.8,
    chamada: "Lofts com cozinha e piscina entre o rio e o mar.",
    descricao: "Lofts aconchegantes com cozinha compacta, perfeitos para quem gosta de ter o seu cantinho. Na Villa do Cajueiro você aproveita a piscina, passeia até o encontro do rio com o mar e conhece as cachoeiras e a gastronomia de Imbassaí.",
    destaques: ["Piscina", "Loft com cozinha", "Ar-condicionado"],
    comodidades: ["Wi-Fi", "Estacionamento", "Smart TV", "Roupa de cama e banho", "Cozinha compacta"],
    lazer: ["Praias", "Cachoeiras", "Gastronomia", "Rio", "Natureza"],
    fotos: ["pousadas/villa-do-cajueiro-1.webp", "pousadas/villa-do-cajueiro-2.webp", "pousadas/villa-do-cajueiro-3.webp", "pousadas/villa-do-cajueiro-4.webp", "pousadas/villa-do-cajueiro-5.webp"],
  },
  {
    id: "pousada-mar-a-vista", categorias: ["cafe"], nome: "Pousada Mar à Vista", destino: "ilha-de-boipeba",
    precoDesde: 350, capacidade: 2, capacidadeExemplo: true, nota: 4.9,
    chamada: "Em frente ao cais de chegada, com vista para o mar.",
    descricao: "Você desce do barco e já chegou: a Pousada Mar à Vista fica em frente ao cais de Boipeba, pertinho das praias. As suítes são privativas, com ar-condicionado e vista para o mar, e o café da manhã está incluso. Daqui saem os passeios de barco, de canoa e de quadriciclo.",
    destaques: ["Vista para o mar", "Café da manhã incluso", "Ótima localização"],
    comodidades: ["Wi-Fi grátis", "Suítes privativas", "Frigobar", "Ar-condicionado", "Smart TV", "Roupa de cama e banho"],
    lazer: ["Trilhas", "Praias", "Quadriciclo", "Passeio de barco", "Canoagem"],
    fotos: ["pousadas/pousada-mar-a-vista-1.webp", "pousadas/pousada-mar-a-vista-2.webp", "pousadas/pousada-mar-a-vista-3.webp", "pousadas/pousada-mar-a-vista-4.webp", "pousadas/pousada-mar-a-vista-5.webp"],
  },
  {
    id: "casa-do-renato", quartos: [{ nome: "Casa inteira", capacidade: 4, detalhe: "1 suíte + 2 quartos, 2 banheiros, sala e cozinha" }], categorias: ["casas", "cozinha", "grupos"], nome: "Casa do Renato", destino: "chapada-diamantina",
    precoDesde: 380, capacidade: 4, nota: 4.9,
    chamada: "Casa rústica a 400 m do centro histórico de Lençóis.",
    descricao: "Uma casa inteira só para você, em arquitetura rústica, a apenas 400 metros do centro histórico de Lençóis. São 3 quartos (1 suíte), 2 banheiros sociais, sala e cozinha completa. Os hóspedes elogiam o conforto, a limpeza e a simpatia do anfitrião.",
    destaques: ["Casa inteira", "3 quartos", "Cozinha completa", "Perto do centro"],
    comodidades: ["Wi-Fi", "Cozinha completa", "Sala de estar", "1 suíte + 2 quartos", "2 banheiros sociais"],
    lazer: ["Cachoeiras", "Trilhas", "Centro histórico"],
    fotos: ["pousadas/casa-do-renato-1.webp", "pousadas/casa-do-renato-2.webp", "pousadas/casa-do-renato-3.webp", "pousadas/casa-do-renato-4.webp", "pousadas/casa-do-renato-5.webp"],
  },
  {
    id: "casa-rosado", categorias: ["pe-na-areia", "casas", "grupos"], nome: "Casa Rosado Guest House", destino: "guarajuba",
    precoDesde: 330, capacidade: 6, capacidadeExemplo: true, nota: 4.8,
    chamada: "Pé na areia, com piscina e área gourmet.",
    descricao: "Acesso direto à praia de Guarajuba, suítes privativas e uma área gourmet com piscina e jardim: a Casa Rosado é ideal para famílias e grupos de amigos. A cozinha é bem equipada e os hóspedes destacam a atenção do anfitrião.",
    destaques: ["Pé na areia", "Piscina", "Ideal para grupos"],
    comodidades: ["Wi-Fi", "Suítes privativas", "Jardim", "Área gourmet", "Cozinha equipada"],
    lazer: ["Praia", "Piscinas naturais"],
    fotos: ["pousadas/casa-rosado-1.webp", "pousadas/casa-rosado-2.webp", "pousadas/casa-rosado-3.webp", "pousadas/casa-rosado-4.webp", "pousadas/casa-rosado-5.webp"],
  },
  {
    id: "pousada-praia-de-santo-antonio", categorias: ["pe-na-areia", "cozinha"], nome: "Pousada Praia de Santo Antônio", destino: "praia-de-santo-antonio",
    precoDesde: 280, capacidade: 4, nota: 4.7,
    chamada: "Studios com cozinha, de frente para o mar.",
    descricao: "Studios completos com cozinha privativa, ar-condicionado e Wi-Fi, de frente para a praia. Um refúgio tranquilo no litoral norte da Bahia para até 4 pessoas, com estacionamento no local.",
    destaques: ["Frente para o mar", "Studio com cozinha", "Até 4 pessoas"],
    comodidades: ["Wi-Fi", "Ar-condicionado", "Estacionamento", "Cozinha privativa"],
    lazer: ["Praia", "Natureza"],
    fotos: ["pousadas/pousada-praia-de-santo-antonio-1.webp", "pousadas/pousada-praia-de-santo-antonio-2.webp", "pousadas/pousada-praia-de-santo-antonio-3.webp", "pousadas/pousada-praia-de-santo-antonio-4.webp", "pousadas/pousada-praia-de-santo-antonio-5.webp"],
  },
  {
    id: "pousada-sky-dream", quartos: [{ nome: "Suíte com vista para a piscina", capacidade: 3, detalhe: "Varanda" }, { nome: "Suíte com vista para o mar", capacidade: 3, detalhe: "Vista para dunas, coqueiral e mar" }], categorias: ["pe-na-areia", "cafe", "pet"], nome: "Pousada Sky Dream", destino: "porto-seguro",
    precoDesde: 310, capacidade: 3, nota: 4.8,
    chamada: "Pé na areia na Praia do Mutá, com tema de aviação.",
    descricao: "Na Praia do Mutá, a Sky Dream tem um charme único, inspirado na aviação. As suítes para até 3 pessoas têm varanda com vista para a piscina ou para as dunas, coqueirais e o mar. Café da manhã incluso e pets são bem-vindos.",
    destaques: ["Pé na areia", "Café da manhã incluso", "Piscina", "Pet friendly"],
    comodidades: ["Suítes com varanda", "Vista para o mar ou piscina", "Wi-Fi", "Ar-condicionado"],
    lazer: ["Praia do Mutá", "Dunas", "Coqueirais"],
    fotos: ["pousadas/pousada-sky-dream-1.webp", "pousadas/pousada-sky-dream-2.webp", "pousadas/pousada-sky-dream-3.webp", "pousadas/pousada-sky-dream-4.webp", "pousadas/pousada-sky-dream-5.webp"],
  },
  {
    id: "mestre-lord", quartos: [{ nome: "Apartamento com cozinha", capacidade: 6, detalhe: "Cozinha privativa" }], categorias: ["cozinha", "pet", "grupos"], nome: "Mestre Lord Apart Hotel", destino: "porto-seguro",
    precoDesde: 450, capacidade: 6, nota: 4.7,
    chamada: "Apartamentos para até 6, a 300 m da praia de Taperapuã.",
    descricao: "Apartamentos com cozinha privativa para até 6 pessoas, a uns 300 metros da praia de Taperapuã, pertinho das barracas Axé Moi e Tôa Tôa. Tem piscina, jardim, área gourmet e estacionamento. Pets são bem-vindos.",
    destaques: ["Até 6 pessoas", "Cozinha privativa", "Piscina", "Pet friendly"],
    comodidades: ["Estacionamento", "Jardim", "Área gourmet", "Cozinha privativa"],
    lazer: ["Praia de Taperapuã", "Barracas de praia"],
    fotos: ["mestrelord-1.jpg", "mestrelord-2.jpg", "mestrelord-3.jpg"],
  },
  {
    id: "apartamentos-vista-mar", quartos: [{ nome: "1 Quarto com Varanda", capacidade: 4, detalhe: "Varanda com vista para o mar" }, { nome: "2 Quartos Térreo", capacidade: 4, detalhe: "Térreo, vista para o mar" }, { nome: "2 Quartos com Varanda", capacidade: 4, detalhe: "Varanda com vista para o mar" }, { nome: "3 Quartos Térreo", capacidade: 4, detalhe: "Térreo, vista para o mar" }], categorias: ["cafe"], nome: "Apartamentos Vista Mar", destino: "porto-seguro",
    precoDesde: 240, capacidade: 4, nota: 4.6,
    chamada: "4 opções de apartamento com vista para o mar.",
    descricao: "Apartamentos com vista para o mar, café da manhã, ar-condicionado e Wi-Fi, para até 4 pessoas. Escolha entre opções de 1, 2 ou 3 quartos, no térreo ou com varanda. (No site atual esses 4 apartamentos aparecem soltos em Porto Seguro, sem o nome do lugar: confirmar com o seu pai.)",
    destaques: ["Vista para o mar", "Café da manhã", "Até 4 pessoas"],
    comodidades: ["Wi-Fi", "Ar-condicionado", "Café da manhã", "1 Quarto Varanda", "2 Quartos Térreo", "2 Quartos Varanda", "3 Quartos Térreo"],
    lazer: ["Praia"],
    fotos: ["vistamar-1.jpg", "vistamar-2.jpg", "vistamar-3.jpg"],
  },
];

// Depoimentos de EXEMPLO (trocar por avaliações reais de hóspedes)
const AVALIACOES_EXEMPLO = [
  { nome: "Mariana S.", cidade: "São Paulo", texto: "Reservei pelo WhatsApp em 10 minutos. A pousada era exatamente como nas fotos!" },
  { nome: "Carlos e Ana", cidade: "Belo Horizonte", texto: "Atendimento super atencioso, tiraram todas as dúvidas antes da viagem." },
  { nome: "Família Oliveira", cidade: "Brasília", texto: "Já é a terceira viagem que fechamos com a Lá Vem Férias. Recomendo demais." },
];
