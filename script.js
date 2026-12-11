
// =====================================
// 1. CONFIGURAÇÃO DO EMAILJS
// =====================================

emailjs.init({
    publicKey: "bjnZFx5lIBEXJLfUz"
});


// =====================================
// 2. ELEMENTOS DO SITE
// =====================================

const botaoSim = document.getElementById("sim");
const botaoNao = document.getElementById("nao");


// =====================================
// 3. FUNÇÃO PARA ENVIAR A RESPOSTA
// =====================================

async function enviarResposta(resposta) {

    // Evita vários envios simultâneos
    botaoSim.disabled = true;
    botaoNao.disabled = true;

    try {

        const horario = new Date().toLocaleString("pt-BR");

        await emailjs.send(
            "service_f9gfr37",
            "template_j75vap1",
            {
                resposta: resposta,
                horario: horario
            }
        );

        // Mensagem exibida no próprio site
        document.querySelector(".cartao").innerHTML = `
            <h1>Obrigado, mãe ❤️</h1>

            <p style="margin-top: 20px; line-height: 1.7;">
                Sua resposta foi registrada.
                Obrigado por ter lido minha mensagem.
            </p>
        `;

    } catch (erro) {

        console.error("ERRO COMPLETO:", erro);
    
        alert(
            "Erro: " +
            (erro.text || erro.message || JSON.stringify(erro))
        );
    
        botaoSim.disabled = false;
        botaoNao.disabled = false;
    }
}


// =====================================
// 4. CLIQUES DOS BOTÕES
// =====================================

botaoSim.addEventListener("click", function() {

    enviarResposta("SIM ❤️");

});

botaoNao.addEventListener("click", function() {

    enviarResposta("NÃO");

});
