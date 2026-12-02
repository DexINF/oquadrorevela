// Exploração interativa da página de vendas.
// x,y = posição do número (% da imagem); z = área do zoom [x0,y0,x1,y1] em %; trancado = só no e-book.
const QUADROS = [
 {nome: "O Casal Arnolfini", img: "arnolfini.jpg", w: 1170, h: 1600, leg: "O Casal Arnolfini · Jan van Eyck · 1434", pistas: [
  {x: 42, y: 7, z: [35, 2, 63, 20], t: "Uma vela acesa em pleno dia",
   d: "O lustre tem lugar para seis velas, mas só uma está acesa, e a cena acontece de dia, com luz entrando pela janela. Muitos estudiosos leem essa chama como um símbolo: a presença de Deus, ou a lembrança de alguém."},
  {x: 9, y: 53, z: [5, 50, 12, 56], t: "Laranjas na janela",
   d: "Parecem só frutas. Mas em Bruges, no século XV, laranjas vinham de longe e custavam caro. Deixá-las no parapeito era um jeito discreto de mostrar dinheiro."},
  {x: 40, y: 28, z: [37, 22, 46, 35], t: "As contas de âmbar na parede",
   d: "Ao lado do espelho pende um rosário de contas de âmbar, objeto de oração e, ao mesmo tempo, de luxo. Fé e riqueza na mesma parede."},
  {x: 50, y: 89, z: [35, 82, 62, 98], t: "O cachorrinho no meio do casal",
   d: "Um cão pequeno, de pelo cuidado, era bicho de gente rica. E na pintura da época o cachorro costuma simbolizar fidelidade, bem no centro de um retrato de casal."},
  {x: 6, y: 90, z: [0, 83, 16, 99], t: "Os tamancos largados no chão",
   d: "Os tamancos de madeira dele estão jogados no canto. Há quem veja aqui respeito, como quem pisa em chão sagrado. Também pode ser só um detalhe do dia a dia: o quadro não responde."},
  {x: 51, y: 29, z: [42, 23, 59, 36], t: "O espelho", trancado: true,
   d: "O que aparece dentro desse espelho é o segredo #1 do e-book. <a href='#oferta'>Ver no e-book →</a>"},
  {x: 50, y: 20, z: [40, 17, 61, 25], t: "A frase na parede", trancado: true,
   d: "O que o pintor escreveu aqui, e por que isso não é uma assinatura comum, está no segredo #1. <a href='#oferta'>Ver no e-book →</a>"}]},
 {nome: "As Meninas", img: "meninas.jpg", w: 1390, h: 1600, leg: "As Meninas · Diego Velázquez · 1656", pistas: [
  {x: 23, y: 54, z: [15, 48, 32, 62], t: "O pintor dentro do quadro",
   d: "Com o pincel e a paleta na mão, diante de uma tela enorme, está o próprio Velázquez. Ele olha pra fora, exatamente na sua direção."},
  {x: 26, y: 60, z: [20, 55, 31, 65], t: "A cruz vermelha no peito",
   d: "No peito dele há a cruz vermelha da Ordem de Santiago. Velázquez só virou cavaleiro em 1659, três anos depois de pintar o quadro: a cruz foi acrescentada mais tarde."},
  {x: 49, y: 69, z: [41, 62, 57, 76], t: "A princesa Margarida",
   d: "No centro, a infanta Margarida Teresa, de cerca de cinco anos, filha do rei. Tudo na sala gira em torno dela, servida por duas damas de companhia, as “meninas” do título."},
  {x: 58, y: 56, z: [53, 50, 64, 63], t: "O homem na porta",
   d: "Lá no fundo, parado na escada, aparece José Nieto Velázquez, camareiro da rainha. Ninguém sabe se ele está chegando ou saindo."},
  {x: 82, y: 67, z: [76, 60, 91, 75], t: "Mari Bárbola",
   d: "À direita, Mari Bárbola, uma anã nascida na Alemanha que vivia na corte espanhola. Velázquez a pinta encarando você, com a mesma seriedade dos nobres."},
  {x: 76, y: 92, z: [62, 83, 93, 99], t: "O cachorro que não se mexe",
   d: "Um mastim enorme cochila no chão. O menino ao lado, Nicolasito Pertusato, pisa nele, e o cachorro nem reage."},
  {x: 42, y: 56, z: [37, 50, 47, 62], t: "O espelho do fundo", trancado: true,
   d: "Quem aparece nesse espelho, e por que isso coloca você dentro da cena, é o segredo #3 do e-book. <a href='#oferta'>Ver no e-book →</a>"}]},
 {nome: "Os Embaixadores", img: "embaixadores.jpg", w: 1600, h: 1577, leg: "Os Embaixadores · Hans Holbein, o Jovem · 1533", pistas: [
  {x: 19, y: 53, z: [10, 47, 29, 59], t: "A idade na adaga",
   d: "Na bainha da adaga do homem da esquerda, Jean de Dinteville, está gravada a idade dele: 29 anos. Um detalhe minúsculo que funciona como certidão."},
  {x: 57, y: 27, z: [40, 14, 72, 36], t: "Os instrumentos do céu",
   d: "Na prateleira de cima, um globo celeste, relógios de sol e instrumentos de astronomia. É o conhecimento do céu, o que havia de mais avançado na época."},
  {x: 45, y: 59, z: [40, 53, 51, 65], t: "O globo da terra",
   d: "Na prateleira de baixo, um globo terrestre. Procurando bem, aparece marcada Polisy, a pequena cidade francesa onde ficava o castelo de Dinteville: o quadro ia ficar pendurado lá."},
  {x: 66, y: 58, z: [56, 52, 77, 66], t: "A corda arrebentada",
   d: "O alaúde parece perfeito, mas uma das cordas está arrebentada. Muitos leem isso como a discórdia da época, quando a Igreja estava se partindo."},
  {x: 62, y: 66, z: [53, 60, 71, 72], t: "O livro de hinos",
   d: "Aberto ao lado do alaúde, um livro de hinos com a tradução de Lutero, o líder da Reforma. Num quadro de dois católicos, é um recado sobre a briga religiosa."},
  {x: 3, y: 5, z: [0, 1, 4, 8], t: "O crucifixo escondido",
   d: "No canto de cima, à esquerda, quase sumindo atrás da cortina verde, um crucifixo. Só aparece pra quem olha as bordas."},
  {x: 45, y: 86, z: [20, 74, 72, 98], t: "A mancha no chão", trancado: true,
   d: "O que essa mancha torta realmente é, e como enxergá-la, é o segredo #13 do e-book. <a href='#oferta'>Ver no e-book →</a>"}]}
];

const quadro = document.querySelector(".ex-quadro"), caixa = document.getElementById("pontos"), lupa = document.getElementById("lupa");
const imgEl = document.getElementById("exImg"), abas = document.getElementById("abas"), area = document.createElement("div");
area.className = "marca-area"; quadro.appendChild(area);
let q = 0, atual = 0;

QUADROS.forEach((Q, i) => {
  const b = document.createElement("button"); b.textContent = Q.nome; b.onclick = () => abre(i); abas.appendChild(b);
});
document.getElementById("limpo").onclick = e => {
  const on = quadro.classList.toggle("limpo"); e.target.classList.toggle("on", on);
  e.target.textContent = on ? "Mostrar as pistas" : "Ver pintura sem marcações";
};

function abre(i) {
  q = i; const Q = QUADROS[q];
  abas.querySelectorAll("button").forEach((b, k) => b.classList.toggle("on", k === q));
  imgEl.src = Q.img; imgEl.alt = Q.leg; document.getElementById("exLeg").textContent = Q.leg;
  caixa.innerHTML = "";
  Q.pistas.forEach((p, k) => {
    const b = document.createElement("button");
    b.className = "ponto" + (p.trancado ? " trancado" : ""); b.textContent = k + 1;
    b.style.left = p.x + "%"; b.style.top = p.y + "%"; b.setAttribute("aria-label", "Pista " + (k + 1) + ": " + p.t);
    b.onclick = () => mostra(k); caixa.appendChild(b);
  });
  mostra(0);
}

function mostra(i) {
  const Q = QUADROS[q]; atual = (i + Q.pistas.length) % Q.pistas.length;
  const p = Q.pistas[atual], [x0, y0, x1, y1] = p.z, R = Q.w / Q.h;
  caixa.querySelectorAll(".ponto").forEach((b, k) => b.classList.toggle("ativo", k === atual));
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  let h = Math.max((x1 - x0) * R, y1 - y0), w = h / R;            // zoom quadrado em pixels reais
  if (w > 100) { w = 100; h = w * R; }
  if (h > 100) { h = 100; w = h / R; }
  const bx = Math.min(Math.max(cx - w / 2, 0), 100 - w), by = Math.min(Math.max(cy - h / 2, 0), 100 - h);
  lupa.style.backgroundImage = `url(${Q.img})`;
  lupa.style.backgroundSize = `${100 / w * 100}% ${100 / h * 100}%`;
  lupa.style.backgroundPosition = `${w >= 100 ? 0 : bx / (100 - w) * 100}% ${h >= 100 ? 0 : by / (100 - h) * 100}%`;
  lupa.classList.toggle("trancada", !!p.trancado);
  Object.assign(area.style, {left: bx + "%", top: by + "%", width: w + "%", height: h + "%"});
  document.getElementById("exNum").textContent = (p.trancado ? "SÓ NO E-BOOK · " : "") + "PISTA " + (atual + 1) + " DE " + Q.pistas.length;
  document.getElementById("exTit").textContent = p.t;
  document.getElementById("exTxt").innerHTML = p.d;
}

document.getElementById("ant").onclick = () => mostra(atual - 1);
document.getElementById("prox").onclick = () => mostra(atual + 1);
abre(0);
