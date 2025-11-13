const circle = document.querySelector('.circle');
const cores = [
    '#000000', '#330707', '#BA1506', '#B34700', '#AD8E00', '#7CAD00',
    '#369900', '#00960F', '#00944F', '#009485', '#004F94', '#001694',
    '#001787', '#370076', '#740094', '#94008F', '#A30075', '#A30047',
    '#A3001E', '#A30008', '#7D0000', '#000000'
];

let indice = 0;
let posX = Math.random() * (window.innerWidth - circle.offsetWidth);
let posY = Math.random() * (window.innerHeight - circle.offsetHeight);

// Velocidade em pixels por frame
let velX = (Math.random() * 40) + 20;
let velY = (Math.random() * 40) + 20;

function animar() {
    const larguraJanela = window.innerWidth;
    const alturaJanela = window.innerHeight;
    const tamanho = circle.offsetWidth;

    posX += velX;
    posY += velY;

    if (posX <= 0 || posX + tamanho >= larguraJanela) velX *= -1;
    if (posY <= 0 || posY + tamanho >= alturaJanela) velY *= -1;

    circle.style.left = `${posX}px`;
    circle.style.top = `${posY}px`;

    requestAnimationFrame(animar);
}

// Inicializa posição
circle.style.left = `${posX}px`;
circle.style.top = `${posY}px`;

// Evento para aumentar de tamanho ao clicar
circle.addEventListener('click', () => {
    const tamanhoAtual = circle.offsetWidth;
    const aumento = 40; // aumenta 10px a cada clique
    circle.style.width = `${tamanhoAtual + aumento}px`;
    circle.style.height = `${tamanhoAtual + aumento}px`;
});

// Função para trocar a cor
function mudarCor() {
    // Pega a cor atual e a próxima da lista
    document.body.style.backgroundColor = cores[indice];

    // Avança para a próxima cor (e volta ao início quando chegar ao fim)
    indice = (indice + 1) % cores.length;
}

// Muda a cor a cada 1 segundo (pode ajustar o tempo)
setInterval(mudarCor, 10);

// Inicia com a primeira cor
mudarCor();

// Inicia animação
animar();

// Barra de pesquisa
const icon = document.getElementById('icon');
const searchBar = document.getElementById('searchBar');

let aberto = false;

icon.addEventListener('click', () => {
    if(!aberto){
        searchBar.style.top = '0';  // desce a barra
    } else {
        searchBar.style.top = '-100%'; // sobe a barra
    }
    aberto = !aberto;
});

// pop-ups

const seta = document.getElementById('seta');

const mensagens = [
    {titulo: 'Pop-up 1', texto: 'Estou tentando tirar sua paciência.'},
    {titulo: 'Pop-up 2', texto: 'Estou tentando tirar sua paciência.'},
    {titulo: 'Pop-up 3', texto: 'Estou tentando tirar sua paciência.'},
    {titulo: 'Pop-up 4', texto: 'Estou tentando tirar sua paciência.'},
    {titulo: 'Pop-up 5', texto: 'Estou tentando tirar sua paciência.'},
    {titulo: 'Pop-up 6', texto: 'Estou tentando tirar sua paciência.'},
    {titulo: 'Pop-up 7', texto: 'Estou tentando tirar sua paciência.'},
    {titulo: 'Pop-up 8', texto: 'Estou tentando tirar sua paciência.'},
    {titulo: 'Pop-up 9', texto: 'Estou tentando tirar sua paciência.'},
    {titulo: 'Pop-up 10', texto: 'Estou tentando tirar sua paciência.'},
    {titulo: 'Pop-up 11', texto: 'Estou tentando tirar sua paciência.'},
    {titulo: 'Pop-up 12', texto: 'Estou tentando tirar sua paciência.'},
    {titulo: 'Pop-up 13', texto: 'Estou tentando tirar sua paciência.'},
    {titulo: 'Pop-up 14', texto: 'Estou tentando tirar sua paciência.'},
    {titulo: 'Pop-up 15', texto: 'Estou tentando tirar sua paciência.'},
    {titulo: 'Pop-up 16', texto: 'Estou tentando tirar sua paciência.'},
    {titulo: 'Pop-up 17', texto: 'Estou tentando tirar sua paciência.'},
    {titulo: 'Pop-up 18', texto: 'Estou tentando tirar sua paciência.'},
    {titulo: 'Pop-up 19', texto: 'Estou tentando tirar sua paciência.'},
    {titulo: 'Pop-up 20', texto: 'Estou tentando tirar sua paciência.'},
    {titulo: 'Pop-up 21', texto: 'Estou tentando tirar sua paciência.'},
    {titulo: 'Pop-up 22', texto: 'Estou tentando tirar sua paciência.'},
    {titulo: 'Pop-up 23', texto: 'Estou tentando tirar sua paciência.'},
    {titulo: 'Pop-up 24', texto: 'Estou tentando tirar sua paciência.'},
    {titulo: 'Pop-up 25', texto: 'Estou tentando tirar sua paciência.'},
    {titulo: 'Pop-up 26', texto: 'Estou tentando tirar sua paciência.'},
    {titulo: 'Pop-up 27', texto: 'Estou tentando tirar sua paciência.'},
    {titulo: 'Pop-up 28', texto: 'Estou tentando tirar sua paciência.'},
    {titulo: 'Pop-up 29', texto: 'Estou tentando tirar sua paciência.'},
    {titulo: 'Pop-up 30', texto: 'Estou tentando tirar sua paciência.'},
    {titulo: 'Pop-up 31', texto: 'Estou tentando tirar sua paciência.'},
    {titulo: 'Pop-up 32', texto: 'Estou tentando tirar sua paciência.'},
    {titulo: 'Pop-up 33', texto: 'Estou tentando tirar sua paciência.'},
    {titulo: 'Pop-up 34', texto: 'Estou tentando tirar sua paciência.'},
    {titulo: 'Pop-up 35', texto: 'Estou tentando tirar sua paciência.'}
];


let popupsCriados = [];

function criarPopup(mensagem, posicao) {
  const popup = document.createElement('div');
  popup.classList.add('popup');
  
  // Posicionar o popup conforme o objeto posicao
  for (const key in posicao) {
    popup.style[key] = posicao[key];
  }
  
  // Conteúdo
  popup.innerHTML = `
    <span class="fechar">&times;</span>
    <div class="titulo">${mensagem.titulo}</div>
    <div class="texto">${mensagem.texto}</div>
  `;
  
  // Evento fechar
  popup.querySelector('.fechar').addEventListener('click', () => {
    popup.remove();
  });
  
  document.body.appendChild(popup);
  popupsCriados.push(popup);
}

function gerarPosicaoAleatoria(tamanhoPopup = {width: 250, height: 150}) {
    const larguraJanela = window.innerWidth;
    const alturaJanela = window.innerHeight;

    const left = Math.random() * (larguraJanela - tamanhoPopup.width);
    const top = Math.random() * (alturaJanela - tamanhoPopup.height);

    return {top: `${top}px`, left: `${left}px`};
}

function embaralharArray(array) {
    return array.sort(() => Math.random() - 0.5);
}

function iniciarSequenciaPopups() {
    let indice = 0;
    
    const intervalo = setInterval(() => {
      if (indice >= mensagens.length) {
        clearInterval(intervalo);
        return;
      }
  
      // Criar o popup
      const mensagemAtual = mensagens[indice];
      const posicao = gerarPosicaoAleatoria();
      criarPopup(mensagemAtual, posicao);
  
      indice++;
    }, 1000);
}

seta.addEventListener('click', iniciarSequenciaPopups);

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