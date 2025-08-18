apresentacaoNome();
dobraNumero();
mediaNumeros();
numeroMaior();
multiplicacaoNumero();

function apresentacaoNome() {
    nome = prompt('Digite o seu nome:');
    return console.log(`Olá, ${nome}!`);
}

function dobraNumero() {
    numero = prompt('Digite o número que você deseja dobrar:');
    resultado = numero * 2;
    alert(`O dobro do seu número é ${resultado}.`);
    console.log(`O dobro do seu número é ${resultado}.`);
}

function mediaNumeros() {
    numero1 = parseInt(prompt('Digite o primeiro número:'));
    numero2 = parseInt(prompt('Digite o segundo número:'));
    numero3 = parseInt(prompt('Digite o terceiro número:'));
    media = (numero1 + numero2 + numero3) / 3;
    alert(`A média é ${media}.`);
    console.log((`A média é ${media}.`));
}

function numeroMaior() {
    numero1 = parseInt(prompt('Digite um número:'));
    numero2 = parseInt(prompt('Insira o outro número:'));
    if (numero1 > numero2) {
        alert(`O número maior é o ${numero1}.`);
    } else {
        alert(`O número maior é o ${numero2}.`);
    }
}

function multiplicacaoNumero() {
    numero = parseInt(prompt('Digite um número:'))
    resultado = numero * numero;
    alert(`O resultado é ${resultado}.`)
}