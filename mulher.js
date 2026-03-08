const mensagem = `
Mãe,

Hoje é o Dia da Mulher e eu quero dizer o quanto você é importante para mim.
Você é uma mulher forte, cheia de amor e sempre esteve ao meu lado.

Obrigado por todo carinho, cuidado e por tudo que você faz por mim.

Feliz Dia da Mulher, mãe! ❤️`

let i = 0

function abrirCarta(){

document.getElementById("envelope").classList.add("aberto")

escrever()

}

function escrever(){

if(i < mensagem.length){

document.getElementById("texto").innerHTML += mensagem.charAt(i)

i++

setTimeout(escrever,40)

}

}

// contador



setInterval(atualizarTempo,1000)


// chuva de corações

function criarCoracao(){

const heart = document.createElement("div")

heart.classList.add("heart")

heart.innerHTML="❤️"

heart.style.left=Math.random()*100+"vw"

heart.style.animationDuration=(Math.random()*3+2)+"s"

document.body.appendChild(heart)

setTimeout(()=>heart.remove(),5000)

}

setInterval(criarCoracao,200)


// explosão

function explodirCoracoes(){

for(let i=0;i<100;i++){

const heart = document.createElement("div")

heart.innerHTML="❤️"

heart.style.position="fixed"

heart.style.left=Math.random()*100+"vw"

heart.style.top=Math.random()*100+"vh"

document.body.appendChild(heart)

setTimeout(()=>heart.remove(),3000)

}

}


// fogos

function fogosCoracao(){

for(let i=0;i<40;i++){

const heart = document.createElement("div")

heart.innerHTML="❤️"

heart.style.position="fixed"

heart.style.left="50vw"

heart.style.top="50vh"

heart.style.transform=`translate(${Math.random()*400-200}px,${Math.random()*400-200}px)`

document.body.appendChild(heart)

setTimeout(()=>heart.remove(),2000)

}

}


// mensagem secreta

function mensagemSecreta(){

document.getElementById("secreta").innerHTML =
"Mãe,Talvez eu não diga isso todos os dias, mas quero que você saiba que eu te amo muito.Você é uma das pessoas mais importantes da minha vida. Tudo o que sou hoje tem muito do que você me ensinou, do seu cuidado e do seu amor.Mesmo quando as coisas ficam difíceis, você continua sendo forte e cuidando de todos ao seu redor. Isso mostra o tamanho do seu coração.Eu tenho muito orgulho de você e sou muito feliz por ter você como minha mãe.Obrigado por tudo o que você já fez e ainda faz por mim.Te amo muito, mãe. Feliz Dia da Mulher! ❤️🌹"



}


// galeria

function abrirFoto(img){

document.getElementById("fotoTela").style.display="flex"

document.getElementById("fotoGrande").src = img.src

}

function fecharFoto(){

document.getElementById("fotoTela").style.display="none"

}

function abrirCarta(){

document.getElementById("envelope").classList.add("aberto")

document.getElementById("musica").play()

escrever()

}