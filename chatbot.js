// PARTE 1: Configuração e importação das bibliotecas
const qrcode = require('qrcode-terminal');
const { Client } = require('whatsapp-web.js'); // Removi 'Buttons', 'List', 'MessageMedia' que не estavam sendo usados
const client = new Client();

// Função de delay
const delay = ms => new Promise(res => setTimeout(res, ms));

// PARTE 2: Geração do QR Code para login
client.on('qr', qr => {
    qrcode.generate(qr, {small: true});
});

// PARTE 3: Confirmação de que o bot está online
client.on('ready', () => {
    console.log('Tudo certo! WhatsApp conectado.');
});

// PARTE 4: Lógica de Mensagens (O CÓDIGO QUE ATUALIZAMOS)
client.on('message', async msg => {

    // CONDIÇÃO PARA INICIAR A CONVERSA (MENU PRINCIPAL)
    if (msg.body.match(/^(menu|bom dia|boa tarde|boa noite|oi|olá|ola|luiz|luís)$/i) && msg.from.endsWith('@c.us')) {

        const chat = await msg.getChat();
        const contact = await msg.getContact();
        const name = contact.pushname;

        await delay(1500);
        await chat.sendStateTyping();
        await delay(1500);

        await client.sendMessage(msg.from, 'Olá! ' + name.split(" ")[0] + ' Sou o assistente virtual do Luiz. Como posso ajudá-lo hoje? Por favor, digite uma das opções abaixo:\n\n1 - Tenho dúvidas sobre o SISGESC\n2 - Pé-de-Meia\n3 - Professor Online\n4 - Vagas e Matrículas\n5 - Outras perguntas');

    // RESPOSTAS ÀS OPÇÕES DO MENU
    } else if (msg.body === '1' && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat();

        await delay(1500);
        await chat.sendStateTyping();
        await delay(1500);
        
        await client.sendMessage(msg.from, 'Legal! O SISGESC é um sistema de gestão escolar que oferece diversas funcionalidades para facilitar a administração de instituições de ensino. Com ele, você pode gerenciar matrículas, notas, frequência dos alunos, comunicação com pais e responsáveis, entre outras coisas. Ele é projetado para tornar o processo educacional mais eficiente e organizado.');

        await delay(2000);
        await chat.sendStateTyping();
        await delay(2000);
        
        await client.sendMessage(msg.from, 'Vou te passar para o Luiz que vai te atender assim que possível. Por favor, aguarde um momento.');

    } else if (msg.body === '2' && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat();

        await delay(1500);
        await chat.sendStateTyping();
        await delay(1500);
        
        await client.sendMessage(msg.from, 'O Pé-de-Meia é um programa de incentivo financeiro-educacional voltado a estudantes matriculados no ensino médio público beneficiários do Cadastro Único para Programas Sociais do Governo Federal (CadÚnico). O programa funciona como uma poupança para promover a permanência e a conclusão escolar de estudantes nessa etapa de ensino.\n\nEspera um pouco que vou chamar o Luiz. Ele vai te atender assim que possível. Por favor, aguarde um momento.');

    } else if (msg.body === '3' && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat();

        await delay(1500);
        await chat.sendStateTyping();
        await delay(1500);
        
        await client.sendMessage(msg.from, 'O Professor Online da SED-SC é um sistema de gestão online para professores da rede estadual de Santa Catarina, utilizado para registrar a frequência, notas e outras informações escolares dos alunos.\n\nBoa, já sei a sua dúvida, Vou te passar para o Luiz que esta ocupado agora, mas assim que possível ele vai te ajudar. Por favor, aguarde um momento.');

    } else if (msg.body === '4' && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat();

        await delay(1500);
        await chat.sendStateTyping();
        await delay(1500);
        
        await client.sendMessage(msg.from, 'Entendi, como temos um calendário complexo além 45 unidades escolares na CRE Blumenau, vou chamar o Luiz que vai poder ser mais assertivo.\n\nPor favor, aguarde um momento.');

    } else if (msg.body === '5' && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat();

        await delay(1500);
        await chat.sendStateTyping();
        await delay(1500);
        
        await client.sendMessage(msg.from, 'Ótimo! Escreva a sua pergunta.\n\nAssim que possível o Luiz vai te atender. Por favor, aguarde um momento.');
    }
});

// PARTE 5: Inicializa o bot e coloca tudo para funcionar
client.initialize();