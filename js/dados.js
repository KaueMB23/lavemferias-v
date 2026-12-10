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
 * FOTOS: coloque as fotos reais na pasta img/ com o nome indicado em "fotos".
 * Enquanto a foto não existir, o site mostra um fundo colorido no lugar.
 */

// Versão atual do site (mostrada no rodapé). Veja CHANGELOG.md.
const VERSAO = "v0.2.0";

const WHATSAPP = "5573999222098";
const INSTAGRAM = "https://instagram.com/lavemferias";

const DESTINOS = [
  { id: "porto-seguro", nome: "Porto Seguro", uf: "BA", cor: ["#0e7c86", "#f2c46d"],
    resumo: "Praias animadas, barracas famosas e muita história." },
  { id: "arraial-dajuda", nome: "Arraial d'Ajuda", uf: "BA", cor: ["#1b6f8f", "#f4a259"],
    resumo: "Vila charmosa, falésias e praias de água clara." },
  { id: "imbassai", nome: "Imbassaí", uf: "BA", cor: ["#2a9d8f", "#e9c46a"],
    resumo: "Encontro do rio com o mar, perfeito para famílias." },
  { id: "ilha-de-boipeba", nome: "Ilha de Boipeba", uf: "BA", cor: ["#06808a", "#a8e0d1"],
    resumo: "Ilha sem carros, piscinas naturais e sossego total." },
  { id: "chapada-diamantina", nome: "Chapada Diamantina", uf: "BA", cor: ["#5f7a3a", "#d9a05b"],
    resumo: "Cachoeiras, trilhas e o centrinho histórico de Lençóis." },
  { id: "guarajuba", nome: "Guarajuba", uf: "BA", cor: ["#1d7fa6", "#f6d186"],
    resumo: "Mar calmo e piscinas naturais pertinho de Salvador." },
  { id: "praia-de-santo-antonio", nome: "Praia de Santo Antônio", uf: "BA", cor: ["#22808d", "#efc88b"],
    resumo: "Praia tranquila do litoral norte, longe da agitação." },
  { id: "praia-do-rosa", nome: "Praia do Rosa", uf: "SC", cor: ["#3d5a80", "#ee9b8f"],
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

const POUSADAS = [
  {
    id: "pousada-gauleses", categorias: ["pe-na-areia", "cafe"], nome: "Pousada Gauleses", destino: "praia-do-rosa",
    precoDesde: 420, capacidade: 4, capacidadeExemplo: true, nota: 4.9,
    chamada: "Pé na areia, piscina aquecida e jacuzzi no Rosa.",
    descricao: "Acordar com o barulho do mar e tomar o café da manhã olhando as dunas: é assim o dia na Pousada Gauleses. Os apartamentos são equipados, com ar-condicionado e Smart TV, e a pousada tem acesso privativo à praia. Depois de um dia de trilha ou de piscina natural, a piscina aquecida e a jacuzzi esperam por você.",
    destaques: ["Café da manhã incluso", "Piscina aquecida", "Jacuzzi", "Pé na areia"],
    comodidades: ["Wi-Fi", "Acesso privativo à praia", "Apartamentos equipados", "Estacionamento grátis", "Roupa de cama e banho", "Utensílios de cozinha", "Ar-condicionado", "Smart TV"],
    lazer: ["Praia", "Dunas", "Piscinas naturais", "Trilhas", "Natureza"],
    fotos: ["gauleses-1.jpg", "gauleses-2.jpg", "gauleses-3.jpg"],
  },
  {
    id: "chale-paraiso-do-arraial", categorias: ["cafe", "pet", "casas"], nome: "Chalé Paraíso do Arraial", destino: "arraial-dajuda",
    precoDesde: 290, capacidade: 3, capacidadeExemplo: true, nota: 4.8,
    chamada: "Chalés privativos com rede, piscina e café da manhã.",
    descricao: "Chalés privativos no meio do verde, com rede na varanda e piscina para os fins de tarde. O café da manhã está incluso, os pets são bem-vindos e a área gourmet com churrasqueira é perfeita para reunir a família. A praia fica pertinho.",
    destaques: ["Café da manhã incluso", "Piscina", "Pet friendly", "Chalés privativos"],
    comodidades: ["Wi-Fi grátis", "Ar-condicionado", "Estacionamento", "Frigobar", "Smart TV", "Cafeteira, liquidificador e sanduicheira", "Roupa de cama e banho", "Área gourmet com churrasqueira", "Redes ao ar livre"],
    lazer: ["Praia", "Natureza"],
    fotos: ["paraiso-1.jpg", "paraiso-2.jpg", "paraiso-3.jpg"],
  },
  {
    id: "villa-do-cajueiro", categorias: ["cozinha"], nome: "Villa do Cajueiro", destino: "imbassai",
    precoDesde: 260, capacidade: 2, capacidadeExemplo: true, nota: 4.8,
    chamada: "Lofts com cozinha e piscina entre o rio e o mar.",
    descricao: "Lofts aconchegantes com cozinha compacta, perfeitos para quem gosta de ter o seu cantinho. Na Villa do Cajueiro você aproveita a piscina, passeia até o encontro do rio com o mar e conhece as cachoeiras e a gastronomia de Imbassaí.",
    destaques: ["Piscina", "Loft com cozinha", "Ar-condicionado"],
    comodidades: ["Wi-Fi", "Estacionamento", "Smart TV", "Roupa de cama e banho", "Cozinha compacta"],
    lazer: ["Praias", "Cachoeiras", "Gastronomia", "Rio", "Natureza"],
    fotos: ["cajueiro-1.jpg", "cajueiro-2.jpg", "cajueiro-3.jpg"],
  },
  {
    id: "pousada-mar-a-vista", categorias: ["cafe"], nome: "Pousada Mar à Vista", destino: "ilha-de-boipeba",
    precoDesde: 350, capacidade: 2, capacidadeExemplo: true, nota: 4.9,
    chamada: "Em frente ao cais de chegada, com vista para o mar.",
    descricao: "Você desce do barco e já chegou: a Pousada Mar à Vista fica em frente ao cais de Boipeba, pertinho das praias. As suítes são privativas, com ar-condicionado e vista para o mar, e o café da manhã está incluso. Daqui saem os passeios de barco, de canoa e de quadriciclo.",
    destaques: ["Vista para o mar", "Café da manhã incluso", "Ótima localização"],
    comodidades: ["Wi-Fi grátis", "Suítes privativas", "Frigobar", "Ar-condicionado", "Smart TV", "Roupa de cama e banho"],
    lazer: ["Trilhas", "Praias", "Quadriciclo", "Passeio de barco", "Canoagem"],
    fotos: ["marvista-1.jpg", "marvista-2.jpg", "marvista-3.jpg"],
  },
  {
    id: "casa-do-renato", categorias: ["casas", "cozinha", "grupos"], nome: "Casa do Renato", destino: "chapada-diamantina",
    precoDesde: 380, capacidade: 4, nota: 4.9,
    chamada: "Casa rústica a 400 m do centro histórico de Lençóis.",
    descricao: "Uma casa inteira só para você, em arquitetura rústica, a apenas 400 metros do centro histórico de Lençóis. São 3 quartos (1 suíte), 2 banheiros sociais, sala e cozinha completa. Os hóspedes elogiam o conforto, a limpeza e a simpatia do anfitrião.",
    destaques: ["Casa inteira", "3 quartos", "Cozinha completa", "Perto do centro"],
    comodidades: ["Wi-Fi", "Cozinha completa", "Sala de estar", "1 suíte + 2 quartos", "2 banheiros sociais"],
    lazer: ["Cachoeiras", "Trilhas", "Centro histórico"],
    fotos: ["renato-1.jpg", "renato-2.jpg", "renato-3.jpg"],
  },
  {
    id: "casa-rosado", categorias: ["pe-na-areia", "casas", "grupos"], nome: "Casa Rosado Guest House", destino: "guarajuba",
    precoDesde: 330, capacidade: 6, capacidadeExemplo: true, nota: 4.8,
    chamada: "Pé na areia, com piscina e área gourmet.",
    descricao: "Acesso direto à praia de Guarajuba, suítes privativas e uma área gourmet com piscina e jardim: a Casa Rosado é ideal para famílias e grupos de amigos. A cozinha é bem equipada e os hóspedes destacam a atenção do anfitrião.",
    destaques: ["Pé na areia", "Piscina", "Ideal para grupos"],
    comodidades: ["Wi-Fi", "Suítes privativas", "Jardim", "Área gourmet", "Cozinha equipada"],
    lazer: ["Praia", "Piscinas naturais"],
    fotos: ["rosado-1.jpg", "rosado-2.jpg", "rosado-3.jpg"],
  },
  {
    id: "pousada-praia-de-santo-antonio", categorias: ["pe-na-areia", "cozinha"], nome: "Pousada Praia de Santo Antônio", destino: "praia-de-santo-antonio",
    precoDesde: 280, capacidade: 4, nota: 4.7,
    chamada: "Studios com cozinha, de frente para o mar.",
    descricao: "Studios completos com cozinha privativa, ar-condicionado e Wi-Fi, de frente para a praia. Um refúgio tranquilo no litoral norte da Bahia para até 4 pessoas, com estacionamento no local.",
    destaques: ["Frente para o mar", "Studio com cozinha", "Até 4 pessoas"],
    comodidades: ["Wi-Fi", "Ar-condicionado", "Estacionamento", "Cozinha privativa"],
    lazer: ["Praia", "Natureza"],
    fotos: ["santoantonio-1.jpg", "santoantonio-2.jpg", "santoantonio-3.jpg"],
  },
  {
    id: "pousada-sky-dream", categorias: ["pe-na-areia", "cafe", "pet"], nome: "Pousada Sky Dream", destino: "porto-seguro",
    precoDesde: 310, capacidade: 3, nota: 4.8,
    chamada: "Pé na areia na Praia do Mutá, com tema de aviação.",
    descricao: "Na Praia do Mutá, a Sky Dream tem um charme único, inspirado na aviação. As suítes para até 3 pessoas têm varanda com vista para a piscina ou para as dunas, coqueirais e o mar. Café da manhã incluso e pets são bem-vindos.",
    destaques: ["Pé na areia", "Café da manhã incluso", "Piscina", "Pet friendly"],
    comodidades: ["Suítes com varanda", "Vista para o mar ou piscina", "Wi-Fi", "Ar-condicionado"],
    lazer: ["Praia do Mutá", "Dunas", "Coqueirais"],
    fotos: ["skydream-1.jpg", "skydream-2.jpg", "skydream-3.jpg"],
  },
  {
    id: "mestre-lord", categorias: ["cozinha", "pet", "grupos"], nome: "Mestre Lord Apart Hotel", destino: "porto-seguro",
    precoDesde: 450, capacidade: 6, nota: 4.7,
    chamada: "Apartamentos para até 6, a 300 m da praia de Taperapuã.",
    descricao: "Apartamentos com cozinha privativa para até 6 pessoas, a uns 300 metros da praia de Taperapuã, pertinho das barracas Axé Moi e Tôa Tôa. Tem piscina, jardim, área gourmet e estacionamento. Pets são bem-vindos.",
    destaques: ["Até 6 pessoas", "Cozinha privativa", "Piscina", "Pet friendly"],
    comodidades: ["Estacionamento", "Jardim", "Área gourmet", "Cozinha privativa"],
    lazer: ["Praia de Taperapuã", "Barracas de praia"],
    fotos: ["mestrelord-1.jpg", "mestrelord-2.jpg", "mestrelord-3.jpg"],
  },
  {
    id: "apartamentos-vista-mar", categorias: ["cafe"], nome: "Apartamentos Vista Mar", destino: "porto-seguro",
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
