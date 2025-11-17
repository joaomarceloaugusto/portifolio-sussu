
function enviarMensagem() {
    alert('Obrigado pelo contato! (Funcionalidade do formulário a ser implementada)');
   
}


document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    themeToggle.addEventListener('click', () => {
      
        body.classList.toggle('dark-mode');

    
        if (body.classList.contains('dark-mode')) {
            themeToggle.textContent = '☀️'; 
        } else {
            themeToggle.textContent = '🌙'; 
        }
    });

    // --- Lógica do Formulário de Contato ---

    const form = document.getElementById('meu-formulario');
    const telefoneInput = document.getElementById('telefone');

    // Máscara para o campo de telefone
    telefoneInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, ''); // Remove tudo que não é dígito
        value = value.replace(/^(\d{2})(\d)/g, '($1) $2'); // Coloca parênteses em volta dos dois primeiros dígitos
        value = value.replace(/(\d{5})(\d)/, '$1-$2');    // Coloca hífen depois do quinto dígito
        e.target.value = value;
    });

    // Validação no envio do formulário
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Impede o envio padrão do formulário

        const nome = document.getElementById('nome').value;
        const email = document.getElementById('email').value;
        const telefone = document.getElementById('telefone').value;
        const mensagem = document.getElementById('mensagem').value;

        // Validação simples
        if (!nome || !email || !telefone || !mensagem) {
            alert('Por favor, preencha todos os campos obrigatórios.');
            return;
        }

        if (telefone.replace(/\D/g, '').length < 11) {
            alert('Por favor, insira um número de telefone válido com DDD.');
            return;
        }

        // Se tudo estiver correto
        alert(`Obrigado pelo contato, ${nome}! Sua mensagem foi recebida.`);
        
        // Limpa o formulário após o envio
        form.reset();
    });
});