const rock          = document.querySelector('#rock');
const paper         = document.querySelector('#paper');
const scissors      = document.querySelector('#scissors');
const yourScore     = document.querySelector('#your-score');
const machineScore  = document.querySelector('#machine-score');
let escolhaUsuario  = 0;
let pontosUsuario   = 0;
let pontosAlexa     = 0;

function jokenpo() {
    const num       = Math.floor(Math.random() * 3) + 1;
    if (num == escolhaUsuario) {
        pontosUsuario ++;
        yourScore.innerHTML = pontosUsuario;
        alert('Voce venceu!');
    } else {
        pontosAlexa++;
        machineScore.innerHTML = pontosAlexa;
        alert('Que pena, voce perdeu!');
    }
}

function jokenRock() {
    escolhaUsuario = 1;
    jokenpo();
}
function jokenPaper() {
    escolhaUsuario = 2;
    jokenpo();
}
function jokenScissors() {
    escolhaUsuario = 3;
    jokenpo();
}

rock.addEventListener('click', jokenRock);
paper.addEventListener('click', jokenPaper);
scissors.addEventListener('click', jokenScissors);