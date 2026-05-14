// 1. Seletores (Requisito 2.1)
const formulario = document.querySelector('#formulario-post');
const inputTitulo = document.querySelector('#titulo-input');
const inputConteudo = document.querySelector('#conteudo-input');

const tituloRenderizar = document.querySelector('#renderizador-titulo');
const conteudoRenderizar = document.querySelector('#renderizador-conteudo');
const feedback = document.querySelector('#feedback-api');

// 2. Evento de Submit (Requisito 2.2)
formulario.addEventListener('submit', function(event) {
    // 3. Prevenir comportamento padrão (Requisito 2.3)
    event.preventDefault();

    // 4. Montar o objeto Data (Requisito 2.4)
    const data = {
        title: inputTitulo.value,
        body: inputConteudo.value,
        userId: 1
    };

    // 5. Chamada Fetch para API
    fetch('https://jsonplaceholder.typicode.com/posts', {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
            "Content-type": "application/json; charset=UTF-8"
        }
    })
    .then(response => {
        if (response.ok) {
            return response.json();
        }
        throw new Error('Erro na requisição');
    })
    .then(json => {
        // 6. Renderização do retorno (Onde a mágica acontece)
        tituloRenderizar.innerHTML = json.title;
        conteudoRenderizar.innerHTML = json.body;
        
        // Feedback visual de sucesso
        feedback.innerHTML = "✅ Post enviado com sucesso (Simulado via API)";
        feedback.style.color = "green";

        // Limpar os campos do formulário
        formulario.reset();
    })
    .catch(error => {
        console.error('Erro:', error);
        feedback.innerHTML = "❌ Erro ao enviar post.";
        feedback.style.color = "red";
    });
});