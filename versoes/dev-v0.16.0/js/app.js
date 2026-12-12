/* Funções do site. Os dados ficam em js/dados.js. */

const $ = (sel, el = document) => el.querySelector(sel);
const destinoPorId = (id) => DESTINOS.find((d) => d.id === id);
const pousadaPorId = (id) => POUSADAS.find((p) => p.id === id);
const reais = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// Pasta das fotos (os scripts criar-dev/promover-dev ajustam o caminho sozinhos).
const PASTA_IMG = "../../img/";
// Endereço da foto: aceita um arquivo da pasta img/ ("pousadas/x.webp") ou um link completo ("https://...").
const srcImg = (f) => (/^https?:\/\//.test(f) ? f : PASTA_IMG + f);
// Fundo da foto: usa a foto se existir; senão mostra o degradê do destino.
function fundoFoto(arquivo, destino) {
  const [a, b] = destino.cor;
  return `${arquivo ? `background-image: url('${srcImg(arquivo)}'), ` : "background-image: "}linear-gradient(135deg, ${a} 0%, ${b} 100%);`;
}
// Preço é só vitrine ("a partir de"): o valor real, o calendário e o pagamento ficam no motor de reservas. Sem preço, não mostra nada.
const precoTexto = (p) => (p.precoDesde ? `a partir de <strong>${reais(p.precoDesde)}</strong><span>/noite</span>` : "");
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

function cartaoPousada(p, params = "") {
  const d = destinoPorId(p.destino);
  return `
  <a class="card" href="pousada.html?id=${p.id}${params}">
    <div class="card-foto foto" style="${fundoFoto(fotoPequena(p.fotos[0]), d)}" role="img" aria-label="Foto da ${esc(p.nome)}">
      ${seloNota(p)}
    </div>
    <div class="card-corpo">
      <p class="card-local">${esc(d.nome)} · ${d.uf}</p>
      <h3>${esc(p.nome)}</h3>
      <p class="card-chamada">${esc(p.chamada)}</p>
      <p class="card-capacidade">${esc(p.acomodacao || `Até ${p.capacidade} hóspedes`)}</p>
      <ul class="tags">${etiquetasCartao(p).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
      ${p.precoDesde ? `<p class="preco">${precoTexto(p)}</p>` : ""}
    </div>
  </a>`;
}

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
  return `<a class="destino foto" href="destino.html?id=${d.id}" style="${fundoFoto(fotoDestino(d), d)}">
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
const limpo = (r) => Object.fromEntries(Object.entries(r || {}).filter(([, v]) => v));

// Datas no link do motor externo: só quando confirmarmos os parâmetros com cada sistema (teste com o HSystem depois).
// Ex. futuro: hsystem: (url, r) => url + "&checkin=" + r.entrada ...  Até lá, o link vai sem datas.
const DATAS_NO_LINK = {};

// reservar(hospedagem, { entrada, saida, hospedes }) -> { href, externo, tipo, nomeMotor, viaWhatsApp }
function reservar(p, r = {}) {
  let tipo = (p.reserva && p.reserva.tipo) || "whatsapp";
  let m = MOTORES[tipo] || MOTORES.whatsapp;
  let href = m.link ? m.link(p, r) : p.reserva.link;
  if (href && DATAS_NO_LINK[tipo]) href = DATAS_NO_LINK[tipo](href, r);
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

// Mapa ilustrado: destinos da Bahia no desenho do litoral; os de outros estados num quadro ao lado.
function mapaDestinos() {
  const P = (lon, lat) => [(lon + 42.2) * 95, (-lat - 10.7) * 95];
  const costa = [[-37.25, -10.7], [-37.55, -11.6], [-37.95, -12.3], [-38.35, -12.85], [-38.7, -13.1], [-38.95, -13.5], [-39.0, -14.0], [-39.05, -14.8], [-39.0, -15.6], [-38.95, -16.1], [-39.1, -16.6], [-39.2, -17.2], [-39.4, -17.8], [-39.7, -18.6]].map((c) => P(...c));
  const terra = `M${P(-42.2, -10.7)} L${costa.join(" L")} L${P(-42.2, -18.6)} Z`;
  const linha = `M${costa.join(" L")}`;
  const ba = DESTINOS.filter((d) => d.uf === "BA" && d.coord).map((d) => ({ d, xy: P(...d.coord) })).sort((a, b) => a.xy[1] - b.xy[1]);
  let ultimo = -99;
  const pinos = ba.map(({ d, xy: [x, y] }) => {
    const interior = d.coord[0] < -40;
    let ly = interior ? y - 14 : Math.max(y - 4, ultimo + 26);
    if (!interior) ultimo = ly;
    const lx = interior ? x + 14 : x + 38;
    return `<a href="destino.html?id=${d.id}" class="mapa-pino"><line x1="${x}" y1="${y}" x2="${lx - 4}" y2="${ly - 5}"/><circle cx="${x}" cy="${y}" r="7"/><text x="${lx}" y="${ly}" class="${interior ? "terra" : "mar"}">${esc(d.nome)}</text></a>`;
  }).join("");
  const fora = DESTINOS.filter((d) => d.uf !== "BA");
  const quadro = fora.length ? `<g transform="translate(430,${745 - 40 - fora.length * 34 - 40})">
    <rect width="230" height="${fora.length * 34 + 46}" rx="14" class="mapa-quadro"/><text x="18" y="28" class="mapa-quadro-titulo">Outros estados</text>
    ${fora.map((d, i) => `<a href="destino.html?id=${d.id}" class="mapa-pino"><circle cx="26" cy="${52 + i * 34}" r="7"/><text x="42" y="${58 + i * 34}" class="terra">${esc(d.nome)} · ${d.uf}</text></a>`).join("")}</g>` : "";
  const raios = Array.from({ length: 12 }, (_, i) => `<line x1="0" y1="-48" x2="0" y2="-60" transform="rotate(${i * 30})"/>`).join("");
  return `<svg viewBox="0 0 684 745" class="mapa-svg" role="img" aria-label="Mapa ilustrado com os destinos">
    <defs><pattern id="ondinhas" width="40" height="14" patternUnits="userSpaceOnUse"><path d="M0,7 C10,0 20,14 30,7 S40,7 40,7" fill="none" stroke="#9cc4e4" stroke-width="1.2" opacity=".55"/></pattern></defs>
    <rect width="684" height="745" fill="#eaf3fa"/><rect width="684" height="745" fill="url(#ondinhas)"/>
    <path d="${terra}" fill="#0b2340"/><path d="${linha}" fill="none" stroke="#dca94e" stroke-width="3" stroke-linejoin="round"/>
    <text x="70" y="330" class="mapa-estado">BAHIA</text><text x="470" y="430" class="mapa-oceano">OCEANO</text><text x="470" y="454" class="mapa-oceano">ATLÂNTICO</text>
    <g transform="translate(620,62)" class="mapa-sol"><circle r="38"/>${raios}</g>
    ${pinos}${quadro}</svg>`;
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
