let nivel = 0;
let pontos = 0;

const desafios = [
  {
    pergunta: "Complete a palavra: C__SA",
    resposta: "CASA"
  },
  {
    pergunta: "Qual a cor do sol?",
    resposta: "AMARELO"
  },
  {
    pergunta: "Qual animal faz 'au-au'?",
    resposta: "CACHORRO"
  },
  {
    pergunta: "Complete a palavra: B__LA",
    resposta: "BOLA"
  },
  {
    pergunta: "Qual o oposto de claro?",
    resposta: "ESCURO"
  },
  {
    pergunta: "Complete a palavra: G__TO",
    resposta: "GATO"
  },
  {
    pergunta: "O que a galinha bota?",
    resposta: "OVO"
  },
  {
    pergunta: "Complete a palavra: P__TO",
    resposta: "PATO"
  },
  {
    pergunta: "Qual o animal que faz 'miau'?",
    resposta: "GATO"
  },
  {
    pergunta: "O que usamos para comer a sopa?",
    resposta: "COLHER"
  },
  {
    pergunta: "Complete a palavra: M__C__",
    resposta: "MACACO"
  }
];

function iniciarJogo() {
  window.location.href = "jogo.html";
}

function carregarDesafio() {
  if (nivel < desafios.length) {
    document.getElementById("pergunta").innerText = desafios[nivel].pergunta;
    document.getElementById("resposta").value = "";
    document.getElementById("feedback").innerText = "";
    document.getElementById("resposta").style.display = "block";
    document.querySelector(".btn-principal-game").style.display = "block";
    document.getElementById("botoes-final-jogo").style.display = "none";
  } else {
    document.getElementById("pergunta").innerText = "🎉 Parabéns, você concluiu todos os desafios!";
    document.getElementById("feedback").innerText = "✅ Correto! Pontos: " + pontos;
    document.getElementById("resposta").style.display = "none";
    document.querySelector(".btn-principal-game").style.display = "none";
    document.getElementById("botoes-final-jogo").style.display = "flex";
  }
}

function verificarResposta() {
  let resposta = document.getElementById("resposta").value.trim().toUpperCase();
  let feedback = document.getElementById("feedback");
  let correta = desafios[nivel].resposta.toUpperCase();

  if (resposta === correta) {
    pontos += 10;
    feedback.innerText = "✅ Correto! Pontos: " + pontos;
    nivel++;
    setTimeout(carregarDesafio, 1500);
  } else {
    feedback.innerText = "❌ Resposta incorreta, tente de novo!";
  }
}

function reiniciarJogo() {
  nivel = 0;
  pontos = 0;
  carregarDesafio();
}

function cadastrar() {
  let nome = document.getElementById("nome").value;
  let email = document.getElementById("email").value;
  let senha = document.getElementById("senha").value;

  alert("Dados de cadastro:\nNome: " + nome + "\nE-mail: " + email);
  
  window.location.href = "menu.html"; 
}

function login(event) {
  event.preventDefault();
  let email = document.getElementById("emailLogin").value;
  let senha = document.getElementById("senhaLogin").value;

  alert("Tentativa de login com o e-mail: " + email);

  window.location.href = "menu.html";
}