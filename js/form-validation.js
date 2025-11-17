
const REGEX_PADROES = {
    email: /^[\w.-]+@([\w-]+\.)+[\w-]{2,4}$/,
    cpf: /^\d{3}\.?\d{3}\.?\d{3}-?\d{2}$/,
    telefone: /^\(\d{2}\)\s?\d{4,5}-?\d{4}$/,
    cep: /^\d{5}\-?\d{3}$/
};

function validarFormulario(form) {
    let formValido = true;

    const camposValidar = ['nome', 'email', 'cpf', 'telefone', 'cep', 'endereco', 'cidade', 'estado'];
    
    camposValidar.forEach(id => {
        const input = document.getElementById(id);

        const valor = (input.tagName === 'SELECT' && input.value === '') ? '' : input.value.trim();
        let erroEncontrado = false;

        if (valor === '') {
            erroEncontrado = true;
        } 

        else if (REGEX_PADROES[id] && !REGEX_PADROES[id].test(valor)) {
            erroEncontrado = true;
        }

        if (erroEncontrado) {
            input.classList.add('input-error');
            input.classList.remove('input-sucesso');
            formValido = false;
        } else {
            input.classList.remove('input-error');
            input.classList.add('input-sucesso');
        }
    });
    
    return formValido;
}


document.addEventListener('DOMContentLoaded', () => {

    const form = document.querySelector('form');

    form.addEventListener('submit', (evento) => {

        evento.preventDefault();

        if (validarFormulario(form)) {
            console.log("Formulário Válido! Pronto para envio.");

            alert("Cadastro enviado com sucesso!");
            form.reset();
        } else {
            console.error("Formulário Inválido. Verifique os campos em vermelho.");
            alert("Por favor, preencha e corrija todos os campos obrigatórios.");
        }
    });
});