let amor = 0;

const falasBoas = [
  "Aii que carinho bom 🥰",
  "Te amo, humana 💖",
  "Capivara feliz!! 🦫✨",
  "Mais carinho por favor 😍"
];

const falasRuins = [
  "Ei!! 😠",
  "Isso não foi legal 😤",
  "Capivara magoada 💔"
];

function atualizar() {
  document.getElementById("amor").innerText = amor;
}

function carinho() {
  amor++;
  falar(falasBoas);
}

function comida() {
  amor += 2;
  document.getElementById("capivara").innerText = "🦫🍉";
  falar(["NHAC! AMEI 🍉💖"]);
  setTimeout(() => {
    document.getElementById("capivara").innerText = "🦫";
  }, 800);
}

function zoar() {
  amor--;
  falar(falasRuins);
}

function falar(lista) {
  const frase = lista[Math.floor(Math.random() * lista.length)];
  document.getElementById("fala").innerText = frase;
  atualizar();
}
