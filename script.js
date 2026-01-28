var form = document.getElementById('loginForm');
var mensagem = document.getElementById('mensagem');

form.addEventListener('submit', function(event) {
    event.preventDefault();
    
    var usuario = document.getElementById('usuario').value;
    var senha = document.getElementById('senha').value;
    
    // Validação simples (sem autenticação real)
    if (usuario.trim() === '' || senha.trim() === '') {
        mostrarMensagem('Por favor, preencha todos os campos.', 'erro');
        return;
    }
    
    if (senha.length < 4) {
        mostrarMensagem('A senha deve ter pelo menos 4 caracteres.', 'erro');
        return;
    }
    
    // Simulação de login bem-sucedido
    mostrarMensagem('Login realizado com sucesso!', 'sucesso');
    
    // Limpar campos após 2 segundos
    setTimeout(function() {
        form.reset();
        ocultarMensagem();
    }, 2000);
});

function mostrarMensagem(texto, tipo) {
    mensagem.textContent = texto;
    mensagem.className = 'mensagem ' + tipo;
}

function ocultarMensagem() {
    mensagem.className = 'mensagem';
    mensagem.textContent = '';
}
