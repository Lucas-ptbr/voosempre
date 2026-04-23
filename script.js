// ==========================================
// 1. REGRAS DE NEGÓCIO (A Classe)
// ==========================================
class VooSeguro {
    #codigo;
    #combustivel;

    constructor(codigo) {
        this.#codigo = codigo;
        this.#combustivel = 100; // O tanque começa cheio
    }

    // GETTER: Apenas leitura das informações
    get informacoesVoo() {
        return `O tanque do voo ${this.#codigo} está em ${this.#combustivel}%`;
    }

    // SETTER: Regras rigorosas de abastecimento
    set abastecer(quantidade) {
        if (quantidade <= 0) {
            console.error("Erro: A quantidade de abastecimento deve ser maior que zero.");
            return; // Interrompe a execução
        } 
        
        // Se a soma passar de 100, travamos no máximo permitido
        if (this.#combustivel + quantidade > 100) {
            this.#combustivel = 100;
            console.warn("Aviso: O tanque foi enchido até a sua capacidade máxima (100%).");
        } else {
            this.#combustivel += quantidade;
            console.log(`Abastecimento de +${quantidade}% concluído.`);
        }
    }

    // Método para consumir combustível
    voar() {
        if (this.#combustivel >= 10) {
            this.#combustivel -= 10;
            console.log("✈️ Voo realizado. Combustível consumido.");
        } else {
            alert("Operação cancelada: Combustível insuficiente para decolar!");
        }
    }
}

// ==========================================
// 2. INTERFACE DO USUÁRIO (Manipulação do HTML/DOM)
// ==========================================

// O DOMContentLoaded garante que o JS só vai rodar depois que o HTML estiver 100% carregado
document.addEventListener("DOMContentLoaded", () => {
    
    // Inicializa o voo do sistema
    const vooVip = new VooSeguro("VIP-001");

    // Captura os elementos do HTML
    const painel = document.getElementById("painelCombustivel");
    const btnGastar = document.getElementById("btnGastar");
    const btnAbastecer = document.getElementById("btnAbastecerSeguro");

    // Função encapsulada para atualizar a tela
    const atualizarPainel = () => {
        painel.innerText = vooVip.informacoesVoo; // Usa o Getter
    };

    // Ação do botão "Gastar Combustível"
    btnGastar.addEventListener("click", () => {
        vooVip.voar();
        atualizarPainel();
    });

    // Ação do botão "Abastecer 10%"
    btnAbastecer.addEventListener("click", () => {
        vooVip.abastecer = 10; // Aciona o Setter
        atualizarPainel();
    });

    // Atualiza a tela logo que a página abre para mostrar os 100%
    atualizarPainel();
});








