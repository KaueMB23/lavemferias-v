/* Funções do site. Os dados ficam em js/dados.js. */

const $ = (sel, el = document) => el.querySelector(sel);
const destinoPorId = (id) => DESTINOS.find((d) => d.id === id);
const pousadaPorId = (id) => POUSADAS.find((p) => p.id === id);
const reais = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// Pasta das fotos (os scripts criar-dev/promover-dev ajustam o caminho sozinhos).
const PASTA_IMG = "../img/";
// Endereço da foto: aceita um arquivo da pasta img/ ("pousadas/x.webp") ou um link completo ("https://...").
const srcImg = (f) => (/^https?:\/\//.test(f) ? f : PASTA_IMG + f);
// Fundo da foto: usa a foto se existir; senão mostra o degradê do destino.
// v0.26.0 (rapidez): a foto não vem direto no estilo. Ela fica guardada em --foto e só é baixada
// quando o bloco está perto de aparecer na tela (ou na hora, com agora = true, para o que já abre visível).
// Se a foto pequena (-p) não existir, usa a grande (reserva). Até carregar, fica o degradê.
function fundoFoto(arquivo, destino, agora = false, reserva = "") {
  const [a, b] = destino.cor;
  const grad = `background-image: linear-gradient(135deg, ${a} 0%, ${b} 100%);`;
  if (!arquivo) return grad;
  const q = (f) => `'${srcImg(f).replace(/'/g, "%27")}'`;
  return `${grad} --foto: ${q(arquivo)};${reserva && reserva !== arquivo ? ` --foto-reserva: ${q(reserva)};` : ""}${agora ? " --foto-agora: 1;" : ""}`;
}
(function carregadorDeFotos() {
  // v0.28.1: fotos que já baixaram aparecem na hora (sem piscar o degradê); a busca começa mais cedo ao rolar;
  // e, com a página pronta, as fotos que faltam vão baixando aos poucos em segundo plano, na ordem da página.
  const ler = (el, nome) => el.style.getPropertyValue(nome).trim().replace(/^['"]|['"]$/g, "");
  const prontas = new Set(), pendentes = new Set();
  function carregar(el) {
    if (el.dataset.fotoOk) return;
    el.dataset.fotoOk = "1";
    pendentes.delete(el);
    if (io) io.unobserve(el);
    const grad = el.style.backgroundImage;
    const aplicar = (url) => { el.style.backgroundImage = grad && grad !== "none" ? `url("${url}"), ${grad}` : `url("${url}")`; };
    const tentar = (url, depois) => {
      if (prontas.has(url)) return aplicar(url);
      const img = new Image();
      img.onload = () => { prontas.add(url); aplicar(url); };
      img.onerror = () => depois && tentar(depois);
      img.src = url;
    };
    tentar(ler(el, "--foto"), ler(el, "--foto-reserva"));
  }
  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((itens) => itens.forEach((it) => { if (it.isIntersecting) carregar(it.target); }), { rootMargin: "1400px 800px" })
    : null;
  function procurar(raiz) {
    if (raiz.nodeType !== 1) return;
    const lista = raiz.querySelectorAll('[style*="--foto"]');
    [...(raiz.matches('[style*="--foto"]') ? [raiz] : []), ...lista].forEach((el) => {
      if (el.dataset.fotoOk) return;
      // já baixada antes (ex.: lista refeita pelo filtro): mostra na hora
      if (prontas.has(ler(el, "--foto"))) return carregar(el);
      // "agora" só vale para o que está mesmo na página (bloco escondido no celular não baixa foto)
      if (!io || (ler(el, "--foto-agora") && el.getClientRects().length)) carregar(el);
      else { io.observe(el); pendentes.add(el); }
    });
  }
  // Segundo plano: depois que a página terminou de abrir, baixa as fotos pendentes uma a uma (de cima para baixo).
  // Não roda com "economia de dados" ligada nem em rede 2G.
  function emSegundoPlano() {
    const rede = navigator.connection || {};
    if (rede.saveData || /2g/.test(rede.effectiveType || "")) return;
    const ocioso = window.requestIdleCallback || ((f) => setTimeout(f, 200));
    const proxima = () => {
      // (fotos de outros sites ficam de fora: só baixam quando a pessoa chega nelas)
      const vivos = [...pendentes].filter((el) => el.isConnected && el.getClientRects().length && !/^https?:/.test(ler(el, "--foto")));
      pendentes.forEach((el) => { if (!el.isConnected) pendentes.delete(el); });
      if (!vivos.length) return setTimeout(() => ocioso(proxima), 1500);
      vivos.sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);
      const el = vivos[0], url = ler(el, "--foto");
      const img = new Image();
      img.onload = img.onerror = () => { if (img.naturalWidth) prontas.add(url); carregar(el); ocioso(proxima); };
      img.src = url;
    };
    ocioso(proxima);
  }
  if (document.readyState === "complete") setTimeout(emSegundoPlano, 800);
  else addEventListener("load", () => setTimeout(emSegundoPlano, 800), { once: true });
  new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach(procurar)))
    .observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener("DOMContentLoaded", () => procurar(document.body));
})();
// Versões menores das logos e dos destinos (geradas por otimizar-fotos.py). Se faltar, o site usa a grande.
const logoPequena = (f) => (!f || /^https?:/.test(f) ? f : f.replace(/^logos-hospedagens\/(?!simbolos\/|p\/)/, "logos-hospedagens/p/"));
const imgComReserva = (f, pequena, extra = "") =>
  `src="${srcImg(pequena)}"${pequena !== f ? ` onerror="this.onerror=null;this.src='${srcImg(f)}'"` : ""}${extra}`;
// Preço é só vitrine ("a partir de"): o valor real, o calendário e o pagamento ficam no motor de reservas. Sem preço, não mostra nada.
const precoTexto = (p) => (p.precoDesde ? `a partir de <strong>${reais(p.precoDesde)}</strong><span>/noite</span>` : "");
// Símbolo da hospedagem (recorte da logo) num círculo; sem símbolo, as iniciais.
const PALAVRAS_FRACAS = /^(pousada|casa|hotel|apart|apart-hotel|guest|house|do|da|de|dos|das|e|&|lençóis|imbassaí)$/i;
function iniciais(nome) {
  const fortes = nome.split(/\s+/).filter((w) => !PALAVRAS_FRACAS.test(w));
  return (fortes.length ? fortes : nome.split(/\s+/)).slice(0, 2).map((w) => w[0].toUpperCase()).join("");
}
const simboloHTML = (p, cls = "") => p.simbolo
  ? `<span class="simbolo ${cls}"><img src="${srcImg(p.simbolo)}" alt="" loading="lazy"></span>`
  : `<span class="simbolo simbolo-iniciais ${cls}" aria-hidden="true">${esc(iniciais(p.nome))}</span>`;
const modoSelo = () => new URLSearchParams(location.search).get("selo") || SELO_HOSPEDAGEM;
const seloNota = (p) => (p.nota ? `<span class="selo-nota">★ ${p.nota.toFixed(1)}</span>` : "");

function dataBR(iso) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

function noites(entrada, saida) {
  if (!entrada || !saida) return 0;
  const n = Math.round((new Date(saida) - new Date(entrada)) / 86400000);
  return n > 0 ? n : 0;
}

function linkWhatsApp({ pousada, entrada, saida, hospedes } = {}) {
  let msg = "Olá, Lá Vem Férias! ";
  if (pousada) {
    const d = destinoPorId(pousada.destino);
    msg += `Quero reservar a *${pousada.nome}* (${d.nome} - ${d.uf}).`;
  } else {
    msg += "Quero ajuda para encontrar uma hospedagem.";
  }
  if (entrada && saida) msg += `\nDatas: ${dataBR(entrada)} a ${dataBR(saida)} (${noites(entrada, saida)} noites)`;
  else if (entrada) msg += `\nEntrada: ${dataBR(entrada)}`;
  if (hospedes) msg += `\nHóspedes: ${hospedes}`;
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
}

// Etiquetas do cartão: as que o seu pai indicou, ou os 3 primeiros destaques
const etiquetasCartao = (p) => p.etiquetas || p.destaques.slice(0, 3);

// Texto com **negrito** (usado nos textos "Sobre"): escapa tudo e só depois troca ** por <strong>
const negrito = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
const paragrafos = (lista, convite) =>
  lista.map((t) => `<p>${negrito(t)}</p>`).join("") + (convite ? `<p class="convite">${negrito(convite)}</p>` : "");

// Comodidades em 3 colunas, como o seu pai pediu
function blocoComodidades(p) {
  const c = p.comodidades;
  if (!c) return "";
  const col = (titulo, lista) => lista && lista.length
    ? `<div class="comod-col"><h3>${titulo}</h3><ul class="lista-check">${lista.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>` : "";
  return `<h2>Comodidades e estrutura</h2><div class="comodidades">${col("Comodidades principais", c.principais)}${col("Quarto", c.quarto)}${col("Lazer e arredores", c.lazer)}</div>
    ${p.comodidadesConferir ? `<p class="etiqueta-exemplo">${esc(p.comodidadesConferir)}</p>` : ""}`;
}

// Versão pequena da foto (para cartões): nome.webp -> nome-p.webp
const fotoPequena = (f) => (!f || /^https?:/.test(f) ? f : f.replace(/\.webp$/, "-p.webp"));
const fotoDestino = (d) => d.foto || `destino-${d.id}.webp`;
// Destino em tamanho pequeno e quadrado (bolinhas da esteira): destino-x-p.webp
const fotoDestinoPequena = (d) => (d.foto ? d.foto : `destino-${d.id}-p.webp`);
// Destino em tamanho médio (cartões "Destinos", 720 px): destino-x-m.webp
const fotoDestinoMedia = (d) => (d.foto ? d.foto : `destino-${d.id}-m.webp`);

function cartaoPousada(p, params = "") {
  const d = destinoPorId(p.destino);
  return `
  <a class="card" href="pousada.html?id=${p.id}${params}">
    <div class="card-foto foto" style="${fundoFoto(fotoPequena(p.fotos[0]), d, false, p.fotos[0])}" role="img" aria-label="${esc(descricaoFoto(p))}">
      ${modoSelo() === "canto" ? simboloHTML(p, "simbolo-canto") : ""}
      ${seloNota(p)}
    </div>
    <div class="card-corpo">
      <p class="card-local">${esc(d.nome)} · ${d.uf}</p>
      ${modoSelo() === "nome" ? `<h3 class="com-simbolo">${simboloHTML(p, "simbolo-nome")}<span>${esc(p.nome)}</span></h3>` : `<h3>${esc(p.nome)}</h3>`}
      <p class="card-chamada">${esc(p.chamada)}</p>
      <p class="card-capacidade">${esc(p.acomodacao || `Até ${p.capacidade} hóspedes`)}</p>
      <ul class="tags">${etiquetasCartao(p).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
      ${p.precoDesde ? `<p class="preco">${precoTexto(p)}</p>` : ""}
    </div>
  </a>`;
}

// Avaliações: texto longo aparece cortado, com "Ler tudo".
const cartaoAvaliacao = (a, p) => `<figure class="depoimento"><blockquote${a.texto.length > 260 ? ' class="cortado"' : ""}>“${esc(a.texto)}”</blockquote>${a.texto.length > 260 ? `<button type="button" class="btn-link ler-tudo" aria-expanded="false">Ler tudo</button>` : ""}<figcaption>${esc(a.nome)}${p ? ` · <a href="pousada.html?id=${p.id}">${esc(p.nome)}</a>` : ""}</figcaption></figure>`;
document.addEventListener("click", (e) => {
  const b = e.target.closest(".ler-tudo");
  if (!b) return;
  const cortado = b.previousElementSibling.classList.toggle("cortado");
  b.textContent = cortado ? "Ler tudo" : "Ler menos";
  b.setAttribute("aria-expanded", String(!cortado));
});

// Preenche datas mínimas (não deixa escolher data no passado / saída antes da entrada)
function ligarDatas(entradaEl, saidaEl) {
  const hoje = new Date().toISOString().slice(0, 10);
  entradaEl.min = hoje;
  saidaEl.min = hoje;
  entradaEl.addEventListener("change", () => {
    saidaEl.min = entradaEl.value || hoje;
    if (saidaEl.value && saidaEl.value <= entradaEl.value) {
      const d = new Date(entradaEl.value);
      d.setDate(d.getDate() + 1);
      saidaEl.value = d.toISOString().slice(0, 10);
    }
  });
}

function rodapeAno() {
  const el = $("#ano");
  if (el) el.textContent = new Date().getFullYear();
  const v = $("#versao");
  if (v) v.textContent = VERSAO;
}

function cartaoDestino(d) {
  const lista = POUSADAS.filter((p) => p.destino === d.id);
  const n = lista.length;
  const precos = lista.map((p) => p.precoDesde).filter(Boolean);
  const menor = precos.length ? ` · a partir de ${reais(Math.min(...precos))}` : "";
  return `<a class="destino foto" href="destino.html?id=${d.id}" style="${fundoFoto(fotoDestinoMedia(d), d, false, fotoDestino(d))}">
    <div><h3>${esc(d.nome)} <small>${d.uf}</small></h3>
    <p>${esc(d.resumo)}</p>
    <span>${n} ${n === 1 ? "hospedagem" : "hospedagens"}${menor}</span></div>
  </a>`;
}

/* ===== RESERVAS: tudo passa por aqui =====
 * Cada hospedagem diz em dados.js qual motor usa:  reserva: { tipo: "hsystem", link: "https://..." }
 * Tipos: hsystem, omnibees, ayrton (casas), proprio (motor próprio, futuro) e whatsapp.
 * Para trocar o motor de uma hospedagem (ex.: quando o motor próprio existir), muda só o "tipo" dela.
 * Sem link (ex.: Ayrton que ainda não saiu), cai sozinho no WhatsApp.
 */
const MOTORES = {
  hsystem:  { nome: "HSystem",  externo: true },
  omnibees: { nome: "Omnibees", externo: true },
  ayrton:   { nome: "Ayrton",   externo: true },
  // Motor próprio: por enquanto abre a página reservar.html ("em breve"). É aqui que ele vai ser ligado.
  proprio:  { nome: "Lá Vem Férias", externo: false, link: (p, r) => `reservar.html?${new URLSearchParams(Object.assign({ id: p.id }, limpo(r)))}` },
  whatsapp: { nome: "WhatsApp", externo: true, link: (p, r) => linkWhatsApp(Object.assign({ pousada: p }, r)) },
};
// Texto dos botões de reserva (pedido no checklist de 22/12)
const TEXTO_RESERVA = "Consultar disponibilidade e reservar";
const limpo = (r) => Object.fromEntries(Object.entries(r || {}).filter(([, v]) => v));

// Datas e hóspedes no link do motor externo. Cada motor tem o seu formato; r = { entrada, saida, hospedes }, datas em AAAA-MM-DD.
// O site só pergunta o total de hóspedes, então todos vão como adultos (crianças a pessoa ajusta no motor).
const comParametros = (url, params) => url + (url.includes("?") ? "&" : "?") + params;
const DATAS_NO_LINK = {
  // hbook: ...&checkin=15/09/2027&checkout=17/09/2027&adults=2
  hsystem: (url, r) => comParametros(url, `checkin=${dataBR(r.entrada)}&checkout=${dataBR(r.saida)}&adults=${+r.hospedes || 2}`),
  // Parâmetros: https://omnibees.gitbook.io/portugues-br/motor-de-reserva/parametros (datas em DDMMAAAA)
  omnibees: (url, r) => comParametros(url, `NRooms=1&CheckIn=${dataBR(r.entrada).replace(/\//g, "")}&CheckOut=${dataBR(r.saida).replace(/\//g, "")}&ad=${+r.hospedes || 2}&ch=0`),
};
// Só manda datas completas e que ainda não passaram; senão o motor abre normalmente, sem datas.
function datasValidas(r) {
  const a = new Date();
  const hoje = `${a.getFullYear()}-${String(a.getMonth() + 1).padStart(2, "0")}-${String(a.getDate()).padStart(2, "0")}`;
  return noites(r.entrada, r.saida) > 0 && r.entrada >= hoje;
}

// reservar(hospedagem, { entrada, saida, hospedes }) -> { href, externo, tipo, nomeMotor, viaWhatsApp }
function reservar(p, r = {}) {
  let tipo = (p.reserva && p.reserva.tipo) || "whatsapp";
  let m = MOTORES[tipo] || MOTORES.whatsapp;
  let href = m.link ? m.link(p, r) : p.reserva.link;
  if (href && DATAS_NO_LINK[tipo] && datasValidas(r)) href = DATAS_NO_LINK[tipo](href, r);
  if (!href) { tipo = "whatsapp"; m = MOTORES.whatsapp; href = m.link(p, r); }
  return { href, externo: m.externo, tipo, nomeMotor: m.nome, viaWhatsApp: tipo === "whatsapp" };
}
// Compatível com o código antigo
const linkReserva = (p, extra) => reservar(p, extra).href;

/* ===== DEV v0.15.0: visual da logo (ondas, sol, mapa) e contagem regressiva ===== */

// Onda da logo como divisória. Tipo: "A" simples, "B" com linha dourada, "C" três camadas. Dá para testar com ?onda=A/B/C.
function ondaSVG(tipo, cima = "#0b2340", baixo = "#fff") {
  const t = (new URLSearchParams(location.search).get("onda") || tipo || "B").toUpperCase();
  const onda = "M0,40 C180,80 360,0 540,30 C720,60 900,90 1080,50 C1260,10 1350,30 1440,45 L1440,0 L0,0 Z";
  if (t === "A") return `<svg class="onda" viewBox="0 0 1440 90" preserveAspectRatio="none" style="height:70px;background:${baixo}" aria-hidden="true"><path d="${onda}" fill="${cima}"/></svg>`;
  if (t === "C") return `<svg class="onda" viewBox="0 0 1440 120" preserveAspectRatio="none" style="height:95px;background:${baixo}" aria-hidden="true">
    <path d="M0,80 C220,120 420,50 640,78 C860,106 1060,110 1240,82 C1340,66 1400,70 1440,76 L1440,0 L0,0 Z" fill="#9cc4e4"/>
    <path d="M0,60 C200,98 400,28 600,56 C800,84 1000,96 1200,64 C1320,46 1390,52 1440,58 L1440,0 L0,0 Z" fill="#1c4a7a"/>
    <path d="M0,38 C180,76 360,4 540,30 C720,56 900,84 1080,48 C1260,12 1350,28 1440,40 L1440,0 L0,0 Z" fill="${cima}"/></svg>`;
  return `<svg class="onda" viewBox="0 0 1440 100" preserveAspectRatio="none" style="height:80px;background:${baixo}" aria-hidden="true">
    <path d="M0,62 C200,95 380,25 560,52 C740,80 920,100 1100,66 C1270,34 1360,50 1440,60" fill="none" stroke="#dca94e" stroke-width="3" vector-effect="non-scaling-stroke"/>
    <path d="${onda}" fill="${cima}"/></svg>`;
}

// Mapa ilustrado por região. Cada destino entra na região do seu estado (campo "uf"); a aba aparece sozinha.
// Regiões com desenho do litoral ficam em MAPA_REGIOES. Um estado novo sem desenho ainda aparece (pinos sobre o mar,
// posicionados pelas coordenadas "coord" do destino); para desenhar o litoral dele, é só acrescentar aqui.
// caixa = [oeste, norte, leste, sul] em graus; costa = pontos [longitude, latitude] de norte a sul; terra fica a oeste.
const MAPA_REGIOES = {
  BA: { aba: "Bahia", rotulo: "BAHIA", rotuloEm: [-41.9, -13.4], interiorAte: -40,
    caixa: [-42.2, -10.7, -35.0, -18.6],
    costa: [[-37.25, -10.7], [-37.55, -11.6], [-37.95, -12.3], [-38.35, -12.85], [-38.7, -13.1], [-38.95, -13.5], [-39.0, -14.0], [-39.05, -14.8], [-39.0, -15.6], [-38.95, -16.1], [-39.1, -16.6], [-39.2, -17.2], [-39.4, -17.8], [-39.7, -18.6]] },
  SC: { aba: "Sul", rotulo: ["SANTA", "CATARINA"], rotuloEm: [-51.3, -27.0], interiorAte: -50,
    caixa: [-51.5, -25.9, -47.3, -30.45],
    costa: [[-48.6, -25.9], [-48.55, -26.4], [-48.65, -26.8], [-48.6, -27.1], [-48.55, -27.45], [-48.62, -27.9], [-48.72, -28.3], [-48.85, -28.6], [-49.2, -28.95], [-49.6, -29.3], [-49.75, -29.95]] },
};

// Abas: uma por estado que tenha destino com coordenadas (a com mais destinos primeiro).
function regioesDoMapa() {
  const ufs = [...new Set(DESTINOS.filter((d) => d.coord).map((d) => d.uf))];
  const conta = (uf) => DESTINOS.filter((d) => d.uf === uf).length;
  return ufs.sort((a, b) => conta(b) - conta(a));
}

function mapaDestinos(uf) {
  const W = 684, H = 745;
  const lista = DESTINOS.filter((d) => d.uf === uf && d.coord);
  let reg = MAPA_REGIOES[uf];
  if (!reg) { // estado sem desenho: caixa em volta dos destinos
    const lons = lista.map((d) => d.coord[0]), lats = lista.map((d) => d.coord[1]);
    const cx = (Math.min(...lons) + Math.max(...lons)) / 2, cy = (Math.min(...lats) + Math.max(...lats)) / 2;
    const meia = Math.max(1.5, (Math.max(...lons) - Math.min(...lons)) / 2 + 1, (Math.max(...lats) - Math.min(...lats)) / 2 + 1);
    reg = { caixa: [cx - meia, cy + meia * 1.09, cx + meia, cy - meia * 1.09], costa: null, rotulo: (UF_NOME[uf] || uf).toUpperCase().split(" ") };
  }
  const [oeste, norte, leste, sul] = reg.caixa;
  const esc2 = Math.min(W / (leste - oeste), H / (norte - sul));
  const P = (lon, lat) => [Math.round((lon - oeste) * esc2), Math.round((norte - lat) * esc2)];
  const fundo = norte - H / esc2; // latitude do pé do desenho
  let desenho = "";
  if (reg.costa) {
    const pts = [...reg.costa];
    if (pts[0][1] < norte) pts.unshift([pts[0][0], norte + 0.1]);
    if (pts[pts.length - 1][1] > fundo) pts.push([pts[pts.length - 1][0], fundo - 0.1]);
    const costa = pts.map((c) => P(...c));
    desenho = `<path d="M${P(oeste - 0.1, norte + 0.1)} L${costa.join(" L")} L${P(oeste - 0.1, fundo - 0.1)} Z" fill="#0b2340"/>
      <path d="M${costa.join(" L")}" fill="none" stroke="#dca94e" stroke-width="3" stroke-linejoin="round"/>`;
  }
  const rot = reg.rotuloEm ? P(...reg.rotuloEm) : [30, H - 30];
  const pontos = lista.map((d) => ({ d, xy: P(...d.coord) })).sort((a, b) => a.xy[1] - b.xy[1]);
  let ultimo = -99;
  const pinos = pontos.map(({ d, xy: [x, y] }) => {
    const interior = reg.interiorAte != null && d.coord[0] < reg.interiorAte;
    const ly = interior ? y - 14 : Math.max(y - 4, ultimo + 26);
    if (!interior) ultimo = ly;
    const lx = interior ? x + 22 : x + 42;
    const usarSimbolos = (new URLSearchParams(location.search).get("mapa") || (MAPA_SIMBOLOS ? "simbolos" : "pinos")) === "simbolos";
    const hs = usarSimbolos ? POUSADAS.filter((h) => h.destino === d.id).filter((h, i, l) => !h.simbolo || l.findIndex((o) => o.simbolo === h.simbolo) === i).slice(0, 4) : [];
    const x0 = lx + 8;
    const simbolos = hs.map((h, i) => { const cx = x0 + i * 26, cy = ly - 6, id = `c${d.id}${i}`;
      return h.simbolo
        ? `<g class="mapa-simbolo"><clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="11"/></clipPath><circle cx="${cx}" cy="${cy}" r="12.5" class="mapa-simbolo-borda"/><image href="${srcImg(h.simbolo)}" x="${cx - 11}" y="${cy - 11}" width="22" height="22" clip-path="url(#${id})"/><title>${esc(h.nome)}</title></g>`
        : `<g class="mapa-simbolo"><circle cx="${cx}" cy="${cy}" r="12.5" class="mapa-simbolo-iniciais"/><text x="${cx}" y="${cy + 4}" text-anchor="middle" class="mapa-simbolo-texto">${esc(iniciais(h.nome))}</text><title>${esc(h.nome)}</title></g>`; }).join("");
    return `<a href="destino.html?id=${d.id}" class="mapa-pino"><line x1="${x}" y1="${y}" x2="${lx - 4}" y2="${ly - 5}"/><circle cx="${x}" cy="${y}" r="7"/>${simbolos}<text x="${lx + (hs.length ? hs.length * 26 + 4 : 0)}" y="${ly}" class="${interior || !reg.costa ? (reg.costa ? "terra" : "mar") : "mar"}">${esc(d.nome)}</text></a>`;
  }).join("");
  const raios = Array.from({ length: 12 }, (_, i) => `<line x1="0" y1="-48" x2="0" y2="-60" transform="rotate(${i * 30})"/>`).join("");
  return `<svg viewBox="0 0 ${W} ${H}" class="mapa-svg" role="img" aria-label="Mapa ilustrado: destinos em ${esc(UF_NOME[uf] || uf)}">
    <defs><pattern id="ondinhas" width="40" height="14" patternUnits="userSpaceOnUse"><path d="M0,7 C10,0 20,14 30,7 S40,7 40,7" fill="none" stroke="#9cc4e4" stroke-width="1.2" opacity=".55"/></pattern></defs>
    <rect width="${W}" height="${H}" fill="#eaf3fa"/><rect width="${W}" height="${H}" fill="url(#ondinhas)"/>
    ${desenho}
    ${[].concat(reg.rotulo).map((linha, i) => `<text x="${rot[0]}" y="${rot[1] + i * 46}" class="mapa-estado${reg.costa ? "" : " mapa-estado-mar"}">${esc(linha)}</text>`).join("")}
    <text x="${W - 214}" y="${H * 0.58}" class="mapa-oceano">OCEANO</text><text x="${W - 214}" y="${H * 0.58 + 24}" class="mapa-oceano">ATLÂNTICO</text>
    <g transform="translate(${W - 64},62)" class="mapa-sol"><circle r="38"/>${raios}</g>
    ${pinos}</svg>`;
}

// Monta as abas + o mapa dentro do elemento (com uma aba só, as abas nem aparecem).
function montarMapa(el) {
  const ufs = regioesDoMapa();
  if (!ufs.length) { el.closest("section").hidden = true; return; }
  const nomeAba = (uf) => (MAPA_REGIOES[uf] && MAPA_REGIOES[uf].aba) || UF_NOME[uf] || uf;
  el.innerHTML = `${ufs.length > 1 ? `<div class="mapa-abas" role="tablist">${ufs.map((uf, i) =>
      `<button type="button" role="tab" class="mapa-aba" data-uf="${uf}" aria-selected="${i === 0}">${esc(nomeAba(uf))} <small>${DESTINOS.filter((d) => d.uf === uf).length}</small></button>`).join("")}</div>` : ""}
    <div class="mapa-caixa" id="mapaDesenho" role="tabpanel">${mapaDestinos(ufs[0])}</div>`;
  el.querySelectorAll(".mapa-aba").forEach((b) => b.addEventListener("click", () => {
    el.querySelectorAll(".mapa-aba").forEach((o) => o.setAttribute("aria-selected", String(o === b)));
    const caixa = $("#mapaDesenho", el);
    caixa.classList.remove("troca"); void caixa.offsetWidth; caixa.classList.add("troca");
    caixa.innerHTML = mapaDestinos(b.dataset.uf);
  }));
}

// Contagem regressiva: "Faltam X dias para suas férias!" quando a pessoa escolhe a data de entrada.
function contagemFerias(entradaEl, alvo) {
  const mostrar = () => {
    if (!entradaEl.value) { alvo.hidden = true; return; }
    const hoje = new Date(); hoje.setHours(0, 0, 0, 0);
    const [y, m, d] = entradaEl.value.split("-").map(Number);
    const dias = Math.round((new Date(y, m - 1, d) - hoje) / 86400000);
    if (dias < 0) { alvo.hidden = true; return; }
    const texto = dias === 0 ? "Suas férias começam <b>hoje</b>!" : dias === 1 ? "Falta <b>1 dia</b> para suas férias!" : `Faltam <b>${dias} dias</b> para suas férias!`;
    alvo.innerHTML = `<span class="contagem-sol" aria-hidden="true">☀</span><span>${texto}</span>`;
    alvo.hidden = false;
    alvo.classList.remove("entra"); void alvo.offsetWidth; alvo.classList.add("entra");
  };
  entradaEl.addEventListener("change", mostrar);
  entradaEl.addEventListener("input", mostrar);
  mostrar();
}

// Faixa "Quem já está com a gente": logos completas das hospedagens (uma vez cada logo).
function faixaParceiros() {
  const vistas = new Set();
  return POUSADAS.filter((p) => p.logo && !vistas.has(p.logo) && vistas.add(p.logo))
    .sort((x, y) => x.nome.localeCompare(y.nome, "pt-BR"))
    .map((p) => `<a class="parceiro-logo" href="pousada.html?id=${p.id}" title="${esc(p.nome)}"><img ${imgComReserva(p.logo, logoPequena(p.logo))} alt="${esc(p.nome)}" loading="lazy" decoding="async" width="104" height="104"></a>`).join("");
}
