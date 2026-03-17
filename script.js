const message = `Eu só queria te dizer uma coisa simples, mas muito sincera: eu gosto de você. 
Você é engraçada, carismática e sempre me entende de um jeito que ninguém mais consegue… 
e, além de tudo isso, você é muito bonita. 

Espero que você me dê uma chance, porque eu realmente gosto de você Lara Coelho. 💙`;

let isTyping = false;

function showMessage() {
    if (isTyping) return; // trava múltiplos cliques

    isTyping = true;

    const textElement = document.getElementById("text");
    const button = document.querySelector(".btn");

    button.disabled = true; // desativa botão
    button.innerText = "Carregando...";

    textElement.style.opacity = 1;
    textElement.innerHTML = "";

    let i = 0;

    function typing() {
        if (i < message.length) {
            textElement.innerHTML += message.charAt(i);
            i++;
            setTimeout(typing, 30);
        } else {
            button.innerText = "💙";
            isTyping = false;
        }
    }

    typing();
}

// Criar corações flutuando
function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "💙";

    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.top = "100%";
    heart.style.fontSize = (Math.random() * 20 + 10) + "px";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);
}

setInterval(createHeart, 500);