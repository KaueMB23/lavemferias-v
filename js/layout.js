/* Topo, rodapé e botão flutuante, iguais em todas as páginas. */
(function () {
  const pagina = document.body.dataset.pagina || "";
  const menu = [
    ["destinos", "index.html#destinos", "Destinos"],
    ["hospedagens", "index.html#pousadas", "Hospedagens"],
    ["sobre", "sobre.html", "Quem somos"],
  ];
  const zap = linkWhatsApp();

  document.body.insertAdjacentHTML("afterbegin", `
  <div class="aviso-prototipo">Protótipo: preços, avaliações e fotos são exemplos provisórios.</div>
  <header class="topo">
    <div class="menu" id="menuTopo">
      <nav class="menu-esq" aria-label="Menu principal">
        ${menu.map(([id, href, nome]) => `<a href="${href}"${id === pagina ? ' aria-current="page"' : ""}>${nome}</a>`).join("")}
      </nav>
      <nav class="menu-dir" aria-label="Contato">
        <a class="btn-zap-mini" href="${zap}" target="_blank" rel="noopener">WhatsApp</a>
        <a class="btn-gestao${pagina === "parceiro" ? " ativo" : ""}" href="parceiro.html">Conheça nossa gestão ↗</a>
      </nav>
    </div>
    <a class="logo" href="index.html" aria-label="Lá Vem Férias, página inicial"><img class="logo-redonda" src="${LOGO_REDONDA}" alt=""><img class="logo-img" src="${LOGO}" alt="Lá Vem Férias" onerror="this.remove()"><span class="logo-texto">Lá Vem <span>Férias</span></span></a>
    <button type="button" class="menu-btn" id="menuBtn" aria-label="Abrir menu" aria-expanded="false" aria-controls="menuTopo">☰</button>
  </header>`);

  // v0.8.0: nas páginas com foto grande no topo (início e destinos), o topo fica
  // transparente com a logo grande sobre a foto, e vira uma faixa branca ao rolar.
  if (pagina === "inicio" || pagina === "destinos") {
    document.body.classList.add("topo-sobre-foto");
    const aviso = document.querySelector(".aviso-prototipo");
    const atualizar = () => {
      const alturaAviso = aviso ? aviso.offsetHeight : 0;
      document.body.style.setProperty("--altura-aviso", alturaAviso + "px");
      document.body.classList.toggle("rolou", window.scrollY > alturaAviso + 10);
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
    <div>
      <a class="logo" href="index.html">Lá Vem <span>Férias</span></a>
      <p>Central de reservas de pousadas.</p>
    </div>
    <div>
      <p><a href="destino.html?id=${DESTINOS[0].id}">Destinos</a> · <a href="sobre.html">Quem somos</a></p>
      <p><strong>Para hospedagens:</strong> <a href="parceiro.html">Seja um parceiro</a></p>
      <p><a id="zapRodape" target="_blank" rel="noopener" href="${zap}">WhatsApp (73) 99922-2098</a></p>
      <p><a target="_blank" rel="noopener" href="${INSTAGRAM}">Instagram @lavemferias</a></p>
    </div>
    <p class="copy">© ${new Date().getFullYear()} Lá Vem Férias · ${VERSAO} · <a href="versoes/">versões anteriores</a></p>
  </footer>
  <a class="zap-flutuante" target="_blank" rel="noopener" href="${zap}" aria-label="Falar no WhatsApp">
    <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true"><path fill="#fff" d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.4.7 4.7 1.9 6.7L3 29l6.9-2.2c1.9 1 4 1.6 6.1 1.6 7 0 12.7-5.7 12.7-12.7S23 3 16 3zm0 23.2c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-4.1 1.3 1.3-4-.3-.4c-1.1-1.7-1.7-3.7-1.7-5.7C5.4 9.8 10.2 5 16 5s10.6 4.8 10.6 10.6S21.8 26.2 16 26.2zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1c-.3-.2-1.3-.5-2.5-1.6-.9-.8-1.5-1.8-1.7-2.1s0-.5.1-.6l.5-.6c.2-.2.2-.4.3-.6s0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.1-1.2 2.8 1.2 3.2 1.4 3.5c.2.2 2.4 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5s.3-1.4.2-1.5c-.1-.2-.3-.3-.6-.4z"/></svg>
  </a>`);
})();
