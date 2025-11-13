const aranha = document.getElementById("aranha");

function piscar() {
    aranha.style.opacity = aranha.style.opacity === "0" ? "1" : "0";

    const intervalo = Math.random() * 20 + 20;

    setTimeout(piscar, intervalo);
}

window.onload = piscar;

//botão fechar

const fechar = document.getElementById('fechar');

let velX = (Math.random() * 40) + 70;
let velY = (Math.random() * 40) + 70;

let posX = Math.random() * (window.innerWidth - fechar.offsetWidth);
let posY = Math.random() * (window.innerHeight - fechar.offsetHeight);

function animar() {
    const larguraJanela = window.innerWidth;
    const alturaJanela = window.innerHeight;
    const tamanho = fechar.offsetWidth;

    posX += velX;
    posY += velY;

    if (posX <= 0 || posX + tamanho >= larguraJanela) velX *= -1;
    if (posY <= 0 || posY + tamanho >= alturaJanela) velY *= -1;

    fechar.style.left = `${posX}px`;
    fechar.style.top = `${posY}px`;

    requestAnimationFrame(animar);
}

fechar.style.position = 'absolute';
fechar.style.left = `${posX}px`;
fechar.style.top = `${posY}px`;

animar();

const musica = document.getElementById('musica');

    // Função para iniciar o áudio após a primeira interação
    function iniciarMusica() {
      musica.play()
        .then(() => {
          console.log("Música começou a tocar!");
        })
        .catch((err) => {
          console.log("Erro ao tentar tocar:", err);
        });

      // Remove o evento depois de ativar uma vez
      document.removeEventListener('click', iniciarMusica);
    }

    // O navegador só permite tocar após interação do usuário
    document.addEventListener('click', iniciarMusica);