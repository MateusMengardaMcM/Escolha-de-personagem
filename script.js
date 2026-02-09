function escolhaPers(personagem) {
    let mensagem;
    switch (personagem) {
        case 'guerreiro':
            mensagem = "VOCÊ ESCOLHEU O GUERREIRO! ⚔️ LUTARÁS COM HONRA!"
            break;

        case 'mago':
            mensagem = "VOCÊ ESCOLHEU O MAGO! 🔥 USARÁS SEUS FEITIÇOS PARA O BEM!"
            break;

        case 'arqueiro':
            mensagem = "VOCÊ ESCOLHEU O ARQUEIRO! 🏹 MIRE COMO SUA VIDA DEPENDESSE DISSO!"
            break;

        default:
            mensagem = "Escolha inválida ⚠️"
            break;
    }
    document.getElementById("message").innerText = mensagem;
}