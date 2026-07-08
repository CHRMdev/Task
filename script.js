const form = document.querySelector('#formContato')
const inputNome = document.querySelector('#inputNome')
const inputTelefone = document.querySelector('#inputTelefone')
const botaoSubmit = document.querySelector('button[type="submit"]')
const tbody = document.querySelector('#tabelaContatos tbody')

let contatos = [];

function adicionarLinhaTabela(nome, telefone) {
    const linha = document.createElement('tr');
    const colunaNome = document.createElement('td');
    const colunaTelefone = document.createElement('td');
    const colunaAcoes = document.createElement('td');

    colunaNome.textContent = nome;
    colunaTelefone.textContent = telefone;

    const botaoExcluir = document.createElement('button');
    botaoExcluir.textContent = 'Excluir';
    botaoExcluir.addEventListener('click', function() {
        linha.remove();
    });

    colunaAcoes.appendChild(botaoExcluir);
    linha.appendChild(colunaNome);
    linha.appendChild(colunaTelefone);
    linha.appendChild(colunaAcoes);

    tbody.appendChild(linha);
}

function carregarContatos() {
    const contatosSalvos = localStorage.getItem('contatos');
    if (contatosSalvos) {
        contatos = JSON.parse(contatosSalvos);
        contatos.forEach(contato => {
            adicionarLinhaTabela(contato.nome, contato.telefone);
        });
    }
}

carregarContatos();

inputTelefone.addEventListener('input', function() {
    let valor = inputTelefone.value.replace(/\D/g, '');
    const parte1 = valor.substring(0, 2);
    const parte2 = valor.substring(2, 7);
    const parte3 = valor.substring(7, 11);
    const telefoneFormatado = parte1 + ' ' + parte2 + '-' + parte3;
    inputTelefone.value = telefoneFormatado;
});

botaoSubmit.disabled = true;

function validarFormulario() {
    const nomeValido = inputNome.value.trim() !== '';
    const telefoneValido = inputTelefone.value.replace(/\D/g, '').length === 11;

    if (nomeValido && telefoneValido) {
        botaoSubmit.disabled = false;
    } else {
        botaoSubmit.disabled = true;
    }
}

inputNome.addEventListener('input', validarFormulario);
inputTelefone.addEventListener('input', validarFormulario);

form.addEventListener('submit', function(event) {
    event.preventDefault();

    const nome = inputNome.value;
    const telefone = inputTelefone.value;

    adicionarLinhaTabela(nome, telefone);

    const contato = {
        nome: nome,
        telefone: telefone
    };
    contatos.push(contato);
    localStorage.setItem('contatos', JSON.stringify(contatos));

    inputNome.value = '';
    inputTelefone.value = '';
    botaoSubmit.disabled = true;
});