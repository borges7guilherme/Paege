/* =========================================================
   PEAGE CARBON X1 – script.js
   Índice: 0 Configuração | 1 Dados | 2 Menu | 3 Troca de produto
   4 Cores | 5 Tecnologia | 6 Galeria | 7 Janela | 8 Vídeos | 9 Extras
   ========================================================= */

/* ---------- 0. CONFIGURAÇÃO ----------
   Endereço do Instagram. O nome de usuário @peage foi informado pelo grupo, mas o link
   ainda não foi confirmado. Confirme (ou troque) o endereço aqui. Deixe "" para desativar o botão. */
const linkInstagram = "https://www.instagram.com/peage/";

// Duração da troca de tênis em milissegundos. O valor vem do CSS (--tempo-troca),
// então existe um único lugar para ajustar a velocidade da animação.
function lerDuracaoTroca() {
  const texto = getComputedStyle(document.documentElement).getPropertyValue("--tempo-troca").trim(); // ex.: "0.55s"
  const numero = parseFloat(texto);
  if (isNaN(numero)) return 550;                        // valor de segurança
  return texto.endsWith("ms") ? numero : numero * 1000;  // converte segundos em milissegundos
}
const duracaoTroca = lerDuracaoTroca();

/* ---------- 1. DADOS ----------
   Cada cor é um objeto simples. Para criar uma versão nova, copie um bloco,
   troque os dados e coloque as fotos em assets/imagens/produtos/NOME-DA-COR/. */
function pastaProduto(id) { return "assets/imagens/produtos/" + id + "/"; }

// Foto de produto: arquivo grande (para ampliar) e miniatura (arquivo-mini.webp)
function fotoProduto(id, arquivo, legenda) {
  return { src: pastaProduto(id) + arquivo + ".webp", mini: pastaProduto(id) + arquivo + "-mini.webp", legenda: legenda };
}
// Foto de campanha da mesma versão do tênis
function fotoCampanha(arquivo, legenda) {
  const base = "assets/imagens/campanha/" + arquivo;
  return { src: base + ".webp", mini: base + "-mini.webp", legenda: legenda };
}

const cores = [
  {
    id: "stealth", nome: "Stealth",
    frase: "Presença discreta, foco total.",
    preco: 469.99, precoBlackFriday: 412.99, // em reais: preço normal e preço da Black Friday
    corTenis: "#111111", corDetalhe: "#c8ff00",
    alt: "PEAGE CARBON X1 na versão Stealth, em preto e branco com detalhe verde-lima",
    materiais: [
      { parte: "Cabedal", nome: "Preto", hex: "#111111" },
      { parte: "Contraforte", nome: "Grafite", hex: "#4a4d52" },
      { parte: "Entressola", nome: "Branca", hex: "#f2f2f2" },
      { parte: "Detalhes", nome: "Prata e verde-lima", hex: "#c8ff00" }
    ],
   fotos: [
    fotoProduto("stealth", "perspectiva", "Vista em perspectiva"),
    fotoProduto("stealth", "lateral", "Vista lateral"),
    fotoProduto("stealth", "traseira-detalhe", "Contraforte e logotipo"),
    fotoCampanha("atleta-amarrando-tenis", "Em uso, antes da corrida")
],
    paleta: { "cor-principal": "#c8ff00", "cor-secundaria": "#a4d600", "cor-fundo": "#0f1012", "cor-fundo-2": "#18191c", "cor-claro": "#ecedec", "cor-botao-texto": "#101010", "cor-faixa": "#c8ff00" }
  },
  {
    id: "storm-volt", nome: "Storm Volt",
    frase: "Energia, movimento e engenharia.",
    preco: 469.99, precoBlackFriday: 412.99,
    corTenis: "#5d6066", corDetalhe: "#c8ff00",
    alt: "PEAGE CARBON X1 na versão Storm Volt, em cinza grafite com detalhe verde-lima",
    materiais: [
      { parte: "Cabedal", nome: "Cinza", hex: "#8a8d93" },
      { parte: "Contraforte", nome: "Grafite", hex: "#4a4d52" },
      { parte: "Entressola", nome: "Branco gelo", hex: "#f4f6f7" },
      { parte: "Detalhes", nome: "Verde-lima", hex: "#c8ff00" }
    ],
    fotos: [
      fotoProduto("storm-volt", "perspectiva", "Vista em perspectiva"),
      fotoProduto("storm-volt", "lateral", "Vista lateral"),
      fotoProduto("storm-volt", "traseira", "Vista traseira"),
      fotoCampanha("pessoa-usando", "Em uso")
    ],
    paleta: { "cor-principal": "#c8ff00", "cor-secundaria": "#a4d600", "cor-fundo": "#14161a", "cor-fundo-2": "#1f2227", "cor-claro": "#e3e5e7", "cor-botao-texto": "#101010", "cor-faixa": "#c8ff00" }
  },
  {
    id: "midnight-cobalt", nome: "Midnight Cobalt",
    frase: "Profundidade, inovação e performance.",
    preco: 469.99, precoBlackFriday: 412.99,
    corTenis: "#16244f", corDetalhe: "#3d7bff",
    alt: "PEAGE CARBON X1 na versão Midnight Cobalt, em azul-marinho com detalhes azul cobalto",
    materiais: [
      { parte: "Cabedal", nome: "Azul-marinho profundo", hex: "#16244f" },
      { parte: "Contraforte", nome: "Grafite", hex: "#3b3e44" },
      { parte: "Entressola", nome: "Branca", hex: "#f2f2f2" },
      { parte: "Detalhes", nome: "Azul-cobalto metálico", hex: "#3d7bff" }
    ],
    fotos: [
      fotoProduto("midnight-cobalt", "perspectiva", "Vista em perspectiva"),
      fotoProduto("midnight-cobalt", "lateral", "Vista lateral"),
      fotoProduto("midnight-cobalt", "traseira", "Vista traseira"),
      fotoCampanha("atleta-calcadao-rio", "Em uso, à beira-mar")
    ],
    paleta: { "cor-principal": "#3d7bff", "cor-secundaria": "#2a5fd8", "cor-fundo": "#070d1f", "cor-fundo-2": "#0f1a38", "cor-claro": "#e6ebf5", "cor-botao-texto": "#0a1020", "cor-faixa": "#3d7bff" }
  },
  {
    id: "carbon-crimson", nome: "Carbon Crimson",
    frase: "Intensidade, competição e potência.",
    preco: 469.99, precoBlackFriday: 412.99,
    corTenis: "#0c0c0e", corDetalhe: "#e5202f",
    alt: "PEAGE CARBON X1 na versão Carbon Crimson, em preto com detalhes vermelhos",
    materiais: [
      { parte: "Cabedal", nome: "Preto", hex: "#111111" },
      { parte: "Contraforte", nome: "Grafite", hex: "#4a4d52" },
      { parte: "Entressola", nome: "Branca", hex: "#f2f2f2" },
      { parte: "Detalhes", nome: "Vermelho-crimson", hex: "#e5202f" }
    ],
    fotos: [
    fotoProduto("carbon-crimson", "perspectiva", "Vista em perspectiva"),
    fotoProduto("carbon-crimson", "lateral", "Vista lateral"),
    fotoProduto("carbon-crimson", "traseira", "Vista traseira"),
    fotoCampanha("pessoa-usando-vermelho", "Em uso")
],
    paleta: { "cor-principal": "#e5202f", "cor-secundaria": "#b8141f", "cor-fundo": "#0b0a0d", "cor-fundo-2": "#1a1215", "cor-claro": "#efeceb", "cor-botao-texto": "#ffffff", "cor-faixa": "#e5202f" }
  },
  {
    id: "titanium-white", nome: "Titanium White",
    frase: "Minimalismo, precisão e sofisticação.",
    preco: 479.99, precoBlackFriday: 421.99,
    corTenis: "#e8e8eb", corDetalhe: "#c9ced6",
    alt: "PEAGE CARBON X1 na versão Titanium White, em branco e cinza claro com acabamento em titânio",
    materiais: [
      { parte: "Cabedal", nome: "Branco-pérola", hex: "#ececee" },
      { parte: "Contraforte", nome: "Cinza", hex: "#8b8f96" },
      { parte: "Entressola", nome: "Branca", hex: "#ffffff" },
      { parte: "Detalhes", nome: "Titânio e solado cinza-claro", hex: "#c9ced6" }
    ],
    fotos: [
    fotoProduto("titanium-white", "perspectiva", "Vista em perspectiva"),
    fotoProduto("titanium-white", "lateral", "Vista lateral"),
    fotoProduto("titanium-white", "traseira", "Vista traseira"),
    fotoCampanha("atleta-corredora-branco", "Em uso, na escadaria")
],
    paleta: { "cor-principal": "#c9ced6", "cor-secundaria": "#a2a9b4", "cor-fundo": "#101215", "cor-fundo-2": "#1b1e23", "cor-claro": "#c8ccd2", "cor-botao-texto": "#101010", "cor-faixa": "#8d96a3" }
  }
];

// Pontos da seção de tecnologia. x e y: posição do ponto na foto (em %).
// lx e ly: posição do rótulo que fica ao redor do tênis (em %).
const pontosTecnicos = [
  { nome: "Cabedal respirável", titulo: "AeroWeave", texto: "Malha vazada que deixa o ar circular pelo pé.", x: 51, y: 55, lx: 22, ly: 40 },
  { nome: "Sistema de ajuste", titulo: "Cadarços", texto: "Cadarços que acompanham o formato do pé e mantêm o tênis firme.", x: 56, y: 35, lx: 50, ly: 10 },
  { nome: "Contraforte", titulo: "Calcanhar", texto: "Estrutura firme na parte de trás, com o símbolo PEAGE em destaque.", x: 85, y: 36, lx: 86, ly: 12 },
  { nome: "Espuma da entressola", titulo: "P-Flow", texto: "Entressola alta e curva, desenhada para amortecer e acompanhar a passada.", x: 38, y: 79, lx: 20, ly: 93 },
  { nome: "Placa de carbono", titulo: "Carbon Core", texto: "A placa de carbono aparece na janela da entressola.", x: 67, y: 78, lx: 78, ly: 94 },
  { nome: "Solado", titulo: "Solado", texto: "Solado com sulcos, pensado para o contato com o asfalto.", x: 30, y: 83, lx: 10, ly: 72 }
];

/* ---------- 2. MENU ---------- */
const botaoMenu = document.getElementById("botaoMenu");
const menu = document.getElementById("menuPrincipal");

function abrirFecharMenu(abrir) {
  menu.classList.toggle("aberto", abrir);
  botaoMenu.setAttribute("aria-expanded", abrir);
  botaoMenu.setAttribute("aria-label", abrir ? "Fechar menu" : "Abrir menu");
}
botaoMenu.addEventListener("click", function () { abrirFecharMenu(!menu.classList.contains("aberto")); });
menu.addEventListener("click", function (evento) { if (evento.target.closest("a")) abrirFecharMenu(false); });
document.addEventListener("keydown", function (evento) { if (evento.key === "Escape") abrirFecharMenu(false); });

// Marca no menu a seção que está na tela
function destacarMenu() {
  const links = document.querySelectorAll(".menu ul a");
  const observador = new IntersectionObserver(function (itens) {
    itens.forEach(function (item) {
      if (!item.isIntersecting) return;
      links.forEach(function (link) {
        link.setAttribute("aria-current", link.getAttribute("href") === "#" + item.target.id);
      });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  links.forEach(function (link) {
    const secao = document.querySelector(link.getAttribute("href"));
    if (secao) observador.observe(secao);
  });
}

/* ---------- 3. TROCA DE PRODUTO (animação) ----------
   O palco guarda uma <img class="camada">. Na troca, criamos uma nova camada
   que ENTRA (opacidade + deslocamento + escala) e a antiga SAI. */
const cacheImagens = {};

// Carrega e decodifica a imagem antes de usar, para não piscar
function carregarImagem(src) {
  if (!cacheImagens[src]) {
    const img = new Image();
    img.src = src;
    cacheImagens[src] = (img.decode ? img.decode() : Promise.resolve()).catch(function () {});
  }
  return cacheImagens[src];
}

function trocarProduto(palco, src, alt) {
  const atual = palco.querySelector(".camada:not(.saindo)");
  if (atual && atual.getAttribute("src") === src) return;

  // Clique rápido: remove na hora a camada que ainda estava saindo
  palco.querySelectorAll(".camada.saindo").forEach(function (camada) { camada.remove(); });

  const nova = document.createElement("img");
  nova.className = "camada entrando";
  nova.src = src;
  nova.alt = alt;
  nova.decoding = "async";
  palco.appendChild(nova);

  if (atual) {
    atual.classList.add("saindo");
    setTimeout(function () { atual.remove(); }, duracaoTroca + 60);
  }
  // Dois frames depois, a camada nova perde a classe "entrando" e a transição CSS acontece
  requestAnimationFrame(function () {
    requestAnimationFrame(function () { nova.classList.remove("entrando"); });
  });
}

// Troca um texto com um pequeno fade.
// O temporizador de cada elemento fica guardado: se o visitante clicar em outra cor
// antes do fade terminar, o pedido anterior é cancelado e vale sempre o último clique.
const temporizadoresTexto = new WeakMap();

function atualizarTexto(elemento, texto) {
  if (!elemento) return;
  clearTimeout(temporizadoresTexto.get(elemento));
  if (elemento.textContent === texto) {
    elemento.classList.remove("apagando");   // o texto já é esse: só desfaz um fade pendente
    return;
  }
  elemento.classList.add("troca-texto", "apagando");
  temporizadoresTexto.set(elemento, setTimeout(function () {
    elemento.textContent = texto;
    elemento.classList.remove("apagando");
  }, 180));
}

/* ---------- 4. CORES ---------- */
const raiz = document.documentElement;
let corAtual = null;       // versão selecionada (definida em aplicarCor)
let numeroDaTroca = 0; // protege contra cliques rápidos

// Pinta a bolinha: cor do tênis por dentro e cor de destaque no contorno
function pintarAmostra(elemento, cor) {
  elemento.style.setProperty("--tenis", cor.corTenis);
  elemento.style.setProperty("--detalhe", cor.corDetalhe);
}

function criarAmostra(cor) {
  const botao = document.createElement("button");
  botao.type = "button";
  botao.className = "amostra";
  pintarAmostra(botao, cor);
  botao.dataset.cor = cor.id;
  botao.setAttribute("aria-label", "Cor " + cor.nome);
  botao.setAttribute("aria-pressed", "false");
  botao.title = cor.nome;
  return botao;
}

function montarSeletores() {
  // Amostras redondas (hero e preços)
  document.querySelectorAll(".seletor-amostras").forEach(function (area) {
    cores.forEach(function (cor) { area.appendChild(criarAmostra(cor)); });
  });
  // Lista da seção Cores (miniatura + nome + frase)
  const lista = document.getElementById("listaCores");
  cores.forEach(function (cor) {
    const linha = document.createElement("button");
    linha.type = "button";
    linha.className = "cores-linha";
    linha.dataset.cor = cor.id;
    linha.setAttribute("aria-pressed", "false");
    linha.innerHTML = '<img src="' + pastaProduto(cor.id) + 'miniatura.webp" alt="" loading="lazy"><div><span>' + cor.nome + "</span><small>" + cor.frase + "</small></div>";
    // Bolinha decorativa no fim da linha. É um <span>, e não um <button>, porque a
    // linha inteira já é o botão (botão dentro de botão é HTML inválido).
    const amostra = document.createElement("span");
    amostra.className = "amostra";
    amostra.setAttribute("aria-hidden", "true");
    pintarAmostra(amostra, cor);
    linha.appendChild(amostra);
    lista.appendChild(linha);
  });
}

function mostrarMateriais(cor) {
  const lista = document.getElementById("corMateriais");
  lista.innerHTML = "";
  cor.materiais.forEach(function (m) {
    const item = document.createElement("li");
    item.style.setProperty("--material", m.hex);
    item.innerHTML = "<div><strong>" + m.parte + "</strong>" + m.nome + "</div>";
    lista.appendChild(item);
  });
}

function formatarReais(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function atualizarPreco(cor) {
  const economia = cor.preco - cor.precoBlackFriday;
  const porcentagem = Math.round((economia / cor.preco) * 100);
  document.getElementById("precoDe").textContent = formatarReais(cor.preco);
  atualizarTexto(document.getElementById("precoPor"), formatarReais(cor.precoBlackFriday));
  document.getElementById("precoEconomia").textContent = "Você economiza " + formatarReais(economia) + " (" + porcentagem + "%)";
}

// Função principal: aplica a cor escolhida em todo o site, tudo ao mesmo tempo
async function aplicarCor(id) {
  const cor = cores.find(function (c) { return c.id === id; });
  if (!cor || cor === corAtual) return;
  const numero = ++numeroDaTroca;

  await carregarImagem(pastaProduto(cor.id) + "principal.webp");  // espera a foto (se já foi pré-carregada, é imediato)
  if (numero !== numeroDaTroca) return;                             // houve outro clique enquanto carregava

  corAtual = cor;
  const principal = pastaProduto(cor.id) + "principal.webp";

  // 1) Paleta: o CSS faz a transição suave das variáveis
  Object.keys(cor.paleta).forEach(function (nome) { raiz.style.setProperty("--" + nome, cor.paleta[nome]); });
  document.querySelector('meta[name="theme-color"]').setAttribute("content", cor.paleta["cor-fundo"]);

  // 2) Fotografias do produto (hero, tecnologia, cores e preços)
  ["heroPalco", "corPalco", "precoPalco"].forEach(function (palco) {
    trocarProduto(document.getElementById(palco), principal, cor.alt);
  });
  // Na tecnologia a foto recebe pontos numerados por cima, e o texto alternativo avisa isso
  trocarProduto(document.getElementById("tecPalco"), principal,
    "Vista lateral do PEAGE CARBON X1 " + cor.nome + ", com pontos numerados indicando as principais estruturas");

  // 3) Textos
  document.querySelectorAll(".nome-cor-atual").forEach(function (el) { atualizarTexto(el, cor.nome); });
  atualizarTexto(document.getElementById("corNome"), cor.nome);
  atualizarTexto(document.getElementById("corMarca"), cor.nome);
  atualizarTexto(document.getElementById("corFrase"), cor.frase);
  mostrarMateriais(cor);
  atualizarPreco(cor);

  // 4) Botões selecionados (a bolinha dentro da linha acompanha a linha, via CSS)
  document.querySelectorAll("[data-cor]").forEach(function (botao) {
    botao.setAttribute("aria-pressed", botao.dataset.cor === id);
  });

  // 5) Galeria da cor
  montarGaleria();
}

// Um único "ouvinte" cobre todos os botões de cor da página
document.addEventListener("click", function (evento) {
  const botao = evento.target.closest("[data-cor]");
  if (botao) aplicarCor(botao.dataset.cor);
});

// Pré-carrega as cinco fotos principais (e as miniaturas das linhas)
function precarregarImagens() {
  cores.forEach(function (cor) {
    carregarImagem(pastaProduto(cor.id) + "principal.webp");
    (new Image()).src = pastaProduto(cor.id) + "miniatura.webp";
  });
}

/* ---------- 5. TECNOLOGIA ---------- */
function montarTecnologia() {
  const palco = document.getElementById("tecPalco");
  const linhas = document.getElementById("tecLinhas");
  const lista = document.getElementById("tecLista");

  pontosTecnicos.forEach(function (p, i) {
    linhas.innerHTML += '<line x1="' + p.x + '" y1="' + p.y + '" x2="' + p.lx + '" y2="' + p.ly + '"></line>';

    const rotulo = document.createElement("span");
    rotulo.className = "tec-rotulo";
    rotulo.style.left = p.lx + "%";
    rotulo.style.top = p.ly + "%";
    rotulo.textContent = p.titulo;
    palco.appendChild(rotulo);

    const ponto = document.createElement("button");
    ponto.type = "button";
    ponto.className = "ponto";
    ponto.style.left = p.x + "%";
    ponto.style.top = p.y + "%";
    ponto.textContent = i + 1;
    ponto.setAttribute("aria-label", p.nome);
    palco.appendChild(ponto);

    const item = document.createElement("li");
    item.innerHTML = "<h3>" + p.nome + "</h3><p>" + p.texto + "</p>";
    lista.appendChild(item);

    [ponto, item].forEach(function (el) {
      el.addEventListener("mouseenter", function () { destacarPonto(i); });
      el.addEventListener("mouseleave", function () { destacarPonto(-1); });
    });
    ponto.addEventListener("focus", function () { destacarPonto(i); });
    ponto.addEventListener("blur", function () { destacarPonto(-1); });
    ponto.addEventListener("click", function () { item.scrollIntoView({ behavior: "smooth", block: "center" }); });
  });
}

function destacarPonto(indice) {
  document.querySelectorAll(".ponto").forEach(function (el, i) { el.classList.toggle("ativo", i === indice); });
  document.querySelectorAll(".tec-lista li").forEach(function (el, i) { el.classList.toggle("ativo", i === indice); });
}

/* ---------- 6. GALERIA (carrossel) ---------- */
const galeriaPalco = document.getElementById("galeriaPalco");
const galeriaLegenda = document.getElementById("galeriaLegenda");
const galeriaMiniaturas = document.getElementById("galeriaMiniaturas");
let fotoAtual = 0;

// Monta miniaturas quando a versão muda (só aparecem fotos da versão escolhida)
function montarGaleria() {
  galeriaMiniaturas.innerHTML = "";
  document.getElementById("galeriaCarrossel").classList.toggle("uma-foto", corAtual.fotos.length === 1);
  corAtual.fotos.forEach(function (foto, i) {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.setAttribute("aria-label", foto.legenda);
    botao.innerHTML = '<img src="' + foto.mini + '" alt="" loading="lazy" width="420" height="280">';
    botao.addEventListener("click", function () { mostrarFoto(i); });
    galeriaMiniaturas.appendChild(botao);
  });
  fotoAtual = 0;
  mostrarFoto(0);
}

function mostrarFoto(indice) {
  if (!corAtual) return;   // a primeira versão ainda não foi aplicada
  const fotos = corAtual.fotos;
  fotoAtual = (indice + fotos.length) % fotos.length;
  const foto = fotos[fotoAtual];
  trocarProduto(galeriaPalco, foto.src, corAtual.nome + ": " + foto.legenda.toLowerCase());
  galeriaLegenda.textContent = fotos.length > 1 ? foto.legenda + " (" + (fotoAtual + 1) + " de " + fotos.length + ")" : foto.legenda;
  galeriaMiniaturas.querySelectorAll("button").forEach(function (b, i) { b.setAttribute("aria-current", i === fotoAtual); });
  // pré-carrega a próxima para a navegação ser imediata
  (new Image()).src = fotos[(fotoAtual + 1) % fotos.length].src;
}

document.getElementById("galeriaAnterior").addEventListener("click", function () { mostrarFoto(fotoAtual - 1); });
document.getElementById("galeriaProximo").addEventListener("click", function () { mostrarFoto(fotoAtual + 1); });
document.getElementById("galeriaCarrossel").addEventListener("keydown", function (evento) {
  if (evento.key === "ArrowLeft") mostrarFoto(fotoAtual - 1);
  if (evento.key === "ArrowRight") mostrarFoto(fotoAtual + 1);
});

/* ---------- 7. JANELA DE AMPLIAÇÃO ---------- */
const modal = document.getElementById("modalFoto");
const modalImagem = document.getElementById("modalImagem");

function abrirModal() {
  if (!corAtual) return;
  const foto = corAtual.fotos[fotoAtual];
  modalImagem.src = foto.src;   // foto original, em alta resolução
  modalImagem.alt = corAtual.nome + ": " + foto.legenda.toLowerCase();
  document.getElementById("modalLegenda").textContent = foto.legenda;
  if (!modal.open) modal.showModal();
}
document.getElementById("galeriaAbrir").addEventListener("click", abrirModal);
document.getElementById("modalFechar").addEventListener("click", function () { modal.close(); });
modal.addEventListener("click", function (evento) { if (evento.target === modal) modal.close(); });
modal.addEventListener("keydown", function (evento) {
  if (evento.key === "ArrowLeft") { mostrarFoto(fotoAtual - 1); abrirModal(); }
  if (evento.key === "ArrowRight") { mostrarFoto(fotoAtual + 1); abrirModal(); }
});

/* ---------- 8. VÍDEOS ---------- */
const videos = document.querySelectorAll("video");

// Só um vídeo toca por vez
videos.forEach(function (video) {
  video.addEventListener("play", function () {
    videos.forEach(function (outro) { if (outro !== video) outro.pause(); });
  });
});

// Capa do segundo filme: some ao começar e o botão inicia a reprodução (sempre sem iniciar sozinho)
const cinemaMoldura = document.getElementById("cinemaMoldura");
const cinemaVideo = cinemaMoldura.querySelector("video");
cinemaVideo.addEventListener("play", function () { cinemaMoldura.classList.add("iniciado"); });
document.getElementById("cinemaPlay").addEventListener("click", function () { cinemaVideo.play(); });

/* ---------- 9. EXTRAS ---------- */
const cabecalho = document.getElementById("cabecalho");
const voltarTopo = document.getElementById("voltarTopo");

window.addEventListener("scroll", function () {
  cabecalho.classList.toggle("rolou", window.scrollY > 40);
  voltarTopo.hidden = window.scrollY < 700;
});
voltarTopo.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

// Entrada suave de fotos e do celular
const observadorEntrada = new IntersectionObserver(function (itens) {
  itens.forEach(function (item) {
    if (item.isIntersecting) { item.target.classList.add("visivel"); observadorEntrada.unobserve(item.target); }
  });
}, { threshold: 0.15 });
document.querySelectorAll(".revelar").forEach(function (el) { observadorEntrada.observe(el); });

// Botão do Instagram usa o endereço configurado no topo do arquivo
const botaoInstagram = document.getElementById("linkInstagram");
if (linkInstagram) {
  botaoInstagram.href = linkInstagram;
} else {
  botaoInstagram.setAttribute("aria-disabled", "true");
  botaoInstagram.removeAttribute("target");
}

/* ---------- INÍCIO ---------- */
montarSeletores();
montarTecnologia();
aplicarCor("stealth");        // a primeira cor já preenche textos, preço, materiais e galeria
destacarMenu();

// Pré-carrega as outras versões só depois que a página terminou de carregar,
// para não competir com a foto do hero (a primeira coisa que o visitante vê)
if (document.readyState === "complete") precarregarImagens();
else window.addEventListener("load", precarregarImagens);