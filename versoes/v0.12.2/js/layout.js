/* Topo, rodapé e botão flutuante, iguais em todas as páginas. */
(function () {
  const pagina = document.body.dataset.pagina || "";
  const menu = [
    ["destinos", "index.html#destinos", "Destinos", "🏝️"],
    ["hospedagens", "index.html#pousadas", "Hospedagens", "🏡"],
    ["sobre", "sobre.html", "Quem somos", "👋"],
  ];
  const zap = linkWhatsApp();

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

  // v0.10.0: nas páginas com foto grande no topo (início e destinos), o topo começa
  // transparente com a logo grande sobre a foto. Ao rolar, a faixa branca desce do alto
  // e a logo vai encolhendo até virar a logo redonda, acompanhando a rolagem (--p de 0 a 1).
  if (pagina === "inicio" || pagina === "destinos") {
    const corpo = document.body;
    corpo.classList.add("topo-sobre-foto");
    const aviso = document.querySelector(".aviso-prototipo");
    const semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)");
    let agendado = false;
    const atualizar = () => {
      agendado = false;
      const alturaAviso = aviso ? aviso.offsetHeight : 0;
      const y = window.scrollY;
      const distancia = window.innerWidth <= 860 ? 160 : 240; // quanto rolar até a transição terminar
      let p = Math.min(1, Math.max(0, y / distancia));
      if (semMovimento.matches) p = y > 20 ? 1 : 0; // quem prefere menos movimento: troca direta
      corpo.style.setProperty("--p", p.toFixed(3));
      corpo.style.setProperty("--topo-top", Math.max(0, alturaAviso - y) + "px");
      corpo.classList.toggle("rolou", p >= 1);
    };
    const pedir = () => { if (!agendado) { agendado = true; requestAnimationFrame(atualizar); } };
    atualizar();
    window.addEventListener("scroll", pedir, { passive: true });
    window.addEventListener("resize", pedir);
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
        <a class="logo logo-rodape" href="index.html" aria-label="Lá Vem Férias, página inicial"><img src="${LOGO_REDONDA}" alt="Lá Vem Férias" onerror="this.onerror=null;this.src='../../img/logo-redonda.webp'"></a>
        <p class="rodape-marca-titulo">Central de reservas &amp; gestão hoteleira</p>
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
      <p class="rodape-frase">Gestão estratégica que transforma ocupação em lucro.</p>
      <p class="aviso-rodape">Protótipo: preços, avaliações e fotos são exemplos provisórios.</p>
      <p class="copy">© ${new Date().getFullYear()} Lá Vem Férias · ${VERSAO} · <a href="versoes/">versões anteriores</a></p>
    </div>
  </footer>
  <a class="zap-flutuante" target="_blank" rel="noopener" href="${zap}" aria-label="Falar no WhatsApp">
    <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true"><path fill="#fff" d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.4.7 4.7 1.9 6.7L3 29l6.9-2.2c1.9 1 4 1.6 6.1 1.6 7 0 12.7-5.7 12.7-12.7S23 3 16 3zm0 23.2c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-4.1 1.3 1.3-4-.3-.4c-1.1-1.7-1.7-3.7-1.7-5.7C5.4 9.8 10.2 5 16 5s10.6 4.8 10.6 10.6S21.8 26.2 16 26.2zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1c-.3-.2-1.3-.5-2.5-1.6-.9-.8-1.5-1.8-1.7-2.1s0-.5.1-.6l.5-.6c.2-.2.2-.4.3-.6s0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.1-1.2 2.8 1.2 3.2 1.4 3.5c.2.2 2.4 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5s.3-1.4.2-1.5c-.1-.2-.3-.3-.6-.4z"/></svg>
  </a>`);
})();
