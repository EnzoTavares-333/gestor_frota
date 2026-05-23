// Classe principal
class Carro {

    constructor(marca, modelo, ano) {
        this.marca = marca;
        this.modelo = modelo;
        this.ano = ano;
    }

    buzinar() {
        alert(this.modelo + " fez: Biii Biii!");
    }
}

// Evento de teclado
function atualizarPreview() {

    let marcaDigitada = document.getElementById("marca").value;

    document.getElementById("preview").innerText = marcaDigitada;
}

// Função principal
function fabricarCarro() {

    // Coletando os dados
    let marca = document.getElementById("marca").value;
    let modelo = document.getElementById("modelo").value;
    let ano = Number(document.getElementById("ano").value);

    // Criando objeto
    let novoCarro = new Carro(marca, modelo, ano);

    // Criando card do carro
    let card = document.createElement("div");

    card.classList.add("carro");

    card.innerHTML = `
        <h3>${novoCarro.marca}</h3>
        <p><strong>Modelo:</strong> ${novoCarro.modelo}</p>
        <p><strong>Ano:</strong> ${novoCarro.ano}</p>
    `;

    // Evento de clique
    card.onclick = function() {
        novoCarro.buzinar();
    };

    // Desafio extra
    card.onmouseover = function() {
        card.style.backgroundColor = "#ffe5e5";
    };

    card.onmouseout = function() {
        card.style.backgroundColor = "white";
    };

    // Adicionando ao pátio
    document.getElementById("patio").appendChild(card);

    // Limpando campos
    document.getElementById("marca").value = "";
    document.getElementById("modelo").value = "";
    document.getElementById("ano").value = "";

    document.getElementById("preview").innerText = "---";
}