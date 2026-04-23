
// Arquivo: painel.js

// Fase 1: Importando a classe do outro módulo
import Voo from /./voo.js; // Importa a classe Voo do outro arquivo

// Fase 2: Manipulando o DOM (HTML) para mostrar mensagens ao usuário

// Selecionando o parágrafo no HTML para avisar o usuário
const mensagemTela = document.getElementById("avisoSistema"); 

// Fase 3: A Equipe de Resgate (Try / Catch)
try {
    console.log("Iniciando registro do voo...");
    
    // Forçando o erro intencional: Origem (Curitiba) igual ao Destino (Curitiba)
    const vooRuim = new Voo("LA-777", "Curitiba", "Curitiba"); 
    
    // Se a linha acima gerar um erro (throw new Error), o código pula direto pro CATCH.
    // Ou seja, esta linha abaixo SÓ será lida se tudo der certo.
    mensagemTela.innerText = `Voo ${vooRuim.codigo} cadastrado com sucesso!`;
    mensagemTela.style.color = "green";

} 
catch (erro) {
    console.error("Ops, algo deu errado. A equipe de resgate foi acionada.");
    
    // Salvando o sistema: em vez da tela travar, mostramos o erro amigavelmente
    mensagemTela.innerText = erro.message; // Captura a mensagem do throw
    mensagemTela.style.color = "red";
} 
finally {
    // Isso sempre roda no final, dando erro ou não
    console.log("Tentativa de registro finalizada no sistema.");
}
