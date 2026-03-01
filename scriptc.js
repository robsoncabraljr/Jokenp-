const stone     = document.querySelector('#stone');
const paper     = document.querySelector('#paper');
const scissors  = document.querySelector('#scissors');

const result    = document.querySelector('.result');

const myScore   = document.querySelector('#your-score');
const pcScore   = document.querySelector('#machine-score');

let myCount     = 0;
let pcCount     = 0;
let rounds      = 0;


playJoken = (myChoice) => {
    const pcChoice   = Math.floor(Math.random() * 3);
    
    result.innerHTML = ''
    
    if(     (myChoice == 'stone' && pcChoice == 0) || 
            (myChoice == 'paper' && pcChoice == 1) ||
            (myChoice == 'scissors' && pcChoice == 2) ) {
        result.innerHTML = 'Empate!'
    } else if(  
            (myChoice == 'stone' && pcChoice == 2) || 
            (myChoice == 'paper' && pcChoice == 0) ||
            (myChoice == 'scissors' && pcChoice == 1) ) {
        result.innerHTML    = 'Você ganhou!'
        myCount ++;
        myScore.innerHTML   = myCount;
        rounds ++;
    } else {
        result.innerHTML    = 'Você perdeuu!!'
        pcCount ++;
        pcScore.innerHTML   = pcCount;
        rounds ++;
    }
    //alert(rounds);
    if(rounds == 5) {
        playWins();
    }
}

function playWins() {
    if (myCount > pcCount) {
        Swal.fire({
            title: 'Vencedor!', 
            text:'Você venceuuu!', 
            footer: `<b>${myCount}</b> X <b>${pcCount}</b>`,
            imageUrl: "./images/wins2.gif",
            imageWidth: 400,
            imageHeight: 175,
            imageAlt: "Custom image",
            //icon: 'success', 
            timer: 3000, // fecha em 3 segundos
            timerProgressBar: true, // mostra a barrinha de tempo
            showConfirmButton: false // esconde o botão OK
        });
    } else {
        Swal.fire({
            title: 'Derrota!', 
            text: 'Que pena, você perdeu!', 
            footer: `<b>${myCount}</b> X <b>${pcCount}</b>`,
            imageUrl: "./images/loss2.gif",
            imageWidth: 400,
            imageHeight: 200,
            imageAlt: "Custom image",
            //icon: 'error', 
            timer: 3000,// fecha em 3 segundos
            timerProgressBar: true, // mostra a barrinha de tempo
            showConfirmButton: false // esconde o botão OK
        });
    }
    myScore.innerHTML   = '0';
    pcScore.innerHTML   = '0';
    myCount             = 0;
    pcCount             = 0;
    rounds              = 0;
}

stone.addEventListener('click', () => { playJoken('stone') });
paper.addEventListener('click', () => { playJoken('paper') });
scissors.addEventListener('click', () => { playJoken('scissors') });