/* Funções do site. Os dados ficam em js/dados.js. */

const $ = (sel, el = document) => el.querySelector(sel);
const destinoPorId = (id) => DESTINOS.find((d) => d.id === id);
const pousadaPorId = (id) => POUSADAS.find((p) => p.id === id);
const reais = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// Fundo da foto: usa img/<arquivo> se existir; senão mostra o degradê do destino.
function fundoFoto(arquivo, destino) {
  const [a, b] = destino.cor;
  return `background-image: url('../../img/${arquivo}'), linear-gradient(135deg, ${a} 0%, ${b} 100%);`;
}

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
  const col = (titulo, lista) => lista && lista.length
    ? `<div class="comod-col"><h3>${titulo}</h3><ul class="lista-check">${lista.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>` : "";
  return `<div class="comodidades">${col("Comodidades principais", c.principais)}${col("Quarto", c.quarto)}${col("Lazer e arredores", c.lazer)}</div>
    ${p.comodidadesConferir ? `<p class="etiqueta-exemplo">${esc(p.comodidadesConferir)}</p>` : ""}`;
}

// Versão pequena da foto (para cartões): nome.webp -> nome-p.webp
const fotoPequena = (f) => f.replace(/\.webp$/, "-p.webp");
const fotoDestino = (d) => d.foto || `destino-${d.id}.webp`;

function cartaoPousada(p, params = "") {
  const d = destinoPorId(p.destino);
  return `
  <a class="card" href="pousada.html?id=${p.id}${params}">
    <div class="card-foto foto" style="${fundoFoto(fotoPequena(p.fotos[0]), d)}" role="img" aria-label="Foto da ${esc(p.nome)}">
      <span class="selo-nota">★ ${p.nota.toFixed(1)}</span>
    </div>
    <div class="card-corpo">
      <p class="card-local">${esc(d.nome)} · ${d.uf}</p>
      <h3>${esc(p.nome)}</h3>
      <p class="card-chamada">${esc(p.chamada)}</p>
      <p class="card-capacidade">${esc(p.acomodacao || `Até ${p.capacidade} hóspedes`)}</p>
      <ul class="tags">${etiquetasCartao(p).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
      <p class="preco">a partir de <strong>${reais(p.precoDesde)}</strong><span>/noite</span></p>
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
  const menor = Math.min(...lista.map((p) => p.precoDesde));
  return `<a class="destino foto" href="destino.html?id=${d.id}" style="${fundoFoto(fotoDestino(d), d)}">
    <div><h3>${esc(d.nome)} <small>${d.uf}</small></h3>
    <p>${esc(d.resumo)}</p>
    <span>${n} ${n === 1 ? "hospedagem" : "hospedagens"} · a partir de ${reais(menor)}</span></div>
  </a>`;
}

// Link do botão "Reservar": motor de reservas da pousada (como no site atual) ou, sem motor, o WhatsApp.
function linkReserva(p, extra) {
  return p.motor || linkWhatsApp(Object.assign({ pousada: p }, extra || {}));
}
