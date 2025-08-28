let titulo = document.querySelector('h1');
titulo.innerHTML = 'Explorando o JavaScript';

function exibirMensagemNoConsole() {
    console.log('O botão foi clicado')
}

function exibirAlerta() {
    alert('Oi, Jesus te ama!')
}

function exibirPrompt() {
    let nomeDaCidade = prompt('Digite o nome da sua cidade:')
    alert(`Uauuu! Já estive em ${nomeDaCidade} e é uma cidade incrível!`)
}

function somandoDoisNumeros() {
    let primeiroNumero = parseFloat(prompt('Digite o primeiro número:'));
    let segundoNumero = parseFloat(prompt('Digite o segundo número:'));
    let soma = primeiroNumero + segundoNumero;
    alert(`${primeiroNumero} + ${segundoNumero} = ${soma}`)
}

function multiplicandoDoisNumeros() {
    let primeiroNumero = parseFloat(prompt('Digite o primeiro número:'));
    let segundoNumero = parseFloat(prompt('Digite o segundo número:'));
    let multiplicacao = primeiroNumero * segundoNumero;
    alert(`${primeiroNumero} * ${segundoNumero} = ${multiplicacao}`)
}

function dividindoDoisNumeros() {
    let primeiroNumero = parseFloat(prompt('Digite o primeiro número:'));
    let segundoNumero = parseFloat(prompt('Digite o segundo número:'));
    if (segundoNumero !== 0) {
        let divisao = primeiroNumero / segundoNumero;
        alert(`${primeiroNumero} / ${segundoNumero} = ${divisao}`)
    } else {
        alert('Divisão por zero não é permitida.')
    }
}
