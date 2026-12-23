/* Topo, rodapé e botão flutuante, iguais em todas as páginas. */
(function () {
  const pagina = document.body.dataset.pagina || "";
  const menu = [
    ["destinos", "index.html#destinos", "Destinos", "🏝️"],
    ["hospedagens", "index.html#pousadas", "Hospedagens", "🏡"],
    ["sobre", "sobre.html", "Quem somos", "👋"],
  ];
  const zap = linkWhatsApp();
  // Ajustes de leitura (AJUSTE_LEITURA em js/dados.js, ou ?leitura=1 / ?leitura=0 para comparar)
  let leitura = new URLSearchParams(location.search).get("leitura");
  try { if (leitura) sessionStorage.setItem("leitura", leitura); else leitura = sessionStorage.getItem("leitura"); } catch (e) {} // vale ao navegar entre as páginas
  if (leitura === "1" || (leitura !== "0" && typeof AJUSTE_LEITURA !== "undefined" && AJUSTE_LEITURA)) document.body.classList.add("leitura");

  document.body.insertAdjacentHTML("afterbegin", `
  <header class="topo">
    <div class="menu" id="menuTopo">
      <nav class="menu-esq" aria-label="Menu principal">
        ${menu.map(([id, href, nome, emoji]) => `<a href="${href}"${id === pagina ? ' aria-current="page"' : ""}><span class="menu-emoji" aria-hidden="true">${emoji}</span>${nome}</a>`).join("")}
      </nav>
      <nav class="menu-dir" aria-label="Contato">
        <a class="btn-gestao${pagina === "parceiro" ? " ativo" : ""}" href="parceiro.html">Conheça nossa gestão<span class="seta" aria-hidden="true"> ↗</span></a>
      </nav>
    </div>
    <a class="logo" href="index.html" aria-label="Lá Vem Férias, página inicial"><img class="logo-redonda" src="${LOGO_REDONDA}" alt="" onerror="this.onerror=null;this.src='../../img/logo-redonda.webp'"><img class="logo-img" src="${LOGO}" alt="Lá Vem Férias" onerror="this.remove()"><span class="logo-texto">Lá Vem <span>Férias</span></span></a>
    <button type="button" class="menu-btn" id="menuBtn" aria-label="Abrir menu" aria-expanded="false" aria-controls="menuTopo">☰</button>
  </header>`);

  // Nas páginas com foto grande no topo (início e destinos), o topo começa transparente com a
  // logo grande sobre a foto. Ao rolar, a faixa branca desce e a logo vira a logo redonda (--p de 0 a 1).
  // v0.13.0: a transição ficou mais lenta (precisa rolar mais) e "macia": --p persegue a rolagem aos poucos.
  // ANIMACAO_LOGO (js/dados.js): "suave" = encolhe e arredonda; "giro" = dá uma volta completa enquanto vira círculo.
  if (pagina === "inicio" || pagina === "destinos") {
    const corpo = document.body;
    corpo.classList.add("topo-sobre-foto");
    const menuCapa = (new URLSearchParams(location.search).get("menu") || (typeof MENU_CAPA !== "undefined" ? MENU_CAPA : "")).toUpperCase();
    if (["A", "B", "C"].includes(menuCapa)) corpo.classList.add("menu-capa-" + menuCapa);
    if (typeof ANIMACAO_LOGO !== "undefined" && ANIMACAO_LOGO === "giro") corpo.classList.add("logo-giro");
    const semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)");
    let alvo = 0, atual = 0, rodando = false;
    const aplicar = () => {
      corpo.style.setProperty("--p", atual.toFixed(4));
      corpo.classList.toggle("rolou", atual >= .999);
    };
    const passo = () => {
      atual += (alvo - atual) * 0.09; // quanto menor, mais macio/lento
      if (Math.abs(alvo - atual) < 0.001) { atual = alvo; rodando = false; aplicar(); return; }
      aplicar();
      requestAnimationFrame(passo);
    };
    const atualizar = () => {
      const y = window.scrollY;
      const distancia = window.innerWidth <= 860 ? 260 : 420; // quanto rolar até a transição terminar
      alvo = Math.min(1, Math.max(0, y / distancia));
      if (semMovimento.matches) { alvo = atual = y > 20 ? 1 : 0; aplicar(); return; } // menos movimento: troca direta
      if (!rodando) { rodando = true; requestAnimationFrame(passo); }
    };
    atualizar();
    window.addEventListener("scroll", atualizar, { passive: true });
    window.addEventListener("resize", atualizar);
  }

  const menuBtn = document.getElementById("menuBtn");
  menuBtn.addEventListener("click", () => {
    const aberto = document.body.classList.toggle("menu-aberto");
    menuBtn.setAttribute("aria-expanded", String(aberto));
    menuBtn.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
    menuBtn.textContent = aberto ? "×" : "☰";
  });
  document.getElementById("menuTopo").addEventListener("click", (e) => {
    if (e.target.closest("a") && document.body.classList.contains("menu-aberto")) menuBtn.click();
  });

  document.body.insertAdjacentHTML("beforeend", `
  <footer class="rodape">
    <div class="rodape-colunas">
      <div class="rodape-marca">
        <a class="logo logo-rodape logo-rodape-marca" href="index.html" aria-label="Lá Vem Férias, página inicial"><img src="${LOGO_MARCA}" alt="Lá Vem Férias · Central de reservas &amp; gestão hoteleira" loading="lazy" decoding="async" width="230" height="128" onerror="this.onerror=null;this.src='../../img/logo-reservas-marca.webp'"></a>
        <p>Pousadas, chalés e casas que a gente conhece de perto, na Bahia e em Santa Catarina. Você escolhe, a gente cuida da reserva.</p>
        <a class="rodape-quem" href="sobre.html">Conheça a Lá Vem Férias →</a>
      </div>
      <nav class="rodape-lista" aria-label="Destinos">
        <h3>Destinos</h3>
        <ul>${DESTINOS.map((d) => `<li><a href="destino.html?id=${d.id}">${d.nome}</a></li>`).join("")}</ul>
      </nav>
      <nav class="rodape-lista" aria-label="Hospedagens">
        <h3>Hospedagens</h3>
        <ul>${[...POUSADAS].sort((x, y) => x.nome.localeCompare(y.nome, "pt-BR")).map((h) => `<li><a href="pousada.html?id=${h.id}">${h.nome}</a></li>`).join("")}</ul>
      </nav>
      <div class="rodape-lista">
        <h3>Atendimento</h3>
        <ul class="rodape-contato">
          <li><a id="zapRodape" target="_blank" rel="noopener" href="${zap}"><svg viewBox="0 0 32 32" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.4.7 4.7 1.9 6.7L3 29l6.9-2.2c1.9 1 4 1.6 6.1 1.6 7 0 12.7-5.7 12.7-12.7S23 3 16 3zm0 23.2c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-4.1 1.3 1.3-4-.3-.4c-1.1-1.7-1.7-3.7-1.7-5.7C5.4 9.8 10.2 5 16 5s10.6 4.8 10.6 10.6S21.8 26.2 16 26.2zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1c-.3-.2-1.3-.5-2.5-1.6-.9-.8-1.5-1.8-1.7-2.1s0-.5.1-.6l.5-.6c.2-.2.2-.4.3-.6s0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.1-1.2 2.8 1.2 3.2 1.4 3.5c.2.2 2.4 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5s.3-1.4.2-1.5c-.1-.2-.3-.3-.6-.4z"/></svg>WhatsApp (73) 99922-2098</a></li>
          <li><a target="_blank" rel="noopener" href="${INSTAGRAM}"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg>@lavemferias</a></li>
        </ul>
        <div class="rodape-parceiro-card">
          <strong>Tem uma pousada?</strong>
          <p>Conheça nossa gestão comercial e leve mais hóspedes para a sua hospedagem.</p>
          <a class="btn-parceiro" href="parceiro.html">Seja nosso parceiro</a>
        </div>
      </div>
    </div>
    <div class="rodape-final">
      <p class="rodape-frase">${pagina === "parceiro" ? FRASE_GESTAO : FRASE_RESERVAS}</p>
      <p class="aviso-rodape">Protótipo: preços, avaliações e fotos são exemplos provisórios.</p>
      <p class="copy">© ${new Date().getFullYear()} Lá Vem Férias · ${VERSAO} · <a href="${AMBIENTE === "dev" ? "../" : ""}versoes/">versões anteriores</a></p>
    </div>
  </footer>
  ${AMBIENTE === "dev" ? `<a class="selo-dev" href="../index.html" title="Você está no ambiente de testes de ideias. Clique para ir ao site de teste.">DEV · ver site de teste</a>` : ""}
  <a class="zap-flutuante" target="_blank" rel="noopener" href="${zap}" aria-label="Falar no WhatsApp">
    <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true"><path fill="#fff" d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.4.7 4.7 1.9 6.7L3 29l6.9-2.2c1.9 1 4 1.6 6.1 1.6 7 0 12.7-5.7 12.7-12.7S23 3 16 3zm0 23.2c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-4.1 1.3 1.3-4-.3-.4c-1.1-1.7-1.7-3.7-1.7-5.7C5.4 9.8 10.2 5 16 5s10.6 4.8 10.6 10.6S21.8 26.2 16 26.2zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1c-.3-.2-1.3-.5-2.5-1.6-.9-.8-1.5-1.8-1.7-2.1s0-.5.1-.6l.5-.6c.2-.2.2-.4.3-.6s0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.1-1.2 2.8 1.2 3.2 1.4 3.5c.2.2 2.4 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5s.3-1.4.2-1.5c-.1-.2-.3-.3-.6-.4z"/></svg>
  </a>`);
})();
