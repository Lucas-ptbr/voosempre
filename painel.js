
// Arquivo: painel.js

import Voo from /./voo.js; // Importa a classe Voo do outro arquivo

// Selecionando um parágrafo no HTML para avisar o usuário
let mensagemTela = document.getElementById("avisoSistema");

// 🗄️ NOSSO BANCO DE DADOS (Lista que guarda os voos cadastrados)
const frotaDeVoos = [];

// Selecionando os elementos do nosso HTML
const formRegistro = document.getElementById("formRegistro");
const avisoSistema = document.getElementById("avisoSistema");
const painelVoos = document.getElementById("painelVoos");

// Escutando o formulário
formRegistro.addEventListener("submit", (evento) => {
    evento.preventDefault(); // Evita recarregar a página

    // Capturando os dados digitados
    const codigoDigitado = document.getElementById("inputCodigo").value;
    const origemDigitada = document.getElementById("inputOrigem").value;
    const destinoDigitado = document.getElementById("inputDestino").value;

    try {
        // 1. TENTA criar o voo (Passa pela validação da classe Voo.js)
        const novoVoo = new Voo(codigoDigitado, origemDigitada, destinoDigitado);

        // 2. CADASTRO REAL: Guarda o voo dentro do nosso Array
        frotaDeVoos.push(novoVoo);
        
        // Exibe no console (F12) como a nossa frota está crescendo
        console.log("✈️ Frota Atualizada:", frotaDeVoos);

        // 3. Atualiza a tela para o usuário ver o sucesso
        avisoSistema.innerText = `✅ Voo ${novoVoo.codigo} registrado com sucesso!`;
        avisoSistema.style.color = "green";

        // 4. Adiciona visualmente na lista do HTML
        const itemLista = document.createElement("li");
        itemLista.innerText = `✈️ Voo ${novoVoo.codigo}: ${novoVoo.origem} ➔ ${novoVoo.destino}`;
        painelVoos.appendChild(itemLista);

        // 5. Limpa os campos para o próximo despachante usar
        formRegistro.reset();

    } catch (erro) {
        // Se a classe Voo lançar um erro (throw new Error), o sistema cai aqui e recusa o cadastro
        console.error("Cadastro bloqueado!");
        avisoSistema.innerText = `❌ ${erro.message}`;
        avisoSistema.style.color = "red";
    }
});