const form = document.getElementById("form");
const elPeso = document.getElementById("peso");
const elAltura = document.getElementById("altura");
const aviso = document.getElementById("aviso");
const resultado = document.getElementById("resultado");
const elImc = document.getElementById("imc");
const elClassificacao = document.getElementById("classificacao");

// Faixas de classificação do IMC
const FAIXAS = [
  { max: 18.5, texto: "Abaixo do peso",      cor: "#3b82f6" },
  { max: 25,   texto: "Peso normal",         cor: "#22c55e" },
  { max: 30,   texto: "Sobrepeso",           cor: "#eab308" },
  { max: 35,   texto: "Obesidade grau I",    cor: "#f97316" },
  { max: 40,   texto: "Obesidade grau II",   cor: "#ef4444" },
  { max: Infinity, texto: "Obesidade grau III", cor: "#b91c1c" }
];

function classificar(imc) {
  return FAIXAS.find(f => imc < f.max);
}

function calcular(e) {
  e.preventDefault();
  aviso.textContent = "";

  const peso = parseFloat(elPeso.value.replace(",", "."));
  const altura = parseFloat(elAltura.value.replace(",", "."));

  if (isNaN(peso) || isNaN(altura)) {
    aviso.textContent = "⚠️ Preencha peso e altura com valores numéricos.";
    resultado.hidden = true;
    return;
  }
  if (peso <= 0 || altura <= 0) {
    aviso.textContent = "⚠️ Os valores devem ser maiores que zero.";
    resultado.hidden = true;
    return;
  }
  if (altura > 3) {
    aviso.textContent = "⚠️ Informe a altura em metros (ex: 1.75).";
    resultado.hidden = true;
    return;
  }
  if (peso > 600) {
    aviso.textContent = "⚠️ Verifique o peso informado.";
    resultado.hidden = true;
    return;
  }

  const imc = peso / (altura * altura);
  const faixa = classificar(imc);

  elImc.textContent = imc.toFixed(1).replace(".", ",");
  elClassificacao.textContent = faixa.texto;
  elClassificacao.style.color = faixa.cor;
  elClassificacao.style.background = faixa.cor + "22";
  elClassificacao.style.borderColor = faixa.cor + "66";

  resultado.hidden = false;
}

form.addEventListener("submit", calcular);
