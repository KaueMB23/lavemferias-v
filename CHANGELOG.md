# Histórico de versões

Regra: **antes de cada atualização**, gravar a versão atual com `./salvar-versao.sh vX.Y.Z`
(cria uma cópia em `versoes/vX.Y.Z/`), adicionar a linha em `versoes/index.html`,
e só então fazer as mudanças. Depois, subir o número em `VERSAO` (`js/dados.js`) e anotar abaixo.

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
